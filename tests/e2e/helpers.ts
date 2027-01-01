import { expect, test as base, type Page } from '@playwright/test';
import type { LessonWork } from '../../src/lib/types.ts';
import { finished, record } from '../samples.ts';

/** The published site lives in a folder, so '/home/' has to become '/<folder>/home/'. */
export function inFolder(page: Page, site: string) {
  const folder = new URL(site).pathname.replace(/\/$/, '');
  const goto = page.goto.bind(page);
  page.goto = (url, options) => goto(folder && !url.startsWith(`${folder}/`) ? folder + url : url, options);
  return page;
}

/** Chrome gave up the slide of one page change, about once in a thousand; the page is there all the same. React keeps quiet about nine other wordings of this, not yet about this one. motion.spec.ts sees that the slides do run. */
const NO_SLIDE = 'Transition was aborted because of invalid state. Prepaint layout check failed';

/** Every test also fails on a page error, a console error or a missing file. The notebook cover is away unless a test asks for it (start.spec.ts). */
export const test = base.extend<{ clean: void; cover: boolean }>({
  cover: [false, { option: true }],
  context: async ({ context, cover }, run) => {
    if (!cover) await context.addInitScript(() => sessionStorage.setItem('inquora-opened', '1'));
    await run(context);
  },
  page: ({ page, baseURL }, run) => run(inFolder(page, baseURL!)),
  clean: [
    async ({ page }, use) => {
      const problems: string[] = [];
      page.on('pageerror', (e) => e.message !== NO_SLIDE && problems.push(e.message));
      page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
      page.on('response', (r) => r.status() >= 400 && !/\/no-such-page|\.googleapis\.com\//.test(r.url()) && /* the tests play Google themselves */ problems.push(`${r.status()} ${r.url()}`));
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
  await pick(page, 2, 'time on social media before bedtime');
  await pick(page, 3, 'sleep quality');
  await page.locator('.choice, label').filter({ hasText: /^English$/ }).first().click(); // these tests write in English
}
export async function focus(page: Page) {
  await page.getByLabel('Đối tượng nghiên cứu').fill('high school students');
  await page.getByLabel('Bối cảnh nghiên cứu').fill('at my school');
  await page.getByRole('button', { name: /^Dùng:/ }).click();
}
export async function score(page: Page, level = 3) {
  for (const group of ['Độ cụ thể của chủ đề', 'Khả năng nghiên cứu', 'Độ rõ ràng của câu hỏi']) {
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

export const SOURCES = '/milestones/source-detective/';
export const CRITERIA = ['currency', 'relevance', 'authority', 'accuracy', 'purpose'] as const;
export const line = (page: Page, source: string, criterion: string) => page.locator(`#line-${source}-${criterion}`);
/** Finds the line that answers the question on the bar, then rates it. */
export async function rate(page: Page, source: string, criterion: string, value: number) {
  await line(page, source, criterion).click();
  await page.locator(`.rate label:has([name="${source}-${criterion}"])`).nth(value - 1).click();
}
/** Two sources taken, ten ratings, a choice and the three reasons. */
export async function weigh(page: Page) {
  await page.getByRole('checkbox', { name: /Bài báo khoa học/ }).check();
  await page.getByRole('checkbox', { name: /Trang web cá nhân/ }).check();
  for (const [i, c] of CRITERIA.entries()) await rate(page, 'journal', c, [4, 4, 4, 3, 4][i]!);
  for (const [i, c] of CRITERIA.entries()) await rate(page, 'website', c, [3, 3, 1, 2, 1][i]!); // accuracy is read differently
  await page.getByRole('radio', { name: /Nguồn A/ }).check();
  await page.getByLabel('Vì sao bạn chọn nguồn này?').fill('Bài hỏi 412 học sinh và in cả phiếu hỏi.');
  await page.getByLabel('Vì sao bạn không chọn nguồn kia?').fill('Con số 90% không ghi lấy từ đâu.');
  await page.getByLabel('Nguồn bạn chọn còn thiếu gì?').fill('Chỉ hỏi ở một thành phố.');
}
export const TABLE = '/simulation/evaluation-table/';
/** The table of two sources, from empty to "saved". */
export async function finishSheet(page: Page) {
  await page.goto(TABLE);
  await weigh(page);
  await page.getByRole('button', { name: 'Lưu vào My Research' }).click();
  await expect(page.getByText('Đã lưu Source Evaluation Sheet.')).toBeVisible();
}

/** How far the page scrolls sideways, once it has had a moment to settle. */
export const sideways = (page: Page) =>
  page.evaluate(async () => {
    const extra = () => document.documentElement.scrollWidth - document.documentElement.clientWidth;
    for (let i = 0; i < 6 && extra() > 0; i++) await new Promise((r) => setTimeout(r, 50));
    return extra();
  });

/** A saved piece of work on the My Research page. */
export const book = (page: Page, kind: string) => page.locator('.desk-books > li').filter({ hasText: kind });
/** Presses an answer drawn as a button: the radio itself is only there for keyboards and screen readers. */
export const choose = (page: Page, name: string, answer: string) =>
  page.locator(`label:has(input[name="${name}"])`).filter({ has: page.getByText(answer, { exact: true }) }).click();
/** Puts data in the browser as if it had been left there earlier. */
export async function seed(page: Page, data: Record<string, unknown>) {
  await page.goto('/home/');
  await page.evaluate((all) => {
    for (const [key, value] of Object.entries(all)) localStorage.setItem(`inquora:${key}`, JSON.stringify({ v: 1, data: value }));
  }, data);
}
/** Research Paper Detective with nothing left to do. The mission itself is played in missions.spec.ts. */
export const PRACTISED = {
  texts: { reply: 'Nghiên cứu này chỉ cho thấy hai điều đi cùng nhau.' }, list: [], scores: {}, reflection: '', helpUsed: '',
  picks: { '@stage': 'end', about: 'sleep', 'chk:about': 'sleep', '1st:about': 'income', missing: 'chosen', 'chk:missing': 'chosen', '1st:missing': 'chosen', supported: 'no', 'chk:supported': 'no', '1st:supported': 'no', verdict: 'proves', 'chk:verdict': 'proves', '1st:verdict': 'proves', 'chk:reply': 'x' },
};
export const KINDS = Object.keys(finished) as LessonWork[];
/** Every new kind of work: finished in its lesson, in its exercise, and saved. */
export const everything: Record<string, unknown> = {
  ...Object.fromEntries(KINDS.flatMap((kind) => [[`draft:${kind}:lesson`, finished[kind]], [`draft:${kind}:exercise`, finished[kind]], [`saved:${kind}`, record(kind, kind)]])),
  'progress:exercise:research-project': { savedId: 'research-project', finishedAt: '2026-12-20T09:00:00.000Z' },
  'feedback:evidence-argument': [{ from: 'Minh', at: '2026-12-21T09:00:00.000Z', scores: { claim: 3 }, good: 'Bạn nói rõ con số nằm ở nhóm nào.', ask: 'Khảo sát hỏi bao nhiêu người?' }],
  'versions:evidence-argument': [{ at: '2026-12-19T09:00:00.000Z', text: 'Claim\nNgủ nhiều thì điểm cao.' }],
};
export { finished, record };

/** Vietnamese words on the page, in what is seen and in what is read out. Names begin with a capital, so they do not count. */
export const vietnamese = (page: Page) =>
  page.evaluate(() => {
    const word = /(?<!\p{L})(?=\p{Ll})\p{L}*[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]\p{L}*/u;
    const found = new Set<string>();
    const look = (text: string | null | undefined, el: Element) => {
      if (text && word.test(text.normalize('NFC').replace('“và”', '')) && el.closest('[lang]')?.getAttribute('lang') !== 'vi') found.add(text.trim().slice(0, 80));
    };
    look(document.title, document.documentElement);
    for (const el of document.body.querySelectorAll('*')) {
      if (el.matches('script, style, noscript')) continue;
      for (const node of el.childNodes) if (node.nodeType === 3) look(node.textContent, el);
      for (const name of ['aria-label', 'title', 'placeholder', 'alt', 'aria-description']) look(el.getAttribute(name), el);
    }
    return [...found];
  });
