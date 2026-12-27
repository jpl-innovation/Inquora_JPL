import type { Page } from '@playwright/test';
import type { TreeBlock } from '../../../src/lib/missions/tree.ts';

const pick = (page: Page, name: string, value: string) => page.locator(`label:has(input[name="${name}"][value="${value}"])`).click();

/** Plays a `tree` block. "Wrong" is another branch, and a question the review has plenty to say about. */
export async function tree(page: Page, block: TreeBlock, right: boolean): Promise<void> {
  if (block.id === 'topic') return pick(page, 'topic', right ? 'social-media' : 'education');
  if (block.id === 'path') {
    const [topic] = await page.evaluate(() => [JSON.parse(localStorage.getItem('inquora:draft:question-mission:exercise')!).data.picks.topic as string]);
    const social = block.topics.find((x) => x.id === topic)!;
    const direction = social.directions[topic === 'social-media' && right ? 1 : 0]!;
    for (const [i, id] of [direction.id, direction.factors[0]!.id, direction.issues[0]!.id].entries()) {
      const level = page.locator(`[data-level="${i + 1}"]`);
      const node = level.locator('[data-chosen]');
      if (await node.count()) await node.click();
      await level.locator(`[data-id="${id}"]`).click();
    }
    return;
  }
  if (block.id === 'focus') {
    await pick(page, 'focus:who', right ? 'high' : 'teens');
    await pick(page, 'focus:when', 'w0');
    const issues = page.locator('input[name="focus:what"]');
    return pick(page, 'focus:what', (await issues.nth(right ? 0 : 1).getAttribute('value'))!);
  }
  if (block.id === 'question') {
    await page.locator('[id="question:text"]').fill(right ? block.sample!.text : 'Mạng xã hội có hại không?');
    const send = page.getByRole('button', { name: /^(Gửi để xem góp ý|Xem góp ý cho bản mới)$/ });
    if (await send.count()) await send.click();
    return;
  }
  for (const line of block.self!) await page.getByRole('checkbox', { name: line, exact: true }).setChecked(right);
}
