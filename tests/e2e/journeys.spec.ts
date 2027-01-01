import { book, expect, finish, focus, LESSON, next, pick, question, score, briefPath, test, type } from './helpers.ts';

const WORKED = 'How is time spent on social media before bedtime related to sleep quality among high school students at my school?';

test('landing: one choice makes the question more focused, and nothing is stored', async ({ page }) => {
  await page.goto('/');
  await expect(question(page)).toHaveText('Mạng xã hội có hại cho chúng mình không?');
  await pick(page, 1, 'sleep');
  await pick(page, 2, 'time on social media before bedtime');
  await expect(question(page)).toHaveText(/sử dụng mạng xã hội trước khi ngủ.*chất lượng giấc ngủ/i);
  await expect(page.getByText('Cả 40 bạn đã sẵn sàng.')).toBeVisible();
  await page.getByRole('button', { name: 'Hỏi lớp khác' }).click();
  await expect(page.getByText('không thấy quy luật rõ ràng').first()).toBeVisible();
  await pick(page, 0, 'Food waste');
  await expect(question(page)).not.toHaveText(/mạng xã hội/i);
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual(['inquora:keep']);
});

test('a new student goes from the landing page to a saved profile, then edits and deletes it', async ({ page }) => {
  await page.goto('/home/');
  await expect(page.getByRole('region', { name: 'The Question Builder' })).toContainText(/(?<!\/)6 bước/);
  await page.goto('/');
  await page.getByRole('link', { name: 'Xem các bài học' }).click();
  await page.getByRole('link', { name: 'Bắt đầu The Question Builder' }).click();

  await expect(page.getByRole('heading', { level: 1, name: 'Từ điều bạn tò mò đến một câu hỏi' })).toBeVisible();
  await page.getByLabel('Bạn đang tò mò về điều gì?').fill('Mạng xã hội có hại không?');
  await next(page);
  await expect(page.getByRole('heading', { level: 2, name: 'Chủ đề, vấn đề và câu hỏi' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Vấn đề nghiên cứu (Research Problem)', exact: true })).toBeVisible();
  await expect(question(page)).toHaveAttribute('data-level', '0');
  for (const part of ['Khía cạnh nghiên cứu', 'Đối tượng nghiên cứu', 'Bối cảnh nghiên cứu']) await page.getByRole('checkbox', { name: part }).check();
  await expect(question(page)).toHaveAttribute('data-level', '3');
  await next(page);

  await briefPath(page);
  await focus(page);
  await expect(question(page)).toHaveText(WORKED);
  await page.getByRole('button', { name: 'Bắt đầu từ câu gợi ý' }).click();
  await expect(page.getByLabel('Câu hỏi nghiên cứu của bạn')).toHaveValue(WORKED);
  for (const check of ['Cụ thể', 'Rõ ràng', 'Có thể nghiên cứu']) await page.getByRole('checkbox', { name: new RegExp(`^${check}`) }).check();
  await next(page);
  await score(page);
  await next(page);
  await expect(page.getByText('Mạng xã hội có hại không?')).toBeVisible();
  await page.getByLabel('Điều gì đã thay đổi?').fill('Mình hỏi về một thói quen cụ thể.');
  await next(page);
  await page.getByRole('button', { name: 'Lưu vào My Research' }).click();
  await expect(page.getByText('Đã lưu Inquiry Profile.')).toBeVisible();

  // open
  await page.getByRole('link', { name: 'Xem Inquiry Profile' }).click();
  await expect(page.getByRole('article')).toContainText(WORKED);
  await expect(page.getByRole('article')).toContainText('Mạng xã hội có hại không?');
  await expect(page.getByRole('article')).toContainText('Độ cụ thể của chủ đề: 3/4');

  // edit the same record
  await page.getByRole('button', { name: 'Sửa', exact: true }).click();
  await page.getByLabel('Câu hỏi nghiên cứu của bạn').fill('How is phone use after 10 pm related to sleep quality among Grade 10 students?');
  await page.getByRole('button', { name: 'Lưu thay đổi' }).click();
  await expect(page.getByRole('article')).toContainText('after 10 pm');
  await page.reload();
  await expect(page.getByRole('article')).toContainText('after 10 pm');
  await page.locator('header').getByRole('link', { name: 'My Research', exact: true }).click();
  await expect(book(page, 'Inquiry Profile')).toHaveCount(1);

  // delete
  await page.getByRole('link', { name: /after 10 pm/ }).click();
  await page.getByRole('button', { name: 'Xóa', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toContainText('after 10 pm');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(page.getByRole('button', { name: 'Xóa', exact: true })).toBeFocused();
  await page.getByRole('button', { name: 'Xóa', exact: true }).click();
  await dialog.getByRole('button', { name: 'Xóa bản này' }).click();
  await page.getByRole('link', { name: 'Về My Research' }).click();
  await expect(page.getByRole('link', { name: 'Làm Inquiry Profile' })).toBeVisible();
  expect(await page.evaluate(() => Object.keys(localStorage).filter((k) => k.includes('saved')))).toEqual([]);
});

test('a student can type a topic of their own, leave halfway and carry on', async ({ page }) => {
  await page.goto(`${LESSON}?step=simulation`);
  await page.getByRole('radio', { name: 'English' }).check();
  await type(page, 0, 'online games');
  await type(page, 1, 'games and schoolwork');
  await page.reload();
  await expect(page.locator('[data-level="1"]')).toContainText('games and schoolwork');
  await type(page, 2, 'hours of gaming each evening');
  await type(page, 3, 'maths scores');
  await page.getByLabel('Đối tượng nghiên cứu').fill('Grade 11 students');
  await page.getByLabel('Bối cảnh nghiên cứu').fill('in Term 1');
  await expect(question(page)).toHaveText(/hours of gaming each evening related to maths scores among Grade.11 students in Term.1/);

  await page.goto('/home/');
  await expect(page.getByText('Bước tiếp theo: Luyện tập')).toBeVisible();
  await page.getByRole('link', { name: 'Tiếp tục The Question Builder' }).click();
  await expect(question(page)).toHaveText(/hours of gaming/);
});

test('going back to an earlier branch keeps what fits and the written question', async ({ page }) => {
  await page.goto(`${LESSON}?step=simulation`);
  await briefPath(page);
  await focus(page);
  const own = page.getByLabel('Câu hỏi nghiên cứu của bạn');
  await own.fill('My own question?');

  await pick(page, 2, 'notifications at night');
  await expect(page.locator('[data-level="3"] [aria-pressed="true"]')).toContainText('sleep quality');
  await expect(own).toHaveValue('My own question?');
  await expect(page.getByText('Bạn đã đổi nhánh')).toBeVisible();
  await page.reload();
  await expect(page.getByText('Bạn đã đổi nhánh')).toBeVisible();

  await pick(page, 1, 'friendships');
  await expect(page.locator('[data-level="3"]')).toHaveCount(0);
  await expect(own).toHaveValue('My own question?');
  await page.getByRole('button', { name: 'Vẫn khớp' }).click();
  await expect(page.getByText('Bạn đã đổi nhánh')).toBeHidden();
  await expect(own).toBeFocused();
});

test('the browser back button and step links move through the lesson', async ({ page }) => {
  // At the pace of a quick hand: a press that is down in the very moment a slide begins is lost.
  const back = async () => {
    await page.waitForTimeout(700);
    await page.goBack();
    await page.waitForTimeout(250);
  };
  await page.goto(LESSON);
  await next(page);
  await expect(page).toHaveURL(/step=concepts/);
  await back();
  await expect(page.locator('[aria-current="step"]')).toHaveText(/Giới thiệu/);
  await next(page);
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
  await expect(page).toHaveURL(/step=concepts/);
  await next(page);
  await back();
  await expect(page).toHaveURL(/step=concepts/);
  await expect(page.locator('[aria-current="step"]')).toHaveText(/Khái niệm|Concepts/);
  await page.locator('nav a[href="?step=save"]').click();
  await page.getByRole('button', { name: 'Lưu vào My Research' }).click();
  await expect(page.getByText('Đã lưu')).toBeHidden();
  await page.locator('main li button').last().click(); // the last missing part is the reflection
  await expect(page.getByLabel('Điều gì đã thay đổi?')).toBeFocused();
});

test('the exercise works on its own and stays out of the lesson', async ({ page }) => {
  await page.goto('/simulation/');
  await page.getByText(/^Xem thêm \d+ công cụ/).click(); // the missions come first
  await page.getByRole('link', { name: /Topic Narrowing Tree/ }).click();
  await briefPath(page);
  await focus(page);
  await page.getByRole('button', { name: 'Bắt đầu từ câu gợi ý' }).click();
  await page.getByRole('button', { name: 'Lưu vào My Research' }).click();
  await expect(page.getByText('Đã lưu Inquiry Profile.')).toBeVisible();
  await page.goto('/home/');
  await expect(page.getByRole('region', { name: 'The Question Builder' })).toContainText(/(?<!\/)6 bước/);
  await page.goto('/my-research/');
  await expect(book(page, 'Inquiry Profile')).toHaveCount(1);
  await page.goto('/simulation/');
  await page.getByText(/^Xem thêm \d+ công cụ/).click();
  await expect(page.getByText('Bạn đã làm xong bài này.')).toBeVisible();
});

test('"a new question" keeps the saved one and starts empty', async ({ page }) => {
  await finish(page);
  await page.getByRole('button', { name: 'Làm một câu hỏi mới' }).click();
  await expect(page).toHaveURL(/step=intro/);
  await page.goto(`${LESSON}?step=simulation`);
  await page.locator('.tree').waitFor();
  await expect(page.locator('main [aria-pressed="true"]')).toHaveCount(0);
  await page.goto('/my-research/');
  await expect(book(page, 'Inquiry Profile')).toHaveCount(1);
  await page.goto('/home/');
  await expect(page.getByText('Bạn đã hoàn thành Milestone này.')).toBeVisible();
});

test('the AI guide copies the latest work and the whole rubric', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto(`${LESSON}?step=simulation`);
  await briefPath(page);
  await focus(page);
  await page.getByLabel('Câu hỏi nghiên cứu của bạn').fill('First try?');
  await page.getByLabel('Câu hỏi nghiên cứu của bạn').fill('My latest question?');
  await next(page);
  await page.getByRole('button', { name: 'Sao chép câu lệnh' }).click();
  await expect(page.getByText('Đã sao chép.')).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  for (const part of ['My latest question?', 'sleep quality', 'high school students', 'at my school', 'Độ cụ thể của chủ đề', 'Khả năng nghiên cứu', 'Độ rõ ràng của câu hỏi', 'Excellent']) expect(copied).toContain(part);
  expect(copied).not.toContain('First try?');

  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('no')) } }));
  await page.getByRole('button', { name: 'Sao chép câu lệnh' }).click();
  await expect(page.getByRole('textbox', { name: 'Sao chép câu lệnh' })).toBeFocused();
});

test('leaving an edit halfway asks first', async ({ page }) => {
  await finish(page);
  await page.getByRole('link', { name: 'Xem Inquiry Profile' }).click();
  await page.getByRole('button', { name: 'Sửa', exact: true }).click();
  await page.getByLabel('Câu hỏi nghiên cứu của bạn').fill('Half an edit');
  const home = page.locator('header').getByRole('link', { name: 'Home', exact: true });
  page.once('dialog', (dialog) => dialog.dismiss());
  await home.click();
  await expect(page.getByLabel('Câu hỏi nghiên cứu của bạn')).toHaveValue('Half an edit');
  page.once('dialog', (dialog) => dialog.accept());
  await home.click();
  await expect(page).toHaveURL(/home/);
  await page.goto('/my-research/');
  await expect(page.getByText('Half an edit')).toHaveCount(0);
});
