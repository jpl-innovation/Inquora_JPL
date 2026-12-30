import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { everything, expect, LESSON, seed, sideways, SOURCES, test } from './helpers.ts';

const WORKSPACE = '/simulation/evidence-workspace/';
const EVIDENCE = '/milestones/evidence-challenge/';
const clean = async (page: Page) => expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join()}`)).toEqual([]);
const bookButton = (page: Page) => page.getByRole('button', { name: 'Lý thuyết', exact: true });
const theory = (page: Page) => page.getByRole('dialog', { name: 'Lý thuyết' });

test('tips open under a box, are read out with it, and stay until closed by hand', async ({ page }) => {
  await page.goto(WORKSPACE);
  const box = page.getByLabel('Evidence', { exact: true });
  const tips = page.locator('#evidence-tips');
  await expect(tips).toBeHidden();
  await expect(box).toHaveAccessibleDescription(/Hai con số nào trong bảng/); // also before they can be seen
  await box.scrollIntoViewIfNeeded();
  const before = await box.boundingBox();
  await box.focus();
  await expect(tips).toBeVisible();
  expect((await box.boundingBox())!.height).toBe(before!.height);
  await box.pressSequentially('a');
  await page.keyboard.press('Enter');
  await box.pressSequentially('b');
  await expect(box).toHaveValue('a\nb');
  await page.getByLabel('Reasoning', { exact: true }).focus();
  await expect(tips).toBeVisible();
  const own = page.locator('.tips').filter({ has: tips });
  await own.getByRole('button', { name: 'Ẩn gợi ý' }).click();
  await expect(tips).toBeHidden();
  await box.focus();
  await expect(tips).toBeHidden();
  await own.getByRole('button', { name: 'Xem gợi ý' }).click();
  await expect(tips).toBeVisible();
});

test('every main answer box has tips', async ({ page }) => {
  await seed(page, everything);
  const path = (slug: string, step: string) => `/milestones/${slug}/?step=${step}`;
  const pages = [
    `${LESSON}?step=intro`, `${LESSON}?step=simulation`, `${SOURCES}?step=read`, `${SOURCES}?step=look-back`, `${EVIDENCE}?step=intro`, `${EVIDENCE}?step=simulation`, path('citation-clinic', 'intro'),
    path('citation-clinic', 'simulation'), path('knowledge-brief', 'intro'), path('knowledge-brief', 'simulation'), path('research-report', 'ask'), path('research-report', 'method'), path('research-poster', 'findings'), path('research-poster', 'present'),
  ];
  // Boxes for facts, not for thinking: their hint says what goes in.
  const facts = /^(ref:authors|say:own|helpUsed)$/;
  for (const url of pages) {
    await page.goto(url);
    await expect(page.locator('main textarea').first()).toBeVisible();
    const without = await page.locator('main textarea').evaluateAll((all) => all.filter((el) => !document.getElementById(`${el.id}-tips`)?.children.length).map((el) => el.id));
    expect.soft(without.filter((id) => !facts.test(id)), url).toEqual([]);
    const many = await page.locator('.tips ul').evaluateAll((all) => all.filter((el) => el.children.length > 3).map((el) => el.id));
    expect.soft(many, url).toEqual([]);
  }
});

test('a suggested answer waits for the student’s own, and never changes it', async ({ page }) => {
  await page.goto(WORKSPACE);
  const show = page.getByRole('button', { name: 'So với câu trả lời gợi ý' });
  await expect(show).toHaveCount(0);
  for (const name of ['Claim', 'Evidence', 'Reasoning']) await page.getByLabel(name, { exact: true }).fill(`Của mình: ${name} 6,4.`);
  await show.click();
  const answer = page.getByRole('region', { name: 'Một câu trả lời gợi ý' });
  await expect(answer).toContainText('không phải đáp án duy nhất');
  await expect(answer).toContainText('Vì sao câu trả lời này tốt');
  for (const name of ['Claim', 'Evidence', 'Reasoning']) await expect(page.getByLabel(name, { exact: true })).toHaveValue(`Của mình: ${name} 6,4.`);
  await clean(page);
  expect(await sideways(page)).toBe(0);
});

test('the book opens in every practice by keyboard, keeps the work, and gives the focus back', async ({ page }) => {
  test.setTimeout(90_000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const url of ['/simulation/topic-tree/', '/simulation/evaluation-table/', WORKSPACE, '/simulation/citation-builder/', '/simulation/brief-editor/', `${LESSON}?step=simulation`, '/milestones/research-report/?step=method', '/milestones/research-poster/?step=design']) {
    await page.goto(url);
    await bookButton(page).focus();
    await page.keyboard.press('Enter');
    await expect(theory(page)).toBeVisible();
    await expect(theory(page).getByRole('heading', { name: 'Từ khó' })).toBeAttached();
    expect.soft(await sideways(page), url).toBe(0);
    await clean(page);
    await page.keyboard.press('Escape');
    await expect(theory(page)).toBeHidden();
    await expect(bookButton(page)).toBeFocused();
  }
  await page.goto(`${LESSON}?step=concepts`);
  await expect(bookButton(page)).toHaveCount(0);
});

test('beside the open book the practice still works; on a phone the book covers it', async ({ page }, info) => {
  await page.goto(WORKSPACE);
  await page.getByLabel('Claim', { exact: true }).fill('Đang viết dở');
  await bookButton(page).click();
  await expect(theory(page)).toBeVisible();
  if (info.project.name === 'phone') {
    expect((await theory(page).boundingBox())!.width).toBeCloseTo(360, 1);
    expect((await theory(page).boundingBox())!.height).toBeCloseTo(740, 1);
  } else {
    await page.getByLabel('Claim', { exact: true }).fill('Vẫn viết được');
    await expect(theory(page)).toBeVisible();
  }
  await theory(page).getByRole('button', { name: 'Đóng' }).click();
  await expect(theory(page)).toBeHidden();
  await expect(page.getByLabel('Claim', { exact: true })).toHaveValue(info.project.name === 'phone' ? 'Đang viết dở' : 'Vẫn viết được');
});

test('the book button never lies on the last thing that can be pressed', async ({ page }) => {
  for (const url of [WORKSPACE, `${LESSON}?step=simulation`, '/milestones/research-report/?step=write']) {
    await page.goto(url);
    await expect(bookButton(page)).toBeVisible();
    await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }));
    const covered = await page.evaluate(() => {
      const book = document.querySelector('.book-button')!.getBoundingClientRect();
      return [...document.querySelectorAll('main :is(a, button, input, textarea)')]
        .filter((el) => !el.closest('dialog') && !el.classList.contains('book-button'))
        .filter((el) => { const b = el.getBoundingClientRect(); return b.width > 0 && b.right > book.left && b.left < book.right && b.bottom > book.top && b.top < book.bottom; })
        .map((el) => el.textContent);
    });
    expect.soft(covered, url).toEqual([]);
  }
});

test('sentences are coloured by pointer and by keyboard, kept, and listed in the book', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`${EVIDENCE}?step=concepts`);
  await expect(page.locator('.sentence')).toHaveCount(0); // no extra stops while it is off
  await page.getByRole('button', { name: 'Tô sáng' }).click();
  const sentence = (text: string) => page.getByRole('button', { name: text, exact: true });
  await sentence('Claim cần cụ thể và liên quan đến câu hỏi nghiên cứu.').click();
  await sentence('Nhận định (claim) nêu ý chính hoặc kết luận mà bạn muốn người đọc xem xét.').focus();
  await page.keyboard.press('Space');
  await expect(sentence('Nhận định (claim) nêu ý chính hoặc kết luận mà bạn muốn người đọc xem xét.')).toHaveAttribute('aria-pressed', 'true');
  await clean(page);
  await sentence('Claim cần cụ thể và liên quan đến câu hỏi nghiên cứu.').click();
  await page.reload();
  await expect(page.locator('mark.lit')).toHaveText(['Nhận định (claim) nêu ý chính hoặc kết luận mà bạn muốn người đọc xem xét.']);

  // One from a text that has been rewritten since.
  await page.evaluate(() => {
    const key = 'inquora:highlights:evidence-challenge';
    const box = JSON.parse(localStorage.getItem(key)!);
    box.data.push({ block: 'Claim:text', lang: 'vi', quote: 'Câu cũ đã bị viết lại.', nth: 0 });
    localStorage.setItem(key, JSON.stringify(box));
  });
  await page.goto(WORKSPACE); // the same list in the practice of the same lesson
  await bookButton(page).click();
  const list = theory(page).getByRole('region', { name: 'Câu bạn đã tô' });
  await expect(list.getByRole('listitem')).toHaveCount(2);
  await expect(list.getByRole('listitem').filter({ hasText: 'Câu cũ' })).toContainText('Bài học đã đổi câu này');
  await clean(page);
  await list.getByRole('button', { name: /Bỏ câu này.*Nhận định \(claim\) nêu ý chính/ }).click();
  await expect(list.getByRole('listitem')).toHaveCount(1);
  await expect(theory(page).locator('mark.lit')).toHaveCount(0);
});

test('a sentence of the sample report can be coloured without opening its part', async ({ page }) => {
  await page.goto('/milestones/research-report/?step=read-report');
  await page.getByRole('button', { name: 'Tô sáng' }).click();
  const sentence = page.locator('.piece .sentence').first();
  await sentence.click();
  await expect(sentence).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.piece[data-open]')).toHaveCount(0);
});

test('a highlight that could not be kept says so', async ({ page }) => {
  await page.goto(`${EVIDENCE}?step=concepts`);
  await page.getByRole('button', { name: 'Tô sáng' }).click();
  await page.evaluate(() => { Storage.prototype.setItem = () => { throw new DOMException('no', 'QuotaExceededError'); }; });
  await page.locator('.sentence').first().click();
  await expect(page.getByText('Bộ nhớ của trình duyệt đã đầy, nên câu này chưa được tô.')).toBeVisible();
  await expect(page.locator('.lit')).toHaveCount(0);
});

test('all saved work comes in one document', async ({ page }) => {
  await page.goto('/my-research/print/');
  await expect(page.getByText('Bạn chưa lưu bài nào.', { exact: false })).toBeVisible();
  await seed(page, everything);
  await page.goto('/my-research/');
  await page.getByRole('link', { name: 'Xem và lưu PDF' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Nghiên cứu của mình' })).toBeVisible();
  await expect(page.locator('.print-piece')).toHaveCount(4);
  await expect(page.locator('ol a')).toHaveCount(4);
  await page.evaluate(() => { window.print = () => { document.title = 'printing'; }; });
  await page.getByRole('button', { name: 'Lưu thành PDF hoặc in' }).click();
  await expect(page).toHaveTitle('printing');
  await clean(page);
  expect(await sideways(page)).toBe(0);
  await page.emulateMedia({ media: 'print' });
  await expect(page.getByRole('button', { name: 'Lưu thành PDF hoặc in' })).toBeHidden();
  await expect(page.locator('body > header')).toBeHidden();
  expect(await page.locator('.print-piece').first().evaluate((el) => getComputedStyle(el).breakBefore)).toBe('page');
});

test('what goes to an AI is shown first, and what is copied is what the student left', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await seed(page, everything);
  await page.goto(`${EVIDENCE}?step=self-assessment`);
  const box = page.getByLabel('Nội dung câu lệnh (Prompt)');
  await expect(box).toHaveValue(/Mỗi lần chỉ hỏi mình một câu/);
  await expect(page.getByText('ChatGPT: từ 13 tuổi.', { exact: false })).toBeVisible();
  const copy = page.getByRole('button', { name: 'Sao chép câu lệnh' });
  expect(await box.evaluate((el, b) => el.compareDocumentPosition(b!) & Node.DOCUMENT_POSITION_FOLLOWING, await copy.elementHandle())).toBeTruthy();
  await box.fill('Chỉ phần này thôi.');
  await copy.click();
  await expect(page.getByText('Đã sao chép.')).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('Chỉ phần này thôi.');
});

test('the line on the class chart runs through the dots', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`${LESSON}?step=concepts`);
  await expect(page.getByRole('checkbox').first()).toBeVisible(); // or there is nothing to tick yet
  for (const box of await page.getByRole('checkbox').all()) await box.check();
  await expect(page.locator('.room.chart')).toBeVisible();
  const [line, room] = await Promise.all([page.locator('.trend').boundingBox(), page.locator('.room').boundingBox()]);
  expect(line!.y + line!.height).toBeLessThan(room!.y + room!.height);
});
