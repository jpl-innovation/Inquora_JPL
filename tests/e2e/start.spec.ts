import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { t } from '../../src/i18n/vi.ts';
import { expect, record, sideways, test, vietnamese } from './helpers.ts';

// The notebook cover over the front page and Home, the questions of the first visit, and what INQUORA makes of the answers.
test.use({ cover: true, storageState: { cookies: [], origins: [] } });
const o = t.opening;
const cover = (page: Page) => page.locator('.opening-cover');
const ask = (page: Page) => page.locator('.opening-ask');
const pick = (page: Page, answer: string) => cover(page).getByRole('button', { name: answer, exact: true }).click();
const press = (page: Page, name: string) => cover(page).getByRole('button', { name, exact: true }).click();
/** Answers the three questions. The last screen, with the name, is then there. */
async function answer(page: Page, level: keyof typeof o.asks.level.all, work: keyof typeof o.asks.work.all, start: keyof typeof o.asks.start.all) {
  for (const [name, choice] of [['level', level], ['work', work], ['start', start]] as const) {
    await expect(ask(page)).toContainText(o.asks[name].ask);
    await pick(page, (o.asks[name].all as Record<string, string>)[choice]!);
  }
  await expect(ask(page)).toContainText(o.name);
}
/** What is sent to the database, and nothing really leaves. */
async function caught(page: Page) {
  const sent: { to: string; fields: Record<string, unknown> }[] = [];
  await page.route('https://firestore.googleapis.com/**', async (route) => {
    const { writes: [{ update }] } = route.request().postDataJSON() as { writes: [{ update: { name: string; fields: Record<string, { stringValue: string }> } }] };
    sent.push({ to: update.name.split('/documents/')[1]!.split('/')[0]!, fields: Object.fromEntries(Object.entries(update.fields).map(([k, v]) => [k, v.stringValue])) });
    await route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{}' });
  });
  return sent;
}

test('the first visit: a cover, three questions, a name, and a lesson that fits', async ({ page, context }) => {
  const sent = await caught(page);
  await page.goto('/');
  await expect(cover(page)).toBeVisible();
  await expect(cover(page)).toContainText('INQUORA');
  await expect(ask(page)).toBeFocused({ timeout: 6000 }); // by itself, after a moment to read
  await answer(page, 'new', 'school', 'sources');
  await press(page, o.back); // changing one's mind
  await expect(cover(page).getByRole('button', { name: o.asks.start.all.sources, exact: true })).toHaveAttribute('aria-pressed', 'true');
  await pick(page, o.asks.start.all.sources);
  await cover(page).getByRole('textbox', { name: o.nameLabel }).fill('  Mây ');
  await expect(cover(page).getByRole('checkbox')).not.toBeChecked();
  await cover(page).getByRole('checkbox').check();
  await press(page, o.yes);
  await expect(ask(page)).toHaveText(o.result('Mây'));
  await expect(cover(page)).toContainText('The Source Detective');
  await expect(cover(page)).toContainText(o.why.sources);
  await expect.poll(() => sent).toEqual([{ to: 'answers', fields: { level: 'new', work: 'school', start: 'sources', language: 'vi' } }]); // and no name
  await expect(cover(page).locator('.btn')).toHaveText(o.look); // nobody is sent into a lesson: that is the small link
  await cover(page).getByRole('link', { name: o.learn }).click();
  await expect(page).toHaveURL(/\/milestones\/source-detective\//);
  await expect(cover(page)).toBeHidden();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('inquora:start')!).data)).toEqual({ level: 'new', work: 'school', start: 'sources' });
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('inquora:me')!).data.name)).toBe('Mây');

  await page.goto('/home/');
  await expect(page.getByRole('link', { name: 'Bắt đầu The Source Detective' })).toBeVisible();
  await expect(page.locator('main')).toContainText(o.why.sources);
  await expect(page.locator('main')).toContainText(o.bridge.school);
  const later = await context.newPage(); // the next visit: a hello, no questions, and it opens by itself
  await later.goto(page.url());
  await expect(cover(later)).toBeVisible();
  await expect(cover(later)).toContainText(o.hello);
  await expect(cover(later)).toBeHidden({ timeout: 4000 });
  await expect(ask(later)).toHaveCount(0);
});

test('someone who has done research before may practise first, and can try without saving', async ({ page }) => {
  const sent = await caught(page);
  await page.goto('/home/');
  await answer(page, 'some', 'own', 'evidence');
  await press(page, o.no);
  await expect(ask(page)).toHaveText(o.result(''));
  await expect(cover(page).getByRole('link', { name: o.practise })).toHaveAttribute('href', /\/simulation\/evidence-mission\/$/);
  await press(page, o.look);
  await expect(cover(page)).toBeHidden();
  await expect(page.getByRole('link', { name: 'Bắt đầu The Evidence Challenge' })).toBeVisible();
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual([]);
  expect(sent).toEqual([]); // nothing goes without the tick
});

test('a newcomer stays on the front page after the questions, and its button leads to the lessons', async ({ page }) => {
  await page.goto('/');
  await answer(page, 'new', 'learn', 'unsure');
  await press(page, o.no);
  await press(page, o.look);
  await expect(cover(page)).toBeHidden();
  expect(new URL(page.url()).pathname).toMatch(/^\/(Inquora_JPL\/)?$/);
  await page.locator('.hero .btn').click();
  await expect(page).toHaveURL(/\/home\/$/);
});

test('saying no and then Cancel keeps nothing of the answers', async ({ page }) => {
  await page.addInitScript((work) => localStorage.setItem('inquora:saved:one', work), JSON.stringify({ v: 1, data: record('evidence-argument', 'one') })); // from before the question about saving existed
  await page.goto('/home/');
  await answer(page, 'new', 'learn', 'unsure');
  await cover(page).getByRole('textbox', { name: o.nameLabel }).fill('Mây');
  page.once('dialog', (d) => void d.dismiss());
  await press(page, o.no);
  await expect(ask(page)).toContainText(o.name);
  expect(await page.evaluate(() => [localStorage, sessionStorage].flatMap((box) => Object.keys(box)).filter((k) => /^inquora:(start|me|keep)/.test(k)))).toEqual([]);
});

test('a browser that cannot show the questions opens the cover all the same', async ({ page }) => {
  await page.addInitScript(() => void delete (HTMLDialogElement.prototype as Partial<HTMLDialogElement>).showModal);
  await page.goto('/home/');
  await expect(cover(page)).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(cover(page)).toBeHidden({ timeout: 7000 });
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.documentElement).overflowY), { timeout: 5000 }).not.toBe('hidden');
});

test('skipping is one press or Escape, and the questions do not come back by themselves', async ({ page, context }) => {
  await page.goto('/');
  await expect(ask(page)).toBeVisible({ timeout: 6000 });
  await press(page, o.skip);
  await expect(cover(page)).toBeHidden();
  await expect(page.locator('.permission')).toBeVisible(); // whether work may be kept is still to be answered
  await page.locator('.permission .btn').first().click();
  await page.reload();
  await expect(cover(page)).toBeHidden(); // once in a tab
  const later = await context.newPage();
  await later.goto(page.url());
  await expect(cover(later)).toBeHidden({ timeout: 4000 });
  await expect(ask(later)).toHaveCount(0);
  // asked for again, on Home
  await later.goto(new URL('home/', page.url()).href);
  await later.locator('main').getByRole('button', { name: o.offerAction }).click();
  await expect(ask(later)).toBeFocused();
  await later.keyboard.press('Escape');
  await expect(cover(later)).toBeHidden();
  await expect(later.locator('main')).toBeVisible();
});

test('who has an account already goes from the first question straight to the login', async ({ page }) => {
  await page.goto('/');
  await cover(page).getByRole('link', { name: t.account.enter }).click({ timeout: 8000 });
  await expect(page).toHaveURL(/\/settings\/#account$/);
  await expect(page.locator('dialog.opening')).toBeHidden();
  await expect(page.getByRole('button', { name: t.account.logIn })).toBeInViewport();
});

test('the whole first visit works with the keyboard alone', async ({ page }) => {
  await page.goto('/home/');
  await page.keyboard.press('Tab'); // any key asks at once
  await expect(ask(page)).toBeFocused();
  for (const name of ['level', 'work', 'start'] as const) {
    await expect(ask(page)).toContainText(o.asks[name].ask);
    await expect(ask(page)).toBeFocused();
    await page.keyboard.press('Tab');
    if (name !== 'level') await expect(cover(page).locator('.pick').first()).toBeFocused();
    await page.keyboard.press('Enter');
  }
  await expect(ask(page)).toContainText(o.name);
  await expect(ask(page)).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(cover(page).getByRole('textbox', { name: o.nameLabel })).toBeFocused();
  await page.keyboard.press('Enter'); // does not decide about saving
  await expect(ask(page)).toContainText(o.name);
  for (let i = 0; i < 3; i++) await page.keyboard.press('Tab'); // past the box to send the answers and the link about privacy
  await expect(cover(page).getByRole('button', { name: o.yes })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(ask(page)).toHaveText(o.result(''));
  expect(await page.evaluate(() => document.querySelector('.opening')!.contains(document.activeElement))).toBe(true);
});

for (const colorScheme of ['light', 'dark'] as const)
  test(`every screen fits, can be read and is easy to press: ${colorScheme}`, async ({ page }, info) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    const widths = info.project.name === 'phone' ? [[360, 640], [320, 568], [740, 360]] : [[1280, 800], [820, 1180], [1920, 1080]];
    const look = async (where: string) => {
      const { violations } = await new AxeBuilder({ page }).include('.opening').analyze();
      expect.soft(violations.map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target} ${n.any[0]?.message ?? ''}`).join(' / ')}`), where).toEqual([]);
      for (const [width, height] of widths as [number, number][]) {
        await page.setViewportSize({ width, height });
        expect.soft(await sideways(page), `${where} at ${width}`).toBeLessThanOrEqual(0); // the place of the scroll bar is kept
        const bad = await cover(page).evaluate((el) => {
          const sheet = el.querySelector('.opening-sheet')!.getBoundingClientRect();
          const range = document.createRange();
          return [...el.querySelectorAll<HTMLElement>('button, a, label, p, h2')].filter((x) => x.offsetParent).flatMap((x) => {
            range.selectNodeContents(x);
            const words = range.getBoundingClientRect();
            const { height } = x.getBoundingClientRect();
            return [
              ...(words.left < sheet.left || words.right > sheet.right ? [`outside: ${x.textContent}`] : []),
              ...(x.matches('button, a') && height < 43.5 ? [`small: ${x.textContent} ${height}`] : []),
            ];
          });
        });
        expect.soft(bad, `${where} at ${width}`).toEqual([]);
      }
    };
    await page.goto('/home/');
    for (const [name, choice] of [['level', 'first'], ['work', 'contest'], ['start', 'project']] as const) {
      await expect(ask(page)).toContainText(o.asks[name].ask, { timeout: 6000 });
      await look(name);
      await pick(page, (o.asks[name].all as Record<string, string>)[choice]!);
    }
    await expect(ask(page)).toContainText(o.name);
    await look('name');
    await press(page, o.yes);
    await expect(ask(page)).toHaveText(o.result(''));
    await look('lesson');
  });

test('nobody is kept waiting: late scripts, a link into a page, the setting', async ({ page, context }) => {
  let go = () => {};
  const scripts = new Promise<void>((done) => (go = done));
  await page.route('**/*.js', async (route) => (await scripts, await route.continue()));
  await page.goto('/home/', { waitUntil: 'commit' });
  await expect(cover(page)).toBeVisible();
  await expect(cover(page)).toBeHidden({ timeout: 7000 }); // opens without any script
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.documentElement).overflowY), { timeout: 5000 }).not.toBe('hidden'); // and the page can be read
  go();
  await page.waitForLoadState('networkidle');
  await expect(cover(page)).toBeHidden(); // and does not come back when they arrive
  await page.unroute('**/*.js');

  const other = await context.newPage();
  await other.goto(new URL('../milestones/question-builder/', page.url()).href);
  await expect(other.locator('h1')).toBeVisible();
  await expect(cover(other)).toBeHidden(); // a link from a friend goes straight to the page
  await other.goto(new URL('../settings/', page.url()).href);
  await other.locator('.permission .btn').first().click();
  await other.locator('label').filter({ hasText: o.covers.off }).click();
  const third = await context.newPage();
  await third.goto(page.url());
  await expect(third.locator('h1')).toBeVisible();
  await expect(cover(third)).toBeHidden();
});

test('in English, and the answers hold in the other language', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en/home/');
  await expect(ask(page)).toContainText('Have you ever done research?', { timeout: 6000 });
  for (const answer of ['Never', 'A competition project', 'Writing and citing sources']) {
    expect.soft(await vietnamese(page)).toEqual([]);
    await pick(page, answer);
  }
  await expect(cover(page)).toContainText('Nickname', { ignoreCase: true });
  expect.soft(await vietnamese(page)).toEqual([]);
  await press(page, 'Save on this device');
  await expect(cover(page)).toContainText('The Citation Clinic');
  expect.soft(await vietnamese(page)).toEqual([]);
  await press(page, 'Look around');
  await expect(cover(page)).toBeHidden();
  await page.locator('header').getByRole('button', { name: 'Tiếng Việt', exact: true }).click();
  await expect(page).toHaveURL(/(?<!\/en)\/home\/$/);
  await expect(page.locator('main')).toContainText(o.why.writing);
});

test('a page that is slow to come says so, and the way back stays open', async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('inquora-opened', '1'));
  let go = () => {};
  const slow = new Promise<void>((done) => (go = done));
  await page.route(/\/community\/.*\.txt/, async (route) => (await slow, await route.continue()));
  await page.goto('/home/');
  await page.locator('.permission .btn').first().click();
  await page.locator('header').getByRole('link', { name: 'Community' }).click();
  const mark = page.locator('.bookmark');
  await expect(mark).toBeVisible();
  await expect(mark).toContainText(t.waiting.opening);
  go();
  await expect(page).toHaveURL(/\/community\/$/);
  await expect(mark).toHaveCount(0);
});
