import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { report as english } from '../../src/i18n/en-report.ts';
import { t } from '../../src/i18n/vi.ts';
import { expect, sideways, test, vietnamese } from './helpers.ts';

const r = t.report;
type Sent = { id: string; fields: Record<string, string> };
/** Plays the database. `answers` is the status of each try, one after the other; 0 is no connection. */
async function database(page: Page, answers: number[] = []) {
  const sent: Sent[] = [];
  await page.route('https://firestore.googleapis.com/**', async (route) => {
    const { writes: [{ update, currentDocument }] } = route.request().postDataJSON() as { writes: [{ update: { name: string; fields: Record<string, { stringValue: string }> }; currentDocument: unknown }] };
    const [folder, id] = update.name.split('/documents/')[1]!.split('/');
    expect([folder, currentDocument]).toEqual(['reports', { exists: false }]);
    sent.push({ id: id!, fields: Object.fromEntries(Object.entries(update.fields).map(([k, v]) => [k, v.stringValue])) });
    const status = answers.shift() ?? 200;
    await (status ? route.fulfill({ status, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{}' }) : route.abort('internetdisconnected'));
  });
  return sent;
}
const kind = (page: Page, which: keyof typeof r.kinds) => page.locator('label').filter({ hasText: r.kinds[which][1] }).click();
const box = (page: Page) => page.getByLabel(r.message);
const alert = (page: Page) => page.locator('form').getByRole('alert'); // Next has one of its own
const send = (page: Page) => page.getByRole('button', { name: r.send }).click();
const open = async (page: Page, from: string) => {
  await page.goto(from);
  await page.locator('.footer-rules').getByRole('link', { name: r.link }).click();
  await expect(page.locator('h1')).toHaveText(r.title);
};

test('a report from the middle of a lesson says where it was, and what is sent can be seen first', async ({ page }) => {
  const sent = await database(page);
  await open(page, '/milestones/question-builder/?step=concepts');
  await expect(box(page)).toHaveCount(0); // first what it is about
  await kind(page, 'broken');
  const along = page.locator('label').filter({ hasText: r.attach });
  await expect(along).toContainText('/milestones/question-builder/?step=concepts');
  await expect(along).toContainText(/Chrome \d+/);
  await box(page).fill('  Mình bấm Tiếp tục nhưng trang không đổi. ');
  await send(page);
  await expect(page.getByRole('heading', { name: r.sentTitle })).toBeFocused();
  expect(sent).toHaveLength(1);
  expect(sent[0]!.id).toMatch(/^[0-9a-f]{32}$/);
  const { device, ...rest } = sent[0]!.fields;
  expect(rest).toEqual({ kind: 'broken', message: 'Mình bấm Tiếp tục nhưng trang không đổi.', page: '/milestones/question-builder/?step=concepts', language: 'vi' });
  expect(device).toMatch(/^Chrome \d+, \w+, \d+ x \d+$/);
  await page.getByRole('link', { name: r.back }).click();
  await expect(page).toHaveURL(/\/milestones\/question-builder\/\?step=concepts$/);
});

test('without the tick, and for the two personal kinds, nothing goes along', async ({ page }) => {
  const sent = await database(page);
  await open(page, '/home/');
  await kind(page, 'unclear');
  await page.locator('label').filter({ hasText: r.attach }).getByRole('checkbox').uncheck();
  await box(page).fill('Câu thứ hai khó hiểu.');
  await send(page);
  await page.getByRole('button', { name: r.another }).click();
  await kind(page, 'unsafe');
  await expect(page.locator('label').filter({ hasText: r.attach })).toHaveCount(0);
  const help = page.getByRole('region', { name: r.safeTitle });
  await expect(help.getByRole('link', { name: r.call })).toHaveAttribute('href', 'tel:111');
  await box(page).fill('Một người lạ xin số của mình.');
  await send(page);
  await expect(page.getByRole('heading', { name: r.sentTitle })).toBeVisible();
  await expect(help).toBeVisible(); // still there afterwards
  expect(sent.map(({ fields }) => [fields.kind, fields.page, fields.device])).toEqual([['unclear', '', ''], ['unsafe', '', '']]);
  expect(new Set(sent.map(({ id }) => id)).size).toBe(2);
});

test('nothing is lost when it cannot be sent, and it never arrives twice', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const sent = await database(page, [0, 403, 409]);
  await open(page, '/simulation/');
  await kind(page, 'idea');
  await send(page);
  await expect(alert(page)).toContainText(r.empty);
  await expect(box(page)).toBeFocused();
  await box(page).fill('Thêm bài về phỏng vấn.');
  for (let i = 0; i < 2; i++) {
    await send(page);
    await expect(alert(page)).toContainText(r.failed.trim());
    await expect(box(page)).toHaveValue('Thêm bài về phỏng vấn.');
  }
  await page.getByRole('button', { name: r.copy }).click();
  expect((await page.evaluate(() => navigator.clipboard.readText())).replaceAll('\r', '')).toBe(`${r.kinds.idea.join(': ')}\nThêm bài về phỏng vấn.`);
  await expect(alert(page).getByRole('link')).toHaveAttribute('href', 'mailto:inquora.learning@gmail.com');
  // looking at another page keeps the words
  await page.locator('.footer-rules').getByRole('link', { name: 'Quyền riêng tư', exact: true }).click();
  await expect(page).toHaveURL(/\/privacy\/$/);
  await page.locator('.footer-rules').getByRole('link', { name: r.link }).click();
  await expect(box(page)).toHaveValue('Thêm bài về phỏng vấn.');
  await send(page); // 409: it had arrived after all
  await expect(page.getByRole('heading', { name: r.sentTitle })).toBeVisible();
  expect(sent[0]!.id).toBe(sent[1]!.id);
});

test('deleting everything in Settings also takes a report that was not sent', async ({ page }) => {
  await open(page, '/settings/');
  await kind(page, 'unsafe');
  await box(page).fill('Chuyện riêng của mình.');
  await page.getByRole('link', { name: t.settings.title, exact: true }).first().click();
  page.on('dialog', (d) => void d.accept());
  await page.getByRole('button', { name: t.settings.erase, exact: true }).click();
  await expect(page.getByText(t.settings.erased)).toBeVisible();
  await page.locator('.footer-rules').getByRole('link', { name: r.link }).click();
  await expect(page.locator('h1')).toHaveText(r.title);
  await expect(box(page)).toHaveCount(0); // it starts from the beginning
  await kind(page, 'unsafe');
  await expect(box(page)).toHaveValue('');
});

test('a long report says how much room is left and stops at the end', async ({ page }) => {
  await open(page, '/home/');
  await kind(page, 'idea');
  await box(page).fill('a'.repeat(850));
  await expect(page.getByText(r.left(150))).toBeVisible();
  await expect(box(page)).toHaveAttribute('maxlength', '1000');
});

for (const colorScheme of ['light', 'dark'] as const)
  test(`every state can be read and pressed: ${colorScheme}`, async ({ page }, info) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    await database(page, [0]);
    const look = async (where: string) => {
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect.soft(violations.map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target} ${n.any[0]?.message ?? ''}`).join(' / ')}`), where).toEqual([]);
      for (const width of info.project.name === 'phone' ? [360, 320] : [1280, 820]) {
        await page.setViewportSize({ width, height: 760 });
        expect.soft(await sideways(page), `${where} at ${width}`).toBe(0);
      }
    };
    await page.goto('/report/');
    await look('empty');
    await kind(page, 'broken');
    await box(page).fill('x');
    await send(page);
    await expect(alert(page)).toContainText(r.failed.trim());
    await look('failed');
    await kind(page, 'unsafe');
    await look('unsafe');
    await send(page);
    await expect(page.getByRole('heading', { name: r.sentTitle })).toBeVisible();
    await look('sent');
  });

test('in English from the first word to the thanks', async ({ page }) => {
  const sent = await database(page, [0]);
  await page.goto('/en/home/');
  await page.locator('.footer-rules').getByRole('link', { name: english.link }).click();
  await expect(page.locator('h1')).toHaveText(english.title);
  const press = () => page.getByRole('button', { name: english.send }).click();
  for (const which of ['broken', 'unclear', 'idea', 'unsafe'] as const) {
    await page.locator('label').filter({ hasText: english.kinds[which][1] }).click();
    expect.soft(await vietnamese(page), which).toEqual([]);
  }
  await page.getByLabel(english.message).fill('Somebody asked for my number.');
  await press();
  await expect(alert(page)).toContainText(english.failed.trim());
  expect.soft(await vietnamese(page)).toEqual([]);
  await press();
  await expect(page.getByRole('heading', { name: english.sentTitle })).toBeVisible();
  expect.soft(await vietnamese(page)).toEqual([]);
  expect(sent.map(({ fields }) => fields.language)).toEqual(['en', 'en']);
});
