import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { book, expect, sideways, test } from './helpers.ts';

const old = JSON.parse(readFileSync('tests/fixtures/records.json', 'utf8')) as Record<string, unknown>;
const fill = async (page: Page) => {
  await page.goto('/home/');
  await page.evaluate((all) => Object.entries(all).forEach(([k, v]) => localStorage.setItem(k, JSON.stringify(v))), old);
};
const bring = async (page: Page, name: string, text: string) => {
  const choosing = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Mở file đã tải' }).click();
  await (await choosing).setFiles({ name, mimeType: 'application/json', buffer: Buffer.from(text) });
};

test('work goes out in a file and comes back in an empty browser', async ({ page }) => {
  await fill(page);
  await page.goto('/my-research/');
  const saving = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Tải bài của mình về' }).click();
  const file = await saving;
  expect(file.suggestedFilename()).toMatch(/^inquora-\d{4}-\d\d-\d\d\.json$/);
  const text = readFileSync(await file.path(), 'utf8');

  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.locator('.desk-books')).toHaveCount(0);
  await page.getByRole('button', { name: 'Tải bài của mình về' }).click();
  await expect(page.getByText('Bạn chưa có bài nào để tải về.')).toBeVisible();

  await bring(page, 'inquora.json', text);
  await expect(page.getByRole('heading', { name: 'Trong file có gì' })).toBeFocused();
  expect(await sideways(page)).toBe(0);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page.getByRole('button', { name: 'Thêm vào đây' }).click();
  await expect(page.getByText('Đã thêm xong.')).toBeVisible();
  await expect(page.locator('.desk-books > li')).toHaveCount(6);
  await book(page, 'Source Evaluation Sheet').getByRole('link').click();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.goto('/milestones/research-report/?step=write');
  await expect(page.locator('main')).toContainText('Mạng xã hội trước giờ ngủ');

  await page.goto('/my-research/');
  await bring(page, 'again.json', text);
  await expect(page.getByText('Mọi thứ trong file này đã có sẵn ở đây.')).toBeVisible();
});

test('a wrong file changes nothing, and a full browser takes nothing', async ({ page }) => {
  await page.goto('/my-research/');
  await bring(page, 'photo.json', 'not a file of ours');
  await expect(page.getByText('File này không phải file bài làm của INQUORA')).toBeVisible();
  await bring(page, 'mine.json', JSON.stringify({ app: 'inquora', format: 1, items: Object.fromEntries(Object.entries(old).map(([k, v]) => [k.slice(8), v])) }));
  await page.evaluate(() => { Storage.prototype.setItem = () => { throw new DOMException('full', 'QuotaExceededError'); }; });
  await page.getByRole('button', { name: 'Thêm vào đây' }).click();
  await expect(page.getByText('Trình duyệt đã hết chỗ')).toBeVisible();
  expect(await page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('inquora:saved')).length)).toBe(0);
});
