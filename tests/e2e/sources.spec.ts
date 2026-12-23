import { expect, finish, finishSheet, line, LESSON, next, rate, SOURCES, test, weigh } from './helpers.ts';

const TITLE = 'Dùng mạng xã hội trước khi ngủ và chất lượng giấc ngủ của học sinh THPT';

test('a new student goes from Home to a saved sheet, then edits and deletes it', async ({ page }) => {
  await page.goto('/home/');
  await page.getByRole('region', { name: 'The Source Detective' }).getByRole('link', { name: 'Bắt đầu' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Nguồn nào đáng tin?' })).toBeVisible();
  await page.getByLabel('Cần tìm thông tin, bạn vào đâu đầu tiên?').fill('Gõ lên Google');
  await next(page);
  await next(page);
  await expect(page.getByRole('heading', { name: 'Institutional Sources' })).toBeVisible();
  await next(page);
  for (const part of ['Author', 'Evidence', 'Publication', 'Bias']) await page.getByRole('checkbox', { name: part }).check();
  await expect(page.getByText(/Luôn tìm bằng chứng/)).toBeVisible();
  await next(page);

  await weigh(page);
  await page.getByRole('button', { name: 'Xem INQUORA đọc thế nào' }).click();
  await expect(page.getByText('Bạn và INQUORA đọc giống nhau ở 9/10 chỗ')).toBeVisible();
  await expect(page.getByText('Với câu hỏi này, INQUORA chọn Nguồn A làm bằng chứng chính.')).toBeVisible();
  await next(page);
  await expect(page.getByText('Bài hỏi 412 học sinh và in cả phiếu hỏi.', { exact: true })).toBeVisible();
  for (const group of ['Source Inspection', 'Use of Evidence', 'Justified Choice']) await page.getByRole('group', { name: group }).getByRole('radio').nth(2).check();
  await next(page);
  await expect(page.getByText('Gõ lên Google')).toBeVisible();
  await page.getByLabel('Lần tới tìm tài liệu, bạn sẽ kiểm tra điều gì trước?').fill('Ai viết.');
  await next(page);
  await page.getByRole('button', { name: 'Lưu vào My Research' }).click();

  // open
  await page.getByRole('link', { name: 'Xem Source Evaluation Sheet' }).click();
  const sheet = page.getByRole('article');
  for (const text of [TITLE, 'Con số 90% không ghi lấy từ đâu.', 'Justified Choice: 3/4', 'nguồn giả định', 'Gõ lên Google']) await expect(sheet).toContainText(text);

  // edit the same record
  await page.getByRole('button', { name: 'Sửa', exact: true }).click();
  await rate(page, 'website', 'accuracy', 1);
  await page.getByLabel('Nguồn bạn chọn còn thiếu gì?').fill('Học sinh tự khai nên có thể nhớ sai.');
  await page.getByRole('button', { name: 'Lưu thay đổi' }).click();
  await expect(page.getByText('Đã lưu thay đổi.')).toBeVisible();
  await page.reload();
  await expect(sheet).toContainText('Học sinh tự khai nên có thể nhớ sai.');
  await expect(sheet.getByRole('listitem').filter({ hasText: 'Accuracy' })).toContainText('1/4 Yếu');
  await page.goto(`${SOURCES}?step=simulation`);
  await expect(page.getByLabel('Nguồn bạn chọn còn thiếu gì?')).toHaveValue('Học sinh tự khai nên có thể nhớ sai.');
  await page.goto('/home/');
  await expect(page.getByRole('region', { name: 'The Source Detective' })).toContainText('Bạn đã hoàn thành milestone này.');

  // delete
  await page.goto('/my-research/');
  await page.getByRole('link', { name: TITLE }).click();
  await page.getByRole('button', { name: 'Xóa', exact: true }).click();
  await expect(page.getByRole('dialog')).toContainText('Xóa Source Evaluation Sheet này?');
  await page.getByRole('button', { name: 'Xóa bản này' }).click();
  await expect(page.getByRole('heading', { name: 'Đã xóa.' })).toBeVisible();
  expect(await page.evaluate(() => Object.keys(localStorage).filter((k) => k.includes('saved')))).toEqual([]);
});

test('the list narrows by type and year, and only two sources can be taken', async ({ page }) => {
  await page.goto(`${SOURCES}?step=simulation`);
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
  await page.goto(`${SOURCES}?step=simulation`);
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
  await page.goto(`${SOURCES}?step=simulation`);
  await weigh(page);
  await page.getByLabel('Vì sao bạn chọn nguồn này?').fill('');
  const see = page.getByRole('button', { name: 'Xem INQUORA đọc thế nào' });
  await see.click();
  await page.getByRole('button', { name: 'Viết vì sao bạn chọn nguồn đó' }).click();
  await expect(page.getByLabel('Vì sao bạn chọn nguồn này?')).toBeFocused();
  await page.keyboard.type('Có phiếu hỏi.');
  await see.click();
  await page.getByRole('button', { name: /Soi lại dòng này\s*: Nguồn B, Accuracy/ }).click();
  await expect(line(page, 'website', 'accuracy')).toBeFocused();
  await page.locator('.rate label:has([name="website-accuracy"])').first().click();
  await expect(page.getByText('Bạn và INQUORA đọc giống nhau ở 10/10 chỗ')).toBeVisible();
  await page.getByRole('radio', { name: /Nguồn B/ }).check();
  await expect(page.getByText(/^Bạn chọn khác/)).toBeVisible();
});

test('two sources can be found, rated and compared with the keyboard alone', async ({ page }) => {
  await page.goto(`${SOURCES}?step=simulation`);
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
  await page.getByRole('link', { name: /Interactive Evaluation Table/ }).click();
  await weigh(page);
  await page.getByRole('button', { name: 'Lưu vào My Research' }).click();
  await expect(page.getByText('Đã lưu Source Evaluation Sheet.')).toBeVisible();
  await page.getByRole('button', { name: 'So sánh hai nguồn khác' }).click();
  await expect(page.getByText('5 nguồn. Đã chọn 0/2.')).toBeVisible();
  await page.goto('/simulation/');
  await expect(page.getByRole('region', { name: 'Interactive Evaluation Table' })).toContainText('Bạn đã làm xong bài này.');
  await expect(page.getByRole('region', { name: 'Topic Narrowing Tree' })).not.toContainText('Bạn đã làm xong bài này.');
  await page.goto('/home/');
  await expect(page.getByRole('region', { name: 'The Source Detective' })).toContainText('Đã xong 0/8 bước');
});

test('both lessons keep their own work, side by side in My Research', async ({ page }) => {
  await finish(page);
  const before = await page.evaluate(() => Object.entries(localStorage).filter(([k]) => !k.includes('source')).sort());
  await finishSheet(page);
  const after = await page.evaluate(() => Object.fromEntries(Object.entries(localStorage)));
  for (const [key, value] of before) expect(after[key], key).toBe(value);
  await page.goto('/my-research/');
  await expect(page.getByRole('listitem').filter({ hasText: 'Inquiry Profile' })).toHaveCount(1);
  await expect(page.getByRole('listitem').filter({ hasText: 'Source Evaluation Sheet' })).toHaveCount(1);
  await page.goto(`${LESSON}?step=save`);
  await expect(page.getByText('Đã lưu Inquiry Profile.')).toBeVisible();
});

test('the AI guide copies both sources, the ratings and the reasons', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto(`${SOURCES}?step=simulation`);
  await weigh(page);
  await next(page);
  await page.getByRole('button', { name: 'Chép đoạn này' }).click();
  await expect(page.getByText('Đã chép. Giờ bạn dán vào công cụ AI mình chọn.')).toBeVisible();
  const text = await page.evaluate(() => navigator.clipboard.readText());
  for (const part of [TITLE, 'Mình chấm: 2/4', 'Con số 90% không ghi lấy từ đâu.', 'Justified Choice', 'nguồn giả định']) expect(text).toContain(part);
});
