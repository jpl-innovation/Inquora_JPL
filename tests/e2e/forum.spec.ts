import AxeBuilder from '@axe-core/playwright';
import type { Browser, Page, TestInfo } from '@playwright/test';
import { t } from '../../src/i18n/vi.ts';
import { cloud } from './cloud.ts';
import { expect, sideways, test } from './helpers.ts';

const f = t.forum;
const right = async (page: Page) => {
  for (const colorScheme of ['dark', 'light'] as const) {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect.soft(violations.map((v) => `${colorScheme}, ${v.id}: ${v.nodes.map((n) => n.target).join(' ')}`)).toEqual([]);
  }
  expect.soft(await sideways(page)).toBe(0);
};
const enter = async (browser: Browser, info: TestInfo, team: boolean) => {
  const google = cloud({ team });
  const { baseURL, viewport, isMobile, hasTouch } = info.project.use;
  const context = await google.device(browser, process.env.SITE ?? baseURL ?? 'http://localhost:4173', {}, { baseURL: process.env.SITE ?? 'http://localhost:4173', viewport, isMobile, hasTouch, reducedMotion: 'reduce' });
  return { google, context, page: await context.newPage() };
};

test('without an account the communities can be explored, and nothing is asked of the database', async ({ page }) => {
  const asked: string[] = [];
  page.on('request', (r) => asked.push(new URL(r.url()).host));
  await page.goto('/community/');
  await expect(page.locator('.communities > li')).toHaveCount(8);
  await expect(page.getByText(f.waitingForUs)).toBeVisible();
  await page.getByRole('link', { name: 'i/physics' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'i/physics' })).toBeFocused();
  await expect(page.getByText(f.waitingForUs)).toBeVisible();
  await right(page);
  await page.goto('/community/?who=me');
  await expect(page.getByText(f.waitingForUs)).toBeVisible();
  expect(asked.filter((host) => host.includes('googleapis'))).toEqual([]);
});

test('somebody who is not in the team reads that Community is not open yet', async ({ browser }, info) => {
  const { page, context } = await enter(browser, info, false);
  for (const place of ['', '?new=physics', '?who=me', `?post=${'a'.repeat(32)}`]) {
    await page.goto(`/community/${place}`);
    await expect(page.getByText(f.waitingForUs)).toBeVisible();
    await expect(page.getByRole('link', { name: f.write })).toHaveCount(0);
    await expect(page.locator('#queue')).toHaveCount(0);
  }
  await context.close();
});

test('a post: choose a community, write, wait, be approved, get a reply, be deleted', async ({ browser }, info) => {
  const { page, context, google } = await enter(browser, info, true);
  await page.goto('/community/');
  await page.getByRole('link', { name: f.write }).click();
  await page.getByRole('button', { name: f.send }).click();
  await expect(page.getByText(f.missing.community)).toBeVisible();
  await expect(page.locator('#community')).toBeFocused();
  await page.locator('#community').selectOption('physics');
  await page.locator('#title').fill('Đo tốc độ rơi thế nào?');
  await page.locator('#text').fill('Gọi mình 0912 345 678');
  await page.locator('#name').fill('Mây');
  await right(page);
  await page.getByRole('button', { name: f.send }).click();
  await expect(page.getByText(f.missing.contact)).toBeVisible();
  await page.locator('#text').fill('<b>Mình</b> thả một quả bóng.');
  await page.getByRole('button', { name: f.send }).click();
  await expect(page.getByText(f.sent)).toBeVisible();
  expect(google.now.rows[0]!.fields).toMatchObject({ community: { stringValue: 'physics' }, status: { stringValue: 'pending' }, uid: { stringValue: 'student1' } });
  expect(Object.keys(google.now.rows[0]!.fields).sort()).toEqual(['community', 'language', 'name', 'status', 'text', 'title', 'uid']);
  await page.getByRole('link', { name: 'i/physics' }).first().click();
  await expect(page.getByText(f.none)).toBeVisible(); // not before somebody has read it

  await page.goto('/community/');
  await expect(page.getByRole('heading', { name: f.queue(1) })).toBeVisible();
  await right(page);
  await page.getByRole('button', { name: new RegExp(`^${f.approve}`) }).click();
  await expect(page.getByRole('heading', { name: f.queue(0) })).toBeVisible();
  await page.goto('/community/?in=physics');
  await page.getByRole('link', { name: 'Đo tốc độ rơi thế nào?' }).click();
  await expect(page.getByText('<b>Mình</b> thả một quả bóng.')).toBeVisible(); // plain text, never code
  await page.locator('#text').fill('Bạn thử quay phim chậm nhé.');
  await page.locator('#name').fill('An');
  await page.getByRole('button', { name: f.sendReply }).click();
  await expect(page.getByText(f.sent)).toBeVisible();
  await expect(page.locator('#text')).toHaveValue('');
  google.now.rows.find(({ path }) => path.startsWith('/comments/'))!.fields.status!.stringValue = 'approved';
  await page.reload();
  await expect(page.getByText('Bạn thử quay phim chậm nhé.')).toBeVisible();
  await right(page);
  const post = new URL(page.url()).searchParams.get('post')!;
  await page.getByRole('link', { name: f.report }).click();
  for (const kind of [t.report.kinds.unsafe[0], t.report.kinds.broken[0]]) {
    await page.locator('label.answer', { hasText: kind }).click();
    await expect(page.locator('main')).toContainText(post); // also when it is about somebody's safety
  }
  await page.goBack();
  page.on('dialog', (d) => d.accept());
  await page.getByRole('article').getByRole('button', { name: f.remove }).click();
  await expect(page.getByText(f.gone)).toBeVisible();
  await context.close();
});

test('a profile with LinkedIn and Facebook, seen by others once it is approved', async ({ browser }, info) => {
  const { page, context, google } = await enter(browser, info, true);
  await page.goto('/community/?who=me');
  await page.locator('#name').fill('Mây');
  await page.locator('#about').fill('Mình thích vật lý.');
  await page.locator('#linkedin').fill('javascript:alert(1)');
  await page.getByRole('button', { name: f.save }).click();
  await expect(page.getByText(f.linkWrong('LinkedIn'))).toBeVisible();
  await page.locator('#linkedin').fill('https://www.linkedin.com/in/may-nguyen/?utm=x');
  await page.locator('#facebook').fill('https://www.facebook.com/may.nguyen');
  await right(page);
  await page.getByRole('button', { name: f.save }).click();
  await expect(page.getByText(f.saved)).toBeVisible();
  await expect(page.getByRole('link', { name: f.opens('LinkedIn') })).toHaveAttribute('href', 'https://www.linkedin.com/in/may-nguyen');
  await expect(page.getByRole('link', { name: f.opens('LinkedIn') })).toHaveAttribute('rel', /noopener/);
  expect(google.now.rows).toHaveLength(1);

  const theirs = { path: '/profiles/other', fields: Object.fromEntries(Object.entries({ uid: 'other', name: 'Khôi', about: '', linkedin: '', facebook: 'https://www.facebook.com/khoi.tran', hair: 'khoi', shirt: 'sky', status: 'approved' }).map(([k, stringValue]) => [k, { stringValue }])) };
  google.now.rows.push(theirs);
  await page.goto('/community/?who=other');
  await expect(page.getByRole('heading', { name: 'Khôi' })).toBeVisible();
  await expect(page.getByRole('link', { name: f.opens('Facebook') })).toBeVisible();
  await expect(page.getByRole('link', { name: f.opens('LinkedIn') })).toHaveCount(0);
  await right(page);
  await context.close();
});

test('what somebody wrote goes with their account, and what others wrote stays', async ({ browser }, info) => {
  const { page, context, google } = await enter(browser, info, false); // also while Community is closed
  const row = (path: string, uid: string) => ({ path, fields: { uid: { stringValue: uid }, status: { stringValue: 'approved' } } });
  google.now.rows.push(row('/posts/a', 'student1'), row('/comments/b', 'student1'), row('/profiles/student1', 'student1'), row('/posts/c', 'other'));
  await page.goto('/settings/');
  page.on('dialog', (d) => d.accept());
  const asksAgain = page.waitForEvent('popup'); // Google asks who it is once more
  await page.getByRole('button', { name: t.account.remove }).click();
  await (await asksAgain).getByRole('button').click();
  await expect(page.getByText(t.account.removed)).toBeVisible();
  expect(google.now.rows.map(({ path }) => path)).toEqual(['/posts/c']);
  await context.close();
});

test('the team can take away what was approved', async ({ browser }, info) => {
  const { page, context, google } = await enter(browser, info, true);
  const id = 'e'.repeat(32);
  google.now.rows.push({ path: `/posts/${id}`, fields: Object.fromEntries(Object.entries({ uid: 'other', community: 'physics', title: 'Một bài', text: 'Một dòng', name: 'An', status: 'approved', language: 'vi' }).map(([k, stringValue]) => [k, { stringValue }])) });
  await page.goto(`/community/?post=${id}`);
  page.on('dialog', (d) => d.accept());
  await page.getByRole('article').getByRole('button', { name: f.remove }).click();
  await expect(page.getByText(f.gone)).toBeVisible();
  expect(google.now.rows).toEqual([]);
  await context.close();
});

test('somebody whose parent agreed cannot add social media', async ({ browser }, info) => {
  const { page, context } = await enter(browser, info, true);
  await page.addInitScript(() => {
    const kept = localStorage.getItem('inquora:account');
    if (kept) localStorage.setItem('inquora:account', kept.replace('"self ', '"parent '));
  });
  await page.goto('/community/?who=me');
  await expect(page.getByText(f.linksAge)).toBeVisible();
  await expect(page.locator('#linkedin')).toHaveCount(0);
  await context.close();
});
