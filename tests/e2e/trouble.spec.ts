import type { Page } from '@playwright/test';
import { book, briefPath, expect, finish, LESSON, question, score, sideways, test, type } from './helpers.ts';

const breakStorage = (page: Page) =>
  page.evaluate(() => {
    const real = Storage.prototype.setItem;
    Storage.prototype.setItem = () => { throw new DOMException('full', 'QuotaExceededError'); };
    (window as unknown as { mend: () => void }).mend = () => { Storage.prototype.setItem = real; };
  });
const mendStorage = (page: Page) => page.evaluate(() => (window as unknown as { mend: () => void }).mend());

test('work that cannot be stored stays on the page and can be tried again', async ({ page }) => {
  await page.goto(`${LESSON}?step=simulation`);
  await breakStorage(page);
  await page.getByLabel('Đối tượng nghiên cứu').fill('Grade 10 students');
  const alert = page.locator('main').getByRole('alert');
  await expect(alert).toBeVisible();
  await expect(page.getByLabel('Đối tượng nghiên cứu')).toHaveValue('Grade 10 students');
  await mendStorage(page);
  await alert.getByRole('button').click();
  await expect(alert).toBeHidden();
  await page.reload();
  await expect(page.getByLabel('Đối tượng nghiên cứu')).toHaveValue('Grade 10 students');
});

test('a failed save never says it worked', async ({ page }) => {
  await finish(page);
  await page.goto(`${LESSON}?step=reflection`);
  await page.getByLabel('Điều gì đã thay đổi?').fill('Một ý mới.');
  await page.locator('nav a[href="?step=save"]').click();
  await breakStorage(page);
  await page.getByRole('button', { name: 'Lưu thay đổi' }).click();
  const alert = page.locator('main').getByRole('alert');
  await expect(alert).toBeVisible();
  await expect(page.getByText('Đã lưu Inquiry Profile.')).toBeHidden();
  await mendStorage(page);
  await alert.getByRole('button').click();
  await expect(page.getByText('Đã lưu Inquiry Profile.')).toBeVisible();
});

test('a browser that blocks storage still lets a student work, and says so', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('denied', 'SecurityError'); } });
  });
  await page.goto(`${LESSON}?step=simulation`);
  await expect(page.locator('main').getByRole('alert')).toBeVisible();
  await briefPath(page);
  await expect(question(page)).toHaveText(/sleep quality/);
  await page.goto('/my-research/');
  await expect(page.locator('main').getByRole('alert')).toBeVisible();
});

test('a damaged record is reported and the others still open', async ({ page }) => {
  await finish(page);
  await page.evaluate(() => localStorage.setItem('inquora:saved:broken', '{oops'));
  await page.goto('/my-research/');
  await expect(book(page, 'Inquiry Profile')).toHaveCount(1);
  await expect(page.getByText('1 bản lưu bị hỏng')).toBeVisible();
  await page.goto('/my-research/view/?id=broken');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.goto('/my-research/view/?id=nothing-here');
  await expect(page.getByRole('link', { name: 'Về My Research' })).toBeVisible();
});

test('very long or strange text cannot break the page', async ({ page }) => {
  await page.goto(`${LESSON}?step=simulation`);
  await type(page, 0, '<img src=x onerror=alert(1)>');
  await type(page, 1, 'W'.repeat(60));
  await type(page, 2, 'Nghiêng ngả '.repeat(5).trim());
  await type(page, 3, 'M'.repeat(60));
  await page.getByLabel('Đối tượng nghiên cứu').fill('x'.repeat(120));
  await page.getByLabel('Bối cảnh nghiên cứu').fill('học sinh '.repeat(13));
  await expect(question(page)).toHaveText(/x{120}/);
  await expect(page.locator('main img')).toHaveCount(0);
  expect(await sideways(page)).toBe(0);
  await page.getByLabel('Câu hỏi nghiên cứu của bạn').fill('Q'.repeat(300));
  await page.goto(`${LESSON}?step=reflection`);
  expect(await sideways(page)).toBe(0);
});

test('switching language changes the suggested question, not the student’s own', async ({ page }) => {
  await page.goto(`${LESSON}?step=simulation`);
  await briefPath(page);
  await page.getByLabel('Câu hỏi nghiên cứu của bạn').fill('Mine?');
  await page.getByRole('radio', { name: 'Tiếng Việt' }).check();
  await expect(question(page)).toHaveText(/liên quan/);
  await expect(page.getByLabel('Câu hỏi nghiên cứu của bạn')).toHaveValue('Mine?');
  await page.locator('nav a[href="?step=self-assessment"]').click();
  await score(page, 4);
  await page.reload();
  await expect(page.getByRole('radio').nth(3)).toBeChecked();
});

test('an unknown address shows a way back', async ({ page }) => {
  await page.goto('/no-such-page/');
  await page.locator('main a.btn').click();
  await expect(page.getByRole('heading', { level: 1, name: 'Từ tò mò đến câu hỏi nghiên cứu' })).toBeVisible();
});
