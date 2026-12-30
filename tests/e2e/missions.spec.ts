import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { MISSIONS, type MissionId } from '../../src/lib/missions/ids.ts';
import { missions } from '../../src/lib/missions/index.ts';
import type { AskBlock, Block, SortBlock, Stage } from '../../src/lib/missions/type.ts';
import { SHORT } from '../../src/lib/storage.ts';
import { expect, sideways, test, vietnamese } from './helpers.ts';
import { own } from './mission-own.ts';

// Every mission is played from its own data: all right, all wrong first, left in the middle, and by keyboard.
// MISSION=paper-detective tries only one. SHOTS=folder keeps a picture of every stage.
test.describe.configure({ timeout: 200_000 });
const which = MISSIONS.filter((id) => missions[id].stages.length && (!process.env.MISSION || process.env.MISSION.split(',').includes(id)));

const next = (page: Page) => page.getByRole('button', { name: 'Tiếp tục', exact: true }).click();
const heading = (page: Page) => page.locator('main h1');
const task = (page: Page, id: string) => page.locator('.task').filter({ has: page.locator(`[id="${id}"]`) });
const check = (page: Page, id: string) => task(page, id).getByRole('button', { name: 'Kiểm tra', exact: true }).click();
const press = (page: Page, name: string, value: string) => page.locator(`label:has(input[name="${name}"])`).filter({ has: page.locator(`xpath=self::*[normalize-space()=${JSON.stringify(value)}]`) }).click();

async function ask(page: Page, block: AskBlock, right: boolean) {
  const want = right ? block.options.filter((o) => o.right) : [block.options.find((o) => !o.right)!];
  for (const o of block.options) {
    const box = page.locator(`[id="${block.id}"]`).getByRole(block.many ? 'checkbox' : 'radio', { name: o.text, exact: true });
    if (block.many ? (await box.isChecked()) !== want.includes(o) : want.includes(o)) await press(page, block.id, o.text);
  }
  await check(page, block.id);
  await expect(task(page, block.id).locator('.verdict')).toContainText(right ? 'Chính xác' : block.many ? 'Đúng một phần' : 'Chưa chính xác');
}
async function sort(page: Page, block: SortBlock, right: boolean) {
  const free = block.kinds.some((kind) => kind.room);
  const zone = (id: string) => block.kinds.find((kind) => kind.id === id)?.name ?? 'Không dùng';
  // The wrong way round: every place is filled, with the cards of another place where there is room for them.
  const left = Object.fromEntries(block.kinds.map((kind) => [kind.id, kind.room ?? 99]));
  // Everything off the table first, or a right card meets a place that is still full.
  if (right && free) for (const card of block.cards) await press(page, `${block.id}-${card.id}`, 'Không dùng');
  for (const [i, card] of [...block.cards].reverse().entries()) {
    let to = card.answer[0]!;
    if (!right) to = free ? (Object.keys(left).find((id) => left[id]! > 0 && !card.answer.includes(id)) ?? '') : block.kinds[i % block.kinds.length]!.id;
    if (to) left[to]!--;
    await press(page, `${block.id}-${card.id}`, zone(to));
  }
  await check(page, block.id);
  await expect(task(page, block.id).locator('.verdict')).toContainText(right ? `${block.cards.length}/${block.cards.length} thẻ` : 'thẻ đã ở đúng chỗ');
}
export async function solve(page: Page, block: Block, right = true) {
  if (block.type === 'ask') return ask(page, block, right);
  if (block.type === 'sort') return sort(page, block, right);
  if (block.type === 'number') {
    await page.locator(`[id="${block.id}"]`).fill(String(right ? block.answer : block.answer + 37).replace('.', ','));
    await check(page, block.id);
    return expect(task(page, block.id).locator('.verdict')).toContainText(right ? 'Chính xác' : 'Chưa chính xác');
  }
  if (block.type === 'order') {
    if (right)
      for (const [i, id] of block.answer.entries()) {
        const item = task(page, block.id).locator(`[data-card="${id}"]`);
        for (let n = 0; n < block.items.length && (await item.evaluate((el) => [...el.parentElement!.children].indexOf(el))) > i; n++) await item.getByRole('button', { name: /^Đưa lên/ }).click();
      }
    await check(page, block.id);
    return expect(task(page, block.id).locator('.verdict')).toContainText(right ? 'Chính xác' : 'đúng chỗ');
  }
  if (block.type === 'write') {
    await page.locator(`[id="${block.id}"]`).fill(right ? (block.sample?.text ?? 'Bài viết của mình cho phần này, đủ dài để đọc được.') : 'Điện thoại gây ra mọi thứ');
    if (block.rules) await task(page, block.id).getByRole('button', { name: /^Xem góp ý/ }).click();
    return;
  }
  if (block.type !== 'read') return own[block.type]!(page, block as never, right);
}
/** The blocks that are on the page now: some depend on an earlier answer. */
async function play(page: Page, stage: Stage, right = true) {
  for (const block of stage.blocks) {
    if (block.if && !(await page.locator(`[id="${block.id}"]`).count())) continue;
    await solve(page, block, right);
  }
}
async function fits(page: Page, where: string) {
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect.soft(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`), where).toEqual([]);
  expect.soft(await sideways(page), `${where} scrolls sideways`).toBe(0);
}
const shot = async (page: Page, id: string, name: string, project: string) => {
  if (process.env.SHOTS) await page.screenshot({ path: `${process.env.SHOTS}/${id}-${project}-${name}.png`, fullPage: true });
};

for (const id of which) {
  const mission = missions[id as MissionId];
  test(`${id}: every stage done right, saved, opened and opened again`, async ({ page }, info) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`/simulation/${id}/`);
    for (const stage of mission.stages) {
      await expect(heading(page)).toHaveText(stage.title);
      await fits(page, `${stage.id}, empty`);
      await play(page, stage);
      await fits(page, `${stage.id}, done`);
      await shot(page, id, stage.id, info.project.name);
      await next(page);
    }
    await expect(heading(page)).toHaveText('Bạn đã hoàn thành nhiệm vụ');
    await expect(page.locator('.page-sheet')).not.toContainText(/undefined|\[\[|NaN/);
    for (const { label } of mission.piece.rows) await expect.soft(page.locator('.stamped dt').filter({ hasText: label }).first(), `the finished piece has ${label}`).toBeVisible();
    if (SHORT.includes(mission.lesson)) await page.getByRole('link', { name: 'Nhìn lại bài học' }).click(); // it is saved there
    await page.getByRole('button', { name: 'Lưu vào My Research' }).click();
    await expect(page.getByText(/^Đã lưu /)).toBeVisible();
    await fits(page, 'result');
    await shot(page, id, 'result', info.project.name);
    await page.getByRole('link', { name: /^Xem / }).click();
    await expect(page.getByRole('button', { name: 'Mở lại để làm tiếp' })).toBeVisible();
    await fits(page, 'the saved piece');
    await page.getByRole('button', { name: 'Mở lại để làm tiếp' }).click();
    await expect(page).toHaveURL(new RegExp(`/simulation/${id}/`));
    await expect(page.getByText('Bạn đã sửa sau lần lưu trước.')).toHaveCount(0);

    // The same finished work in English and in the dark. What the student wrote stays as it is.
    await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
    for (const stage of [...mission.stages.map((s) => s.id), 'end']) {
      await page.goto(`/en/simulation/${id}/?stage=${stage}`);
      await expect(page).toHaveURL(new RegExp(`stage=${stage}$`));
      await expect(heading(page)).toBeVisible();
      expect(await page.locator('html').getAttribute('data-theme')).toBe('dark');
      await fits(page, `${stage}, English and dark`);
      const own = Object.values(await page.evaluate((key) => JSON.parse(localStorage.getItem(key)!).data.texts as Record<string, string>, `inquora:draft:${id}:exercise`)).join(' ').replace(/[“”]/g, '');
      expect.soft((await vietnamese(page)).filter((said) => !own.includes(said.replace(/[“”]/g, '').trim())), `${stage} in English`).toEqual([]);
      await shot(page, id, `${stage}-en-dark`, info.project.name);
      if (info.project.name === 'phone') continue; // the widths are set here
      for (const width of [320, 768]) {
        await page.setViewportSize({ width, height: 800 });
        expect.soft(await sideways(page), `${stage} at ${width}`).toBe(0);
      }
      await page.setViewportSize({ width: 1280, height: 800 });
    }
  });

  test(`${id}: wrong first, then right; leaving in the middle and going back keep the work`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`/simulation/${id}/`);
    const [first, second] = mission.stages;
    const work = first!.blocks.some((b) => b.type !== 'read');
    if (work) {
      await next(page);
      await expect(page.getByText(/^Còn \d+ việc trước khi sang bước sau/)).toBeVisible();
    }
    await play(page, first!, false);
    const kept = () => page.evaluate((key) => JSON.parse(localStorage.getItem(key)!).data, `inquora:draft:${id}:exercise`);
    const before = await kept();
    await page.reload();
    await expect(heading(page)).toHaveText(first!.title);
    expect(await kept()).toEqual(before);
    await play(page, first!);
    await next(page);
    if (!second) return;
    await expect(heading(page)).toHaveText(second.title);
    await page.goBack();
    await expect(heading(page)).toHaveText(first!.title);
    await page.goForward();
    await expect(heading(page)).toHaveText(second.title);
    await page.reload();
    await expect(heading(page)).toHaveText(second.title);
    await page.goto(`/simulation/${id}/?stage=end`); // a stage that is not open yet
    await expect(heading(page)).toHaveText(second.title);
    for (const stage of mission.stages.slice(1)) {
      await play(page, stage, false);
      await expect(page.locator('main')).not.toContainText(/undefined|\[\[|NaN/);
      await play(page, stage);
      await next(page);
    }
    await expect(heading(page)).toHaveText('Bạn đã hoàn thành nhiệm vụ');
  });
}

test('Back, pressed while the next stage is still coming in, goes back to the one before', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('inquora:draft:poster-explorer:exercise', JSON.stringify({ v: 1, data: { texts: {}, picks: { '@far': 'end' }, list: [], scores: {}, reflection: '', helpUsed: '' } })));
  const { title } = missions['poster-explorer'].stages[0]!;
  for (const wait of [0, 5, 10, 20, 40]) {
    await page.goto('/simulation/poster-explorer/');
    await expect(heading(page)).toHaveText(title);
    await page.evaluate(async (ms) => {
      document.querySelector<HTMLElement>('a.tab:not([aria-current])')!.click();
      await new Promise((r) => setTimeout(r, ms));
      history.back();
      await new Promise((r) => setTimeout(r, 700)); // it was right for a moment, and then went forward again by itself
    }, wait);
    await expect.soft(page, `${wait} ms`).toHaveURL(/stage=tour$/);
    await expect.soft(heading(page), `${wait} ms`).toHaveText(title);
  }
});
