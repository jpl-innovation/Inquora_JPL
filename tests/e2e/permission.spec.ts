import AxeBuilder from '@axe-core/playwright';
import { record } from '../samples.ts';
import { expect, LESSON, seed, sideways, test } from './helpers.ts';

test.use({ storageState: { cookies: [], origins: [] } });
const saved = { 'saved:rec-evidence-argument': record('evidence-argument') };

for (const colorScheme of ['light', 'dark'] as const) {
  test(`the question fits, can be read, and hides nothing that has the focus: ${colorScheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    for (const url of ['/', '/home/', LESSON, '/settings/']) {
      await page.goto(url);
      const bar = page.locator('.permission');
      await expect(bar).toBeInViewport();
      expect(await sideways(page), url).toBe(0);
      expect((await bar.boundingBox())!.height, url).toBeLessThan(260);
      expect((await new AxeBuilder({ page }).include('.permission').include('footer').analyze()).violations).toEqual([]);
    }
    await page.goto('/settings/');
    for (let i = 0; i < 25; i++) {
      await page.keyboard.press('Tab');
      const hidden = await page.evaluate(() => {
        const at = document.activeElement!;
        const top = document.querySelector('.permission')!.getBoundingClientRect().top;
        return at !== document.body && !at.closest('.permission') && at.getBoundingClientRect().top > top - 4 ? at.outerHTML.slice(0, 90) : '';
      });
      expect(hidden).toBe('');
    }
  });
}

test('the question does not cover what already has the focus when it arrives', async ({ page }) => {
  let go = () => {};
  const scripts = new Promise<void>((done) => (go = done));
  await page.route('**/*.js', async (route) => {
    await scripts;
    await route.continue();
  });
  await page.goto('/home/', { waitUntil: 'commit' });
  const link = page.locator('footer .spine').first();
  await link.evaluate((el: HTMLElement) => {
    scrollBy({ top: el.getBoundingClientRect().top - innerHeight + 40, behavior: 'instant' });
    el.focus({ preventScroll: true });
  });
  go();
  await expect(page.locator('.permission')).toBeVisible();
  await expect(link).toBeFocused();
  await expect.poll(() => page.evaluate(() => document.querySelector('.permission')!.getBoundingClientRect().top - document.activeElement!.getBoundingClientRect().top)).toBeGreaterThan(40);
});

test('nothing is kept before an answer, and yes keeps what was already written', async ({ page }) => {
  await page.goto(`${LESSON}?step=simulation`);
  await page.getByLabel('Đối tượng nghiên cứu').fill('Grade 10 students');
  await expect.poll(() => page.evaluate(() => Object.keys(sessionStorage).some((k) => k.startsWith('inquora:draft')))).toBe(true);
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
  await page.locator('.permission .btn').first().click();
  await expect(page.locator('.permission')).toHaveCount(0);
  await page.getByLabel('Bối cảnh nghiên cứu').fill('at my school'); // the page goes on writing, now in the other place
  await expect.poll(() => page.evaluate(() => Object.entries(localStorage).some(([k, v]) => k.startsWith('inquora:draft') && v.includes('Grade 10 students') && v.includes('at my school')))).toBe(true);
  expect(await page.evaluate(() => Object.keys(sessionStorage).filter((k) => k.startsWith('inquora:')))).toEqual([]);
  await page.reload();
  await expect(page.getByLabel('Đối tượng nghiên cứu')).toHaveValue('Grade 10 students');
  await expect(page.locator('.permission')).toHaveCount(0);
});

test('no leaves nothing behind, asks before saved work goes, and can be taken back', async ({ page }) => {
  await seed(page, saved);
  await page.goto('/my-research/');
  await expect(page.locator('.desk-books > li')).toHaveCount(1); // from before the question existed
  const no = page.locator('.permission .btn').last();
  page.once('dialog', (d) => void d.dismiss());
  await no.click();
  await expect(page.locator('.permission')).toBeVisible();
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual(['inquora:saved:rec-evidence-argument']);
  page.once('dialog', (d) => void d.accept());
  await no.click();
  await expect(page.locator('.permission')).toHaveCount(0);
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
  await page.reload();
  await expect(page.locator('.desk-books > li')).toHaveCount(1); // still here until the tab closes, and the page says so
  await page.goto('/settings/#keep');
  await expect(page.locator('input[name="keep"]').last()).toBeChecked();
  await page.locator('label:has(input[name="keep"])').first().click();
  await expect(page.locator('input[name="keep"]').first()).toBeChecked();
  expect(await page.evaluate(() => Object.keys(localStorage).sort())).toEqual(['inquora:keep', 'inquora:saved:rec-evidence-argument']);
});

test('the look and the language hold for this visit without permission', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.goto('/settings/');
  await page.locator('label:has(input[name="look"])').nth(1).click();
  await page.locator('header .languages button').last().click();
  await page.waitForURL(/\/en\/settings\/$/);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.goto('/home/');
  await page.waitForURL(/\/en\/home\/$/);
  expect(await page.evaluate(() => localStorage.length)).toBe(0);
});
