import AxeBuilder from '@axe-core/playwright';
import type { Browser, BrowserContext, Page, TestInfo } from '@playwright/test';
import { account as english } from '../../src/i18n/en-account.ts';
import { t } from '../../src/i18n/vi.ts';
import { NOTICE } from '../../src/lib/account-state.ts';
import { pack, unpack } from '../../src/lib/share.ts';
import { cloud } from './cloud.ts';
import { choose, expect, finished, inFolder, record, seed, sideways, test, vietnamese } from './helpers.ts';

// The work of a logged-in student on several devices. Google is played by cloud.ts, so nothing real is opened or sent.
const a = t.account;
const SAVED = 'inquora:saved:one';
const DRAFT = 'inquora:draft:evidence-argument:lesson';
const item = (data: unknown) => ({ v: 1, data });
const saved = item(record('evidence-argument', 'one'));
const draft = (first: string) => item({ ...finished['evidence-argument'], texts: { ...finished['evidence-argument'].texts, first } });
const press = (page: Page, name: string) => page.getByRole('button', { name, exact: true }).click();
const kept = (page: Page, key: string) => page.evaluate((k) => localStorage.getItem(k), key);
const write = (page: Page, key: string, value: unknown) => page.evaluate(([k, v]) => localStorage.setItem(k!, v!), [key, JSON.stringify(value)]);
const first = async (page: Page) => (JSON.parse((await kept(page, DRAFT))!) as { data: { texts: { first: string } } }).data.texts.first;

/** The last button before Google. Their window is played by cloud.ts. */
async function openGoogle(page: Page) {
  const opened = page.waitForEvent('popup');
  await press(page, a.go);
  return opened;
}
const looksRight = async (page: Page) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect.soft(violations.map((v) => `${colorScheme} ${v.id}: ${v.nodes.map((n) => n.target).join(' ')}`)).toEqual([]);
  }
  expect.soft(await sideways(page)).toBe(0);
};

const wrong: string[] = [];
const devices: BrowserContext[] = [];
test.beforeEach(() => void (wrong.length = 0));
test.afterEach(async () => {
  await Promise.all(devices.splice(0).map((context) => context.close()));
  expect(wrong).toEqual([]);
});

/** A device of its own that is logged in, showing Settings. */
async function device(google: ReturnType<typeof cloud>, browser: Browser, { project }: TestInfo, items: Record<string, unknown> = {}, more = {}) {
  const site = project.use.baseURL!;
  const { viewport, isMobile, hasTouch, deviceScaleFactor } = project.use;
  const context = await google.device(browser, site, items, { baseURL: site, viewport, isMobile, hasTouch, deviceScaleFactor, ...more });
  devices.push(context);
  const page = inFolder(await context.newPage(), site);
  page.on('pageerror', (e) => wrong.push(e.message));
  await page.goto('/settings/');
  return page;
}
const allSaved = (page: Page) => expect(page.getByText(a.is.saved)).toBeVisible();
const now = async (page: Page) => (await press(page, a.now), await allSaved(page));

test('the first login: the age, the window of Google, whose work is here, and a note of who agreed', async ({ page, context }) => {
  const server = cloud();
  await server.join(context);
  await seed(page, { 'saved:one': record('evidence-argument', 'one') });
  await page.goto('/settings/');
  await press(page, a.logIn);
  await press(page, a.go);
  await expect(page.getByText(a.problems.age)).toBeVisible();
  await choose(page, 'age', a.ages.self);
  await expect(page.getByText(a.problems.age)).toBeHidden();
  await (await openGoogle(page)).getByRole('button').click();
  await expect(page.getByRole('heading', { name: a.mineTitle })).toBeVisible();
  expect(await unpack(server.now.work!, 1000)).toEqual({}); // nothing of here before the answer
  await press(page, a.mine);
  await allSaved(page);
  expect(Object.keys((await unpack(server.now.work!, 100_000)) as object)).toEqual(['saved:one']);
  expect(server.now.agreed).toBe(`self ${NOTICE}`);
  await page.reload(); // still logged in, and the note stays with the work
  await allSaved(page);
  server.now.agreed = '';
  await write(page, DRAFT, draft('Viết sau khi đăng nhập.'));
  await now(page);
  expect(server.now.agreed).toBe(`self ${NOTICE}`);
});

test('under 16, a parent reads their part and says yes before Google is opened', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const server = cloud();
  await server.join(context);
  await page.goto('/settings/');
  await press(page, a.logIn);
  await expect(page.getByText(a.parentText)).toHaveCount(0);
  await choose(page, 'age', a.ages.parent);
  await expect(page.getByText(a.parentText)).toBeVisible();
  await looksRight(page);
  await press(page, a.send);
  await expect(page.getByText(t.citation.copied)).toBeVisible();
  const privacy = await page.getByRole('link', { name: a.privacy }).evaluate((link) => (link as HTMLAnchorElement).href);
  expect(privacy).toMatch(/^http.+\/privacy\/$/);
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(`${a.parentText} ${a.privacy}: ${privacy}`);
  await press(page, a.go);
  await expect(page.getByText(a.problems.parent)).toBeVisible();
  expect(context.pages()).toHaveLength(1);
  await page.getByLabel(a.parentYes).check();
  await (await openGoogle(page)).getByRole('button').click();
  await allSaved(page);
  expect(server.now.agreed).toBe(`parent ${NOTICE}`);
});

test('Google’s window that is closed again logs nobody in', async ({ page, context }) => {
  const server = cloud();
  await server.join(context);
  await page.goto('/settings/');
  await press(page, a.logIn);
  await choose(page, 'age', a.ages.self);
  await (await openGoogle(page)).close();
  await expect(page.getByText(a.problems.left)).toBeVisible({ timeout: 20_000 }); // Firebase waits a moment for a late answer
  expect([server.now.writes, await kept(page, 'inquora:account')]).toEqual([0, null]);
});

test('the way to the account: at the top or on the front page of a phone, in My Research, and first in Settings', async ({ page, context, isMobile }) => {
  const top = page.locator('body > header');
  await page.goto('/home/');
  if (isMobile) {
    await expect(top.getByRole('link', { name: a.enter })).toBeHidden(); // no room
    await page.goto('/');
  }
  await (isMobile ? page.locator('main') : top).getByRole('link', { name: a.enter }).click();
  await expect(page).toHaveURL(/\/settings\/#account$/);
  await expect(page.getByRole('button', { name: a.logIn })).toBeInViewport();
  await page.goto('/my-research/');
  await page.getByRole('link', { name: a.open }).click();
  await expect(page.getByRole('button', { name: a.logIn })).toBeInViewport();
  await cloud().join(context);
  await press(page, a.logIn);
  await choose(page, 'age', a.ages.self);
  await (await openGoogle(page)).getByRole('button').click();
  await allSaved(page);
  if (!isMobile) await expect(top.getByRole('link', { name: t.settings.accountTitle })).toBeVisible();
  await page.goto('/my-research/');
  await expect(page.locator('.my-card')).toBeVisible();
  await expect(page.getByRole('link', { name: a.open })).toHaveCount(0);
});

test('work, and a deletion, go from one device to the other', async ({ browser }, info) => {
  const google = cloud();
  const one = await device(google, browser, info, { [SAVED]: saved, [DRAFT]: draft('Mình nghĩ là đúng.') });
  await expect(one.getByText(a.as(google.email))).toBeVisible();
  await allSaved(one);
  expect(google.now.writes).toBe(1);
  const two = await device(google, browser, info);
  await allSaved(two);
  expect(await first(two)).toBe('Mình nghĩ là đúng.');
  expect(google.now.writes).toBe(1); // nothing new to say
  await two.goto('/my-research/');
  await expect(two.locator('.desk-books > li')).toHaveCount(1);

  await two.goto('/settings/');
  await allSaved(two);
  await two.evaluate((k) => localStorage.removeItem(k), SAVED);
  await write(two, DRAFT, draft('Mình đổi ý rồi.'));
  await now(two);
  await now(one);
  expect(await kept(one, SAVED)).toBeNull();
  expect(await first(one)).toBe('Mình đổi ý rồi.');
});

for (const which of ['here', 'there'] as const)
  test(`changed on two devices, the student chooses: ${which}`, async ({ browser }, info) => {
    const google = cloud();
    const one = await device(google, browser, info, { [DRAFT]: draft('Bản đầu.') });
    await allSaved(one);
    const two = await device(google, browser, info);
    await allSaved(two);
    await write(one, DRAFT, draft('Bản từ máy một.'));
    await now(one);
    await write(two, DRAFT, draft('Bản từ máy hai.'));
    await press(two, a.now);
    await expect(two.getByRole('heading', { name: a.twoTitle })).toBeVisible();
    expect(await first(two)).toBe('Bản từ máy hai.'); // nothing is lost while it waits
    await two.goto('/home/');
    await expect(two.getByText(a.twoTitle)).toBeVisible();
    await two.getByRole('link', { name: a.notice }).click();
    const box = two.locator('#account').locator('..');
    await expect(box).toContainText('“Bản từ máy một.”');
    await expect(box).toContainText('“Bản từ máy hai.”');
    await looksRight(two);
    await press(two, a.outErase); // not before the choice
    await expect(two.getByText(a.problems.choose)).toBeVisible();
    expect(await first(two)).toBe('Bản từ máy hai.');
    await press(two, which === 'here' ? a.keepHere : a.keepThere);
    await expect(two.getByRole('heading', { name: a.twoTitle })).toBeHidden();
    await allSaved(two);
    await now(one);
    const chosen = which === 'here' ? 'Bản từ máy hai.' : 'Bản từ máy một.';
    expect([await first(one), await first(two)]).toEqual([chosen, chosen]);
  });

test('without a connection the work stays here and goes later', async ({ browser }, info) => {
  const google = cloud();
  google.now.online = false;
  const page = await device(google, browser, info, { [DRAFT]: draft('Viết khi mất mạng.') });
  await expect(page.getByText(a.is.offline)).toBeVisible();
  await expect(page.getByText(a.as(google.email))).toBeVisible();
  expect(await first(page)).toBe('Viết khi mất mạng.');
  await press(page, a.outErase); // would lose it
  await expect(page.getByText(a.problems.notSaved)).toBeVisible();
  expect(await first(page)).toBe('Viết khi mất mạng.');
  google.now.online = true;
  await page.evaluate(() => window.dispatchEvent(new Event('online')));
  await allSaved(page);
  expect(google.now.writes).toBe(1);
});

test('logging out keeps the work, or takes it off a shared computer', async ({ browser }, info) => {
  const google = cloud();
  const page = await device(google, browser, info, { [SAVED]: saved });
  await allSaved(page);
  await press(page, a.out);
  await expect(page.getByText(a.outDone)).toBeVisible();
  expect(await kept(page, SAVED)).not.toBeNull();
  await page.goto('/home/');
  const asked = google.now.asked.length;
  await page.goto('/my-research/');
  await expect(page.locator('.desk-books > li')).toHaveCount(1);
  expect(google.now.asked.length).toBe(asked); // nobody is logged in: nothing is asked

  const shared = await device(google, browser, info);
  await allSaved(shared);
  expect(await kept(shared, SAVED)).not.toBeNull();
  await press(shared, a.outErase);
  await expect(shared.getByText(a.outDone)).toBeVisible();
  expect(await kept(shared, SAVED)).toBeNull();
  expect(google.now.work).not.toBeNull(); // still in the account
});

test('what is written in another tab while logging out goes to the account before anything is cleared', async ({ browser }, info) => {
  const google = cloud();
  const page = await device(google, browser, info, { [DRAFT]: draft('Câu đầu.') });
  await allSaved(page);
  await write(page, DRAFT, draft('Câu thứ hai.'));
  google.now.during = async () => {
    // the work was read already, and now it is on its way to Google
    google.now.during = () => write(page, DRAFT, draft('Câu viết ở tab khác.'));
  };
  await press(page, a.outErase);
  await expect(page.getByText(a.outDone)).toBeVisible();
  expect(await kept(page, DRAFT)).toBeNull();
  const again = await device(google, browser, info);
  await allSaved(again);
  expect(await first(again)).toBe('Câu viết ở tab khác.');
});

test('an account that was emptied or damaged by hand takes nothing away here', async ({ browser }, info) => {
  const google = cloud();
  const page = await device(google, browser, info, { [SAVED]: saved, [DRAFT]: draft('Còn nguyên.') });
  await allSaved(page);
  const change = async (work: unknown) => ((google.now.work = await pack(work)), (google.now.version += 1));
  await change([]);
  await press(page, a.now);
  await expect(page.getByText(a.is.unreadable)).toBeVisible();
  await change({});
  await now(page);
  expect([await kept(page, SAVED) !== null, await first(page)]).toEqual([true, 'Còn nguyên.']);
  const again = await device(google, browser, info); // and it went in again
  await allSaved(again);
  expect([await kept(again, SAVED) !== null, await first(again)]).toEqual([true, 'Còn nguyên.']);
});

test('work that was damaged on this device is mended from the account, not deleted there', async ({ browser }, info) => {
  const google = cloud();
  const page = await device(google, browser, info, { [SAVED]: saved, [DRAFT]: draft('Bản tốt.') });
  await allSaved(page);
  const good = await kept(page, SAVED);
  await page.evaluate(([one, two]) => [one!, two!].forEach((k) => localStorage.setItem(k, localStorage.getItem(k)!.slice(0, 40))), [SAVED, DRAFT]);
  await now(page);
  expect(JSON.parse((await kept(page, SAVED))!)).toEqual(JSON.parse(good!));
  expect(await first(page)).toBe('Bản tốt.');
});

test('work that is still on its way does not come back after everything was deleted here', async ({ browser }, info) => {
  const google = cloud();
  const one = await device(google, browser, info, { [SAVED]: saved });
  await allSaved(one);
  const two = await device(google, browser, info);
  await allSaved(two);
  await write(one, DRAFT, draft('Mới từ máy một.'));
  await now(one);
  google.now.during = () => two.evaluate(() => Object.keys(localStorage).filter((k) => /^inquora:(?!keep)/.test(k)).forEach((k) => localStorage.removeItem(k)));
  await press(two, a.now);
  await expect(two.getByText(a.as(google.email))).toBeHidden();
  expect(await two.evaluate(() => Object.keys(localStorage).filter((k) => /^inquora:(saved|draft|account)/.test(k)))).toEqual([]);
});

test('a login that was left in the middle does not stay in the browser', async ({ browser }, info) => {
  const google = cloud();
  const half = { 'inquora:account': item(null), [SAVED]: saved }; // Google said yes, and then the page was closed at the question whose work this is
  const names = (page: Page) => page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('firebase:')));
  const one = await device(google, browser, info, half);
  expect(await names(one)).toHaveLength(1);
  await press(one, a.logIn); // the next time somebody wants to log in
  await expect.poll(() => names(one)).toEqual([]);
  const two = await device(google, browser, info, half);
  two.on('dialog', (d) => void d.accept());
  await press(two, t.settings.erase);
  await expect(two.getByText(t.settings.erased)).toBeVisible();
  expect(await names(two)).toEqual([]);
  expect(google.now.writes).toBe(0);
});

test('deleting everything here does not empty the account', async ({ browser }, info) => {
  const google = cloud();
  const page = await device(google, browser, info, { [SAVED]: saved });
  await allSaved(page);
  const { writes } = google.now;
  await expect(page.getByText(a.erase)).toBeVisible();
  page.on('dialog', (d) => void d.accept());
  await press(page, t.settings.erase);
  await expect(page.getByText(t.settings.erased)).toBeVisible();
  await expect(page.getByText(a.as(google.email))).toBeHidden(); // logged out first
  expect(await kept(page, SAVED)).toBeNull();
  await page.reload();
  await expect(page.locator('h1')).toBeVisible();
  expect([google.now.writes, google.now.work !== null]).toEqual([writes, true]);
  const again = await device(google, browser, info);
  await allSaved(again);
  expect(await kept(again, SAVED)).not.toBeNull();
});

test('an account that was deleted elsewhere logs out and says so on every page', async ({ browser }, info) => {
  const google = cloud();
  const page = await device(google, browser, info, { [SAVED]: saved });
  await allSaved(page);
  google.now.gone = true;
  google.now.work = null;
  await page.goto('/home/');
  await expect(page.getByText(a.is.ended)).toBeVisible();
  await page.getByRole('link', { name: a.notice }).click();
  await expect(page.getByText(a.is.ended)).toBeVisible();
  await expect(page.getByRole('button', { name: a.logIn })).toBeVisible();
  expect(await kept(page, SAVED)).not.toBeNull();
});

test('when the database is closed, somebody new is logged out and nothing of them stays', async ({ browser }, info) => {
  const google = cloud({ open: false });
  const page = await device(google, browser, info, { [SAVED]: saved });
  await expect(page.getByText(a.is.closed)).toBeVisible();
  expect([google.now.gone, google.now.work]).toEqual([true, null]);
  expect(await kept(page, SAVED)).not.toBeNull();
  expect(await kept(page, 'inquora:account')).toBeNull();
});

test('before logging in: what it means, and a Google that cannot be reached', async ({ page, context }) => {
  await context.route(/google|firebaseapp|gstatic/, (route) => route.abort('internetdisconnected'));
  await page.goto('/settings/');
  await press(page, a.logIn);
  await expect(page.getByRole('heading', { name: a.beforeTitle })).toBeFocused();
  for (const [, text] of a.before) await expect(page.getByText(text!)).toBeVisible();
  await expect(page.getByText(a.shared[1]!)).toBeVisible();
  await looksRight(page);
  await choose(page, 'age', a.ages.self);
  await press(page, a.go);
  await expect(page.getByText(a.problems.failed)).toBeVisible({ timeout: 20_000 });
  await press(page, a.later);
  await expect(page.getByRole('button', { name: a.logIn })).toBeVisible();
});

test.describe('inside Zalo', () => {
  test.use({ userAgent: 'Mozilla/5.0 (Linux; Android 14; SM-A155F) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/143.0.0.0 Mobile Safari/537.36 Zalo android/24110650 ZaloTheme/light ZaloLanguage/vi' });
  test('Google does not allow it, so another browser is suggested', async ({ page }) => {
    await page.goto('/settings/');
    await press(page, a.logIn);
    await expect(page.getByText(a.inApp('Zalo'))).toBeVisible();
    await expect(page.getByRole('button', { name: a.go })).toHaveCount(0);
  });
});

test('nothing of Google is loaded before somebody wants to log in', async ({ page }) => {
  const scripts: Promise<string>[] = [];
  page.on('response', (r) => r.url().endsWith('.js') && scripts.push(r.text().catch(() => '')));
  for (const path of ['/home/', '/settings/']) {
    await page.goto(path);
    await page.waitForLoadState('networkidle');
  }
  await expect(page.getByRole('button', { name: a.logIn })).toBeVisible();
  const all = await Promise.all(scripts);
  expect(all.length).toBeGreaterThan(3);
  expect(all.filter((text) => text.includes('identitytoolkit'))).toEqual([]);
});

test('in English: before logging in, logged in, and a choice between two versions', async ({ browser, page }, info) => {
  await page.goto('/en/settings/');
  await press(page, english.logIn);
  await press(page, english.go);
  await expect(page.getByText(english.problems.age)).toBeVisible();
  await choose(page, 'age', english.ages.parent);
  await expect(page.getByText(english.parentText)).toBeVisible();
  expect.soft(await vietnamese(page)).toEqual([]);

  const google = cloud();
  const one = await device(google, browser, info, { [DRAFT]: draft('First.') });
  await allSaved(one);
  const two = await device(google, browser, info);
  await allSaved(two);
  await write(one, DRAFT, draft('From one.'));
  await now(one);
  await write(two, DRAFT, draft('From two.'));
  await two.goto('/en/settings/');
  await expect(two.getByRole('heading', { name: english.twoTitle })).toBeVisible();
  await expect(two.getByText(english.as(google.email))).toBeVisible();
  expect.soft(await vietnamese(two)).toEqual([]);
  await two.goto('/en/home/');
  await expect(two.getByRole('link', { name: english.notice })).toBeVisible();
  expect.soft(await vietnamese(two)).toEqual([]);
});
