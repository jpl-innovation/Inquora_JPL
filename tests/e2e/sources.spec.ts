import type { Page } from '@playwright/test';
import { book, expect, finish, finishSheet, line, LESSON, next, PRACTISED, rate, seed, SOURCES, TABLE, test, weigh } from './helpers.ts';

const TITLE = 'Dùng mạng xã hội trước khi ngủ và chất lượng giấc ngủ của học sinh THPT';
const REPLY = PRACTISED.texts.reply;
const lesson = (page: Page) => page.getByRole('region', { name: 'The Source Detective' });
const filled = (page: Page) => page.locator('main .btn:not(.btn-quiet)').filter({ hasNotText: 'Lý thuyết' }); // the book in the corner is always there

test('a new student reads, practises, looks back and saves one piece of work', async ({ page }) => {
  await page.goto('/home/');
  await expect(lesson(page)).toContainText(/(?<!\/)3 bước/);
  await lesson(page).getByRole('link', { name: 'Bắt đầu' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Nguồn nào đáng tin?' })).toBeVisible();
  await page.getByLabel('Cần tìm thông tin, bạn vào đâu đầu tiên?').fill('Gõ lên Google');
  for (const part of ['I. Ba nhóm nguồn tài liệu', 'II. Điều gì làm một nguồn đáng tin?', 'III. CRAAP Test: năm câu hỏi cho mọi nguồn', 'IV. So sánh hai nguồn', 'Tóm tắt']) await expect(page.getByRole('heading', { level: 2, name: part, exact: true })).toBeVisible();
  await expect(page.locator('main .note:not(.note-head)')).toHaveCount(16);
  await next(page);

  // one practice, and one button that stands out
  await expect(filled(page)).toHaveText(['Bắt đầu luyện tập']);
  await filled(page).click();
  await expect(page).toHaveURL(/\/simulation\/paper-detective\//);
  await expect(page.locator('.stages, main h1').first()).toBeVisible();
  expect(await page.evaluate(() => JSON.parse(localStorage.getItem('inquora:draft:paper-detective:exercise')!).data.texts.first)).toBe('Gõ lên Google');
  await seed(page, { 'draft:paper-detective:exercise': { ...PRACTISED, texts: { ...PRACTISED.texts, first: 'Gõ lên Google' } } });
  await page.goto('/simulation/paper-detective/?stage=end');
  await expect(page.getByRole('button', { name: 'Lưu vào My Research' })).toHaveCount(0); // the lesson keeps it
  await expect(filled(page)).toHaveText(['Nhìn lại bài học']);
  await filled(page).click();

  // from memory first
  await expect(page.getByRole('heading', { level: 1, name: 'Bạn nhớ được bao nhiêu?' })).toBeVisible();
  const answer = page.getByText('Tác giả, bằng chứng, đơn vị xuất bản và thiên kiến.');
  await expect(answer).toBeHidden();
  await page.getByText('Xem đáp án').nth(1).click();
  await expect(answer).toBeVisible();
  await expect(page.getByText('Gõ lên Google')).toBeVisible();
  await page.getByLabel('Lần tới tìm tài liệu, bạn sẽ kiểm tra điều gì trước?').fill('Ai viết.');
  await page.getByRole('button', { name: 'Lưu vào My Research' }).click();
  await page.getByRole('link', { name: 'Xem Research Paper Detective' }).click();
  for (const text of [REPLY, 'Gõ lên Google', 'Ai viết.']) await expect(page.getByRole('article')).toContainText(text);
  await page.goto('/home/');
  await expect(lesson(page)).toContainText('Bạn đã hoàn thành Milestone này.');
  await page.goto('/my-research/');
  await expect(page.getByText('Bạn đã có 1/5.')).toBeVisible();
  await page.goto(`${SOURCES}?step=practise`);
  await expect(page.getByText(REPLY)).toBeVisible();
});

test('"read this part again" opens the reading at that part', async ({ page }) => {
  await page.goto(`${SOURCES}?step=look-back`);
  await page.getByText('Xem đáp án').nth(2).click();
  await page.getByRole('button', { name: /^Đọc lại phần này/ }).click();
  await expect(page).toHaveURL(/step=read/);
  await expect(page.locator('#part-craap')).toBeFocused();
  await expect(page.locator('#part-craap')).toBeInViewport();
});

test('work from before the lesson had three steps is all still there', async ({ page }) => {
  const at = '2026-12-20T09:00:00.000Z';
  const old = { step: 'reflection', read: ['intro', 'video', 'concepts', 'case-study'], seconds: 900, savedId: null, completedAt: null };
  await seed(page, {
    'progress:lesson:source-detective': old,
    'draft:sources:lesson': { firstStop: '', picked: ['journal', 'website'], ratings: {}, chosen: null, why: 'Có phiếu hỏi.', doubt: '', tradeOff: '', scores: {}, reflection: '', helpUsed: '' },
    'draft:paper-detective:exercise': PRACTISED,
    'progress:exercise:paper-detective': { savedId: 'mine', finishedAt: at },
    'saved:mine': { ...PRACTISED, kind: 'paper-detective', id: 'mine', createdAt: at, updatedAt: at, madeIn: 'exercise' },
  });
  await page.goto(SOURCES);
  await expect(page.getByRole('heading', { level: 1, name: 'Bạn nhớ được bao nhiêu?' })).toBeVisible(); // where the old step has gone
  await expect(page.getByText('Đã lưu Research Paper Detective.')).toBeVisible();
  await page.goto('/home/');
  await expect(lesson(page)).toContainText('Bạn đã hoàn thành Milestone này.');
  await page.goto(TABLE); // the table that was begun in the lesson
  await expect(page.getByText('5 nguồn. Đã chọn 2/2.')).toBeVisible();
  await expect(page.locator('[id="why"]')).toHaveValue('Có phiếu hỏi.');
});

test('a sheet of two sources is saved, edited and deleted', async ({ page }) => {
  await finishSheet(page);
  await page.getByRole('link', { name: 'Xem Source Evaluation Sheet' }).click();
  const sheet = page.getByRole('article');
  for (const text of [TITLE, 'Con số 90% không ghi lấy từ đâu.', 'nguồn giả định']) await expect(sheet).toContainText(text);
  await page.getByRole('button', { name: 'Sửa', exact: true }).click();
  await rate(page, 'website', 'accuracy', 1);
  await page.getByLabel('Nguồn bạn chọn còn thiếu gì?').fill('Học sinh tự khai nên có thể nhớ sai.');
  await page.getByRole('button', { name: 'Lưu thay đổi' }).click();
  await expect(page.getByText('Đã lưu thay đổi.')).toBeVisible();
  await page.reload();
  await expect(sheet).toContainText('Học sinh tự khai nên có thể nhớ sai.');
  await expect(sheet.getByRole('listitem').filter({ hasText: 'Accuracy' }).first()).toContainText('1/4 Yếu');
  await page.goto(TABLE);
  await expect(page.getByLabel('Nguồn bạn chọn còn thiếu gì?')).toHaveValue('Học sinh tự khai nên có thể nhớ sai.');
  await page.goto('/my-research/');
  await page.getByRole('link', { name: TITLE }).click();
  await page.getByRole('button', { name: 'Xóa', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('Xóa Source Evaluation Sheet này?');
  await page.getByRole('button', { name: 'Xóa bản này' }).click();
  await expect(page.getByRole('heading', { name: 'Đã xóa.' })).toBeVisible();
  expect(await page.evaluate(() => Object.keys(localStorage).filter((k) => k.includes('saved')))).toEqual([]);
});

test('the list narrows by type and year, and only two sources can be taken', async ({ page }) => {
  await page.goto(TABLE);
  const cards = page.getByRole('group', { name: 'Chọn hai nguồn bạn muốn so sánh.' }).getByRole('checkbox');
  await expect(cards).toHaveCount(5);
  await page.getByLabel('Loại nguồn').selectOption('institutional');
  await expect(cards).toHaveCount(1);
  await page.getByLabel('Năm xuất bản').selectOption('new');
  await expect(page.getByText('Không có nguồn nào khớp.')).toBeVisible();
  await page.getByRole('button', { name: 'Xem lại tất cả' }).click();
  await expect(cards).toHaveCount(5);
  await cards.nth(0).check();
  await cards.nth(3).check();
  for (const n of [1, 2, 4]) await expect(cards.nth(n)).toBeDisabled();
  await cards.nth(0).uncheck();
  await expect(cards.nth(1)).toBeEnabled();
  await expect(page.getByRole('heading', { name: 'Soi từng nguồn' })).toBeHidden();
});

test('only the line that answers the question can be rated, and any letter can be asked first', async ({ page }) => {
  await page.goto(TABLE);
  await page.getByRole('checkbox', { name: /Sách chuyên ngành/ }).check();
  await page.getByRole('checkbox', { name: /Bài báo điện tử/ }).check();
  const book = page.getByRole('region', { name: 'Nguồn A' });
  await line(page, 'book', 'purpose').click();
  await expect(book.getByRole('status')).toHaveText('Chưa đúng dòng. Thử dòng khác nhé.');
  await expect(book.getByRole('radio')).toHaveCount(0);
  await book.getByRole('button', { name: /^Purpose/ }).click();
  await line(page, 'book', 'purpose').click();
  await expect(book.getByRole('status')).toHaveText('Đúng dòng rồi. Giờ bạn chấm.');
  await book.locator('.rate label').nth(3).click();
  await expect(book.getByRole('button', { name: 'Purpose, 4/4' })).toBeVisible();
  await expect(book.getByText('Currency: Thông tin có còn đúng')).toBeVisible();
  await page.reload();
  await expect(book.getByRole('button', { name: 'Purpose, 4/4' })).toBeVisible();
});

test('INQUORA’s reading waits for the student’s own, and changes when a line is rated again', async ({ page }) => {
  await page.goto(TABLE);
  await weigh(page);
  await page.getByLabel('Vì sao bạn chọn nguồn này?').fill('');
  const see = page.getByRole('button', { name: 'Xem đáp án' });
  await see.click();
  await page.getByRole('button', { name: 'Viết vì sao bạn chọn nguồn đó' }).first().click(); // the save box below lists it too
  await expect(page.getByLabel('Vì sao bạn chọn nguồn này?')).toBeFocused();
  await page.keyboard.type('Có phiếu hỏi.');
  await see.click();
  await page.getByRole('button', { name: /Xem lại dòng này\s*: Nguồn B, Accuracy/ }).click();
  await expect(line(page, 'website', 'accuracy')).toBeFocused();
  await page.locator('.rate label:has([name="website-accuracy"])').first().click();
  await expect(page.getByText('Bạn chấm khớp đáp án ở 10/10 chỗ')).toBeVisible();
  await page.getByRole('radio', { name: /Nguồn B/ }).check();
  await expect(page.getByText(/^Bạn chọn khác/)).toBeVisible();
});

test('two sources can be found, rated and compared with the keyboard alone', async ({ page }) => {
  await page.goto(TABLE);
  await page.getByRole('checkbox', { name: /Bài báo khoa học/ }).focus();
  await page.keyboard.press('Space');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Space');
  await line(page, 'journal', 'currency').focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await expect(page.locator('[name="journal-currency"]').first()).toBeFocused();
  await page.keyboard.press('Space');
  for (const n of [2, 3]) {
    await page.keyboard.press('ArrowRight');
    await expect(page.locator('[name="journal-currency"]').nth(n - 1)).toBeChecked();
  }
  await expect(page.getByRole('region', { name: 'Nguồn A' }).getByRole('button', { name: 'Currency, 3/4' })).toBeVisible();
});

test('the exercise works on its own, and "two other sources" starts empty', async ({ page }) => {
  await page.goto('/simulation/');
  await page.getByText(/^Xem thêm \d+ công cụ/).click();
  await page.getByRole('link', { name: /Interactive Evaluation Table/ }).click();
  await weigh(page);
  await page.getByRole('button', { name: 'Lưu vào My Research' }).click();
  await expect(page.getByText('Đã lưu Source Evaluation Sheet.')).toBeVisible();
  await page.getByRole('button', { name: 'So sánh hai nguồn khác' }).click();
  await expect(page.getByText('5 nguồn. Đã chọn 0/2.')).toBeVisible();
  await page.goto('/simulation/');
  await page.getByText(/^Xem thêm \d+ công cụ/).click();
  await expect(page.getByRole('region', { name: 'Interactive Evaluation Table' })).toContainText('Bạn đã làm xong bài này.');
  await expect(page.getByRole('region', { name: 'Topic Narrowing Tree' })).not.toContainText('Bạn đã làm xong bài này.');
  await page.goto('/home/');
  await expect(page.getByRole('region', { name: 'The Source Detective' })).toContainText(/(?<!\/)3 bước/);
});

test('both lessons keep their own work, side by side in My Research', async ({ page }) => {
  await finish(page);
  const before = await page.evaluate(() => Object.entries(localStorage).filter(([k]) => !k.includes('source')).sort());
  await finishSheet(page);
  const after = await page.evaluate(() => Object.fromEntries(Object.entries(localStorage)));
  for (const [key, value] of before) expect(after[key], key).toBe(value);
  await page.goto('/my-research/');
  await expect(book(page, 'Inquiry Profile')).toHaveCount(1);
  await expect(book(page, 'Source Evaluation Sheet')).toHaveCount(1);
  await page.goto(`${LESSON}?step=save`);
  await expect(page.getByText('Đã lưu Inquiry Profile.')).toBeVisible();
});

test('the AI guide copies both sources, the ratings and the reasons', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto(TABLE);
  await weigh(page);
  await page.getByRole('button', { name: 'Sao chép câu lệnh' }).click();
  await expect(page.getByText('Đã sao chép. Giờ bạn dán vào công cụ AI mình chọn.')).toBeVisible();
  const text = await page.evaluate(() => navigator.clipboard.readText());
  for (const part of [TITLE, 'Mình chấm: 2/4', 'Con số 90% không ghi lấy từ đâu.', 'Lý do lựa chọn', 'nguồn giả định']) expect(text).toContain(part);
});
