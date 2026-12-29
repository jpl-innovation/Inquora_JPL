import AxeBuilder from '@axe-core/playwright';
import { everything, expect, LESSON, seed, sideways, test } from './helpers.ts';

const PAGES = ['/privacy/', '/terms/', '/credits/'];

test('privacy, terms and copyright are in the footer and easy to read, with links that work', async ({ page, request }) => {
  await page.goto('/home/');
  const rules = page.locator('.footer-rules a');
  await expect(rules).toHaveCount(5);
  for (const [i, url] of PAGES.entries()) {
    await page.goto('/home/');
    await rules.nth(i).click();
    await expect(page).toHaveURL(new RegExp(`${url}$`));
    await expect(page.locator('h1')).toBeVisible();
    await expect(page).toHaveTitle(/./);
    expect(await sideways(page), url).toBe(0);
    expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id), url).toEqual([]);
    const near = await page.locator('main a').evaluateAll((all) => (all as HTMLAnchorElement[]).map((a) => a.href).filter((href) => new URL(href).origin === location.origin));
    for (const href of near) expect((await request.get(href)).status(), href).toBe(200);
  }
});

// The privacy page says so. If this fails, change the site or change the page, before it goes online.
test('no page sends anything to another site by itself or sets a cookie', async ({ page, context, baseURL }) => {
  const away: string[] = [];
  page.on('request', (r) => {
    if (/^http/.test(r.url()) && new URL(r.url()).origin !== new URL(baseURL!).origin) away.push(r.url());
    if (!['GET', 'HEAD'].includes(r.method())) away.push(`${r.method()} ${r.url()}`);
  });
  await seed(page, everything);
  for (const url of ['/', '/home/', '/community/', '/my-research/', '/settings/', '/report/', '/words/', '/simulation/evidence-workspace/', `${LESSON}?step=concepts`, '/milestones/research-report/?step=read-report', ...PAGES]) {
    await page.goto(url);
    await expect(page.locator('h1')).toBeVisible();
    await page.waitForLoadState('networkidle');
  }
  expect(away).toEqual([]);
  expect(await context.cookies()).toEqual([]);
});

test('a link that is sent in a chat shows the picture of INQUORA and the name of the page', async ({ page, request }) => {
  for (const [url, title] of [['/', 'INQUORA'], ['/en/', 'INQUORA'], ['/community/', 'Community']] as const) {
    await page.goto(url);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', new RegExp(title));
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://inquoralearning.org/share.png');
  }
  const picture = await request.get(new URL('../share.png', page.url()).href);
  expect([picture.status(), picture.headers()['content-type']]).toEqual([200, 'image/png']);
});
