import { expect, type Page } from '@playwright/test';
import type { SheetBlock } from '../../../src/lib/missions/sheet.ts';

/** Plays a `sheet` block: every cell right, or wrong but answered. */
export async function sheet(page: Page, block: SheetBlock, right: boolean): Promise<void> {
  for (const cell of block.cells) {
    const input = page.locator(`[id="${block.id}:${cell.id}"]`);
    await input.fill(right ? String(cell.answer) : '=B999');
    await input.press('Enter');
    await expect(page.locator('form').filter({ has: input }).locator('.verdict')).toContainText(right ? 'Chính xác' : 'Chưa chính xác');
  }
}
