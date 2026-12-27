import { expect, type Page } from '@playwright/test';
import type { ChartBlock } from '../../../src/lib/missions/chart.ts';

/** Plays a `chart` block: every part right, or the first wrong choice everywhere. */
export async function chart(page: Page, block: ChartBlock, right: boolean): Promise<void> {
  for (const field of block.fields) await page.locator(`[id="${block.id}:${field.id}"]`).selectOption(field.options.find((o) => Boolean(o.right) === right)!.id);
  const task = page.locator('.task').filter({ has: page.locator(`[id="${block.id}"]`) });
  await task.getByRole('button', { name: 'Kiểm tra', exact: true }).click();
  const n = block.fields.length;
  await expect(task.locator('.verdict')).toContainText(`${right ? n : 0}/${n} lựa chọn`);
}
