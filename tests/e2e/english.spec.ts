import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { everything, expect, LESSON, seed, sideways, test, vietnamese } from './helpers.ts';

const button = (page: Page, name: 'English' | 'Tiếng Việt') => page.locator('header').getByRole('button', { name, exact: true });
const lessons = ['question-builder', 'source-detective', 'evidence-challenge', 'citation-clinic', 'knowledge-brief'];
const steps = (slug: string, names: string[]) => names.map((s) => `/milestones/${slug}/?step=${s}`);
const ALL = ['intro', 'concepts', 'case-study', 'simulation', 'self-assessment', 'reflection', 'save'];
const PLACES: Record<string, string[]> = {
  pages: ['/', '/home/', '/community/', '/simulation/', '/my-research/', '/my-research/print/', '/privacy/', '/terms/', '/credits/', '/words/', '/report/', '/settings/', '/no-such-page/', ...['topic-tree', 'evaluation-table', 'evidence-workspace', 'citation-builder', 'brief-editor'].map((id) => `/simulation/${id}/`)],
  'lessons 1 and 2': [...steps('question-builder', ALL), ...steps('source-detective', ['read', 'practise', 'look-back'])],
  'lessons 3 to 5': lessons.slice(2).flatMap((slug) => steps(slug, ALL)),
  projects: [...steps('research-report', ['lessons', 'read-report', 'ask', 'literature', 'method', 'data', 'write', 'finish']), ...steps('research-poster', ['lessons', 'read-poster', 'findings', 'chart', 'design', 'present', 'finish'])],
};

for (const [name, urls] of Object.entries(PLACES)) {
  test(`every page is in English: ${name}`, async ({ page }) => {
    test.setTimeout(150_000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const url of urls) {
      await page.goto(`/en${url}`);
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
      await expect(page.locator('h1')).toBeVisible();
      const closed = page.locator('main details:not([open]) > summary');
      while (await closed.count()) await closed.first().click();
      expect.soft(await vietnamese(page), url).toEqual([]);
      expect.soft(await sideways(page), url).toBe(0);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect.soft(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join()}`), url).toEqual([]);
    }
  });
}

test('changing language keeps the step, the words just typed, the place on the page and the focus', async ({ page }) => {
  await page.goto('/simulation/evidence-workspace/');
  const claim = page.getByLabel('Claim', { exact: true });
  await claim.fill('Mình vừa viết câu này.');
  await button(page, 'English').click(); // at once, before any pause in typing
  await expect(page).toHaveURL(/\/en\/simulation\/evidence-workspace\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(claim).toHaveValue('Mình vừa viết câu này.'); // never translated
  await expect(button(page, 'English')).toBeFocused();
  await expect(button(page, 'English')).toHaveAttribute('aria-pressed', 'true');

  await page.goto(`/en${LESSON}?step=concepts`);
  await expect(page.locator('main h2').first()).toBeVisible();
  await button(page, 'Tiếng Việt').focus();
  await page.evaluate(() => window.scrollTo({ top: 700, behavior: 'instant' }));
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/(?<!\/en)\/milestones\/question-builder\/\?step=concepts$/);
  await expect(button(page, 'Tiếng Việt')).toBeFocused();
  await expect.poll(() => page.evaluate(() => Math.round(scrollY))).toBe(700);
});

test('the choice is kept for the next visit, also for a link in the other language', async ({ page }) => {
  await page.goto('/home/');
  await button(page, 'English').click();
  await expect(page).toHaveURL(/\/en\/home\/$/);
  await page.goto('/my-research/?a=1#b');
  await expect(page).toHaveURL(/\/en\/my-research\/\?a=1#b$/);
  await page.locator('header').getByRole('link', { name: 'Simulation' }).click();
  await expect(page).toHaveURL(/\/en\/simulation\/$/);
  await button(page, 'Tiếng Việt').click();
  await expect(page).toHaveURL(/(?<!\/en)\/simulation\/$/);
  await page.goto('/en/home/');
  await expect(page).toHaveURL(/(?<!\/en)\/home\/$/);
  await expect(page.locator('html')).not.toHaveCSS('visibility', 'hidden');
});

test('someone who chose English never sees Vietnamese first', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('inquora:language', 'en');
    const seen = JSON.parse(sessionStorage.getItem('seen') ?? '[]') as string[];
    const look = () => {
      const root = document.documentElement;
      if (document.body && getComputedStyle(root).visibility === 'visible') seen.push(root.lang);
      sessionStorage.setItem('seen', JSON.stringify([...new Set(seen)]));
    };
    new MutationObserver(look).observe(document, { childList: true, subtree: true });
  });
  await page.goto('/home/');
  await expect(page).toHaveURL(/\/en\/home\/$/);
  await expect(page.locator('h1')).toBeVisible();
  expect(await page.evaluate(() => JSON.parse(sessionStorage.getItem('seen')!))).toEqual(['en']);
});

test('old saved work opens in both languages', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en/home/');
  await seed(page, everything);
  for (const id of ['evidence-argument', 'citation-record', 'knowledge-brief', 'research-project']) {
    await page.goto(`/en/my-research/view/?id=${id}`);
    await expect(page.getByRole('article').first()).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await button(page, 'Tiếng Việt').click();
    await expect(page).toHaveURL(new RegExp(`(?<!/en)/my-research/view/\\?id=${id}$`));
    await expect(page.getByRole('article').first()).toBeVisible();
    await page.evaluate(() => localStorage.removeItem('inquora:language'));
  }
});

test('a highlight belongs to the language it was made in', async ({ page }) => {
  await page.goto('/milestones/evidence-challenge/?step=concepts');
  await page.getByRole('button', { name: 'Highlighter' }).click();
  await page.locator('.sentence').first().click();
  await button(page, 'English').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('mark.lit')).toHaveCount(0);
  await page.goto('/en/simulation/evidence-workspace/');
  await page.getByRole('button', { name: 'Theory', exact: true }).click();
  const list = page.getByRole('dialog').getByRole('listitem').filter({ has: page.locator('p[lang="vi"]') });
  await expect(list).toHaveCount(1);
  await expect(list.locator('p')).toHaveCount(1); // no "this text has changed"
});

test('the header has room for everything, and the language changes without motion too', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/home/');
  for (const name of ['English', 'Tiếng Việt'] as const) {
    const box = (await button(page, name).boundingBox())!;
    expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
  }
  const tops = await page.locator('header').evaluate((el) => [...el.querySelectorAll('.brand, .languages, .sky-switch')].map((x) => { const b = x.getBoundingClientRect(); return Math.round(b.top + b.height / 2); }));
  expect(tops).toHaveLength(3);
  expect(Math.max(...tops) - Math.min(...tops)).toBeLessThan(8); // all on one line
  await button(page, 'English').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});
