import { expect, test as base, type Page } from '@playwright/test';

/** Every test also fails on a page error, a console error or a missing file. */
export const test = base.extend<{ clean: void }>({
  clean: [
    async ({ page }, use) => {
      const problems: string[] = [];
      page.on('pageerror', (e) => problems.push(e.message));
      page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
      page.on('response', (r) => r.status() >= 400 && !r.url().includes('/no-such-page') && problems.push(`${r.status()} ${r.url()}`));
      await use();
      expect(problems.filter((p) => !p.includes('Failed to load resource'))).toEqual([]);
    },
    { auto: true },
  ],
});
export { expect };

export const LESSON = '/milestones/question-builder/';
export const question = (page: Page) => page.locator('.q');
export const next = (page: Page) => page.getByRole('button', { name: 'Tiếp tục', exact: true }).click();

/** Picks a branch by name, opening its level again first on a phone. */
export async function pick(page: Page, level: number, name: string) {
  const column = page.locator(`[data-level="${level}"]`);
  const branch = column.getByRole('button', { name });
  await page.locator('.tree').waitFor(); // isVisible() below does not wait for the page
  if (!(await branch.isVisible())) await column.locator('[aria-pressed="true"]').click();
  await branch.click();
}
export async function type(page: Page, level: number, text: string) {
  const column = page.locator(`[data-level="${level}"]`);
  const box = column.getByRole('textbox');
  if (!(await box.isVisible())) await column.getByRole('button', { name: 'Tự viết' }).click();
  await box.fill(text);
  await column.getByRole('button', { name: 'Xong' }).click();
}
export async function briefPath(page: Page) {
  await pick(page, 0, 'Social media');
  await pick(page, 1, 'sleep');
  await pick(page, 2, 'use before bedtime');
  await pick(page, 3, 'sleep quality');
}
export async function focus(page: Page) {
  await page.getByLabel('Population').fill('high school students');
  await page.getByLabel('Context').fill('at my school');
  await page.getByRole('button', { name: /^Dùng:/ }).click();
}
export async function score(page: Page, level = 3) {
  for (const group of ['Topic Specificity', 'Researchability', 'Question Clarity']) {
    await page.getByRole('group', { name: group }).getByRole('radio').nth(level - 1).check();
  }
}
/** Work through the whole builder with the brief's example, from the simulation step to "saved". */
export async function finish(page: Page) {
  await page.goto(`${LESSON}?step=simulation`);
  await briefPath(page);
  await focus(page);
  await page.getByRole('button', { name: 'Bắt đầu từ câu gợi ý' }).click();
  await next(page);
  await score(page);
  await next(page);
  await page.getByLabel('Điều gì đã thay đổi?').fill('Mình hỏi về một thói quen cụ thể.');
  await next(page);
  await page.getByRole('button', { name: 'Lưu vào My Research' }).click();
  await expect(page.getByText('Đã lưu Inquiry Profile.')).toBeVisible();
}
/** How far the page scrolls sideways, once it has had a moment to settle. */
export const sideways = (page: Page) =>
  page.evaluate(async () => {
    const extra = () => document.documentElement.scrollWidth - document.documentElement.clientWidth;
    for (let i = 0; i < 6 && extra() > 0; i++) await new Promise((r) => setTimeout(r, 50));
    return extra();
  });
