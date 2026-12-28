import { t } from '../../src/i18n/vi.ts';
import { expect, test } from './helpers.ts';

const w = t.wordList;

test('a research word is found in either language, with or without accents, and opens its lesson', async ({ page }) => {
  await page.goto('/home/');
  await page.locator('.footer-pages').getByRole('link', { name: w.title }).click();
  await expect(page.locator('h1')).toHaveText(w.title);
  const words = page.locator('.word-list dt a');
  const all = await words.count();
  expect(all).toBeGreaterThan(40);
  await expect(page.getByRole('status').filter({ hasText: w.found(all) })).toBeVisible();
  const box = page.getByLabel(w.search);
  await box.fill('claim');
  await expect(words.first()).toHaveText('Claim');
  await box.fill('trích dẫn');
  const found = await words.allTextContents();
  expect(found.length).toBeGreaterThan(0);
  await box.fill('trich dan');
  await expect(words).toHaveText(found);
  await box.fill('zzz');
  await expect(page.getByText(w.none)).toBeVisible();
  await expect(words).toHaveCount(0);
  await box.fill('claim');
  await expect(words.first()).toHaveText('Claim');
  await page.locator('.word-list dl > div').first().locator('dd').last().click({ force: true }); // the whole entry can be pressed: the link lies over it
  await expect(page).toHaveURL(/\/milestones\/evidence-challenge\//);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});
