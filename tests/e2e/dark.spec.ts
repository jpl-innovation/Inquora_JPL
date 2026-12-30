import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { everything, expect, seed, sideways, test } from './helpers.ts';

const toggle = (page: Page) => page.getByRole('button', { name: 'Dark mode' });
const paper = (page: Page) => page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
const LIGHT = 'rgb(247, 249, 248)';
const DARK = 'rgb(16, 26, 23)';

test('the look follows the device until the student chooses, and the choice is kept', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.goto('/home/');
  expect(await paper(page)).toBe(LIGHT);
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await expect.poll(() => paper(page)).toBe(DARK);
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');
  await toggle(page).click();
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'false');
  expect(await paper(page)).toBe(LIGHT);
  await page.reload();
  expect(await paper(page)).toBe(LIGHT); // though the device is dark
  await toggle(page).focus();
  await page.keyboard.press('Space');
  await expect.poll(() => paper(page)).toBe(DARK);
  await page.goto('/my-research/');
  expect(await paper(page)).toBe(DARK);
});

test('a dark page is dark from its first moment', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.addInitScript(() => {
    localStorage.setItem('inquora:theme', 'dark');
    // Every look the page has had by the time its body exists.
    new MutationObserver(() => { if (document.body) (window as unknown as { seen: string[] }).seen = [...((window as unknown as { seen?: string[] }).seen ?? []), document.documentElement.dataset.theme ?? 'none']; }).observe(document, { childList: true, subtree: true });
  });
  await page.goto('/home/');
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');
  expect(new Set(await page.evaluate(() => (window as unknown as { seen: string[] }).seen))).toEqual(new Set(['dark']));
});

test('paper is printed light', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await seed(page, everything);
  await page.goto('/my-research/view/?id=research-project');
  await expect(page.getByRole('article').first()).toBeVisible();
  await page.emulateMedia({ media: 'print', colorScheme: 'dark' });
  await expect.poll(() => paper(page)).toBe('rgb(255, 255, 255)');
  expect(await page.getByRole('article').first().evaluate((el) => getComputedStyle(el).color)).toBe('rgb(20, 35, 31)');
});

test('the chosen look comes back when something else, like a browser extension, changed the page first', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ colorScheme: 'light' });
  await context.addInitScript(() => {
    localStorage.setItem('inquora:theme', 'dark');
    sessionStorage.setItem('inquora-opened', '1');
    new MutationObserver((_, seen) => {
      const main = document.querySelector('main');
      if (!main) return;
      seen.disconnect();
      main.prepend(document.createElement('div'));
    }).observe(document, { childList: true, subtree: true });
  });
  const page = await context.newPage();
  const again = page.waitForEvent('pageerror'); // React says that it draws the page again
  await page.goto(`${baseURL!.replace(/\/$/, '')}/home/`);
  expect((await again).message).toContain('#418');
  await expect(page.locator('h1')).toBeVisible();
  await expect.poll(() => paper(page)).toBe(DARK);
  await context.close();
});

const steps = (slug: string, names = ['intro', 'concepts', 'case-study', 'simulation', 'self-assessment', 'reflection', 'save']) => names.map((s) => `/milestones/${slug}/?step=${s}`);
const PLACES: Record<string, string[]> = {
  pages: ['/', '/home/', '/community/', '/simulation/', '/my-research/', '/my-research/print/', '/words/', '/report/', '/settings/', '/privacy/', '/no-such-page/', '/community/?work=evidence-argument', ...['evidence-argument', 'citation-record', 'knowledge-brief', 'research-project'].map((id) => `/my-research/view/?id=${id}`)],
  exercises: ['topic-tree', 'evaluation-table', 'evidence-workspace', 'citation-builder', 'brief-editor'].map((id) => `/simulation/${id}/`),
  'lessons 1 and 2': [...steps('question-builder'), ...steps('source-detective', ['read', 'practise', 'look-back'])],
  'lessons 3 and 4': [...steps('evidence-challenge'), ...steps('citation-clinic')],
  'lesson 5 and the report': [...steps('knowledge-brief'), ...steps('research-report', ['lessons', 'read-report', 'ask', 'literature', 'method', 'data', 'write', 'finish'])],
  poster: steps('research-poster', ['lessons', 'read-poster', 'findings', 'chart', 'design', 'present', 'finish']),
};
for (const [name, urls] of Object.entries(PLACES)) {
  test(`axe finds nothing in the dark: ${name}`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
    await seed(page, everything);
    for (const url of urls) {
      await page.goto(url);
      await expect(page.locator('h1')).toBeVisible();
      expect(await paper(page)).toBe(DARK);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect.soft(violations.map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target} ${n.any[0]?.message ?? ''}`).join(' / ')}`), url).toEqual([]);
      expect.soft(await sideways(page), url).toBe(0);
    }
  });
}
