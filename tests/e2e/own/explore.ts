/* The `explore` part of a mission. */
import type { Page } from '@playwright/test';
import type { ExploreBlock } from '../../../src/lib/missions/explore.ts';
import { expect } from '../helpers.ts';

/** Plays an `explore` block: every part opened and its question answered right, or wrong but answered. */
export async function explore(page: Page, block: ExploreBlock, right: boolean): Promise<void> {
  const root = page.locator(`[id="${block.id}"]`);
  for (const part of block.parts) {
    await root.locator(`[data-open-part="${part.id}"]`).click();
    const question = root.locator('.task').filter({ has: page.locator(`[id="${block.id}:${part.id}"]`) });
    const option = part.options.find((o) => Boolean(o.right) === right)!;
    await question.locator('label').filter({ hasText: option.text }).click();
    const check = question.getByRole('button', { name: 'Kiểm tra', exact: true });
    if (await check.count()) await check.click();
    await expect(question.locator('.verdict')).toContainText(right ? 'Chính xác' : 'Chưa chính xác');
  }
}
