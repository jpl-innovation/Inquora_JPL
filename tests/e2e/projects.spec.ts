import type { Page } from '@playwright/test';
import { poster, report } from '../../src/content/stage-two/sample.ts';
import { book, choose, everything, expect, finished, next, seed, test } from './helpers.ts';

const REPORT = '/milestones/research-report/';
const POSTER = '/milestones/research-poster/';
const { texts } = finished['research-project'];
const fill = async (page: Page, ...ids: string[]) => {
  for (const id of ids) await page.locator(`[id="${id}"]`).fill(texts[id]!);
};
const paste = (page: Page, cell: string, text: string) =>
  page.locator(cell).evaluate((el, text) => {
    const data = new DataTransfer();
    data.setData('text', text);
    el.dispatchEvent(new ClipboardEvent('paste', { clipboardData: data, bubbles: true, cancelable: true }));
  }, text);
const columns = (page: Page) => page.locator('.poster-column').evaluateAll((all) => all.map((column) => [...column.querySelectorAll('h3')].map((h) => h.textContent)));

test('Research Report: from a sample to a saved project', async ({ page }) => {
  await page.goto(REPORT); // the list of the lessons first
  await expect(page.locator('.lesson-list > li')).toHaveCount(6);
  await expect(page.locator('main .btn:visible')).toHaveCount(1);
  await page.getByRole('link', { name: /Học bài này\s?: Explore a Real Research Report/ }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Lesson A1: Explore a Real Research Report' })).toBeVisible();
  await page.getByRole('button', { name: 'Thực hành', exact: true }).click();
  await expect(page.locator('#practice')).toBeInViewport();
  for (const { name } of report.parts) await page.locator('.piece').getByRole('button', { name }).click();
  await expect(page.getByText('Đã xem 6/6 phần')).toBeVisible();
  await next(page);
  await fill(page, 'topic', 'problem', 'population', 'context');
  await page.locator('#v2').fill(texts.question!);
  await page.getByRole('group', { name: 'Phương án 2' }).getByRole('checkbox', { name: 'Tập trung' }).check();
  await page.getByRole('button', { name: /^Chọn làm câu hỏi của dự án/ }).click();
  await expect(page.locator('#question')).toHaveValue(texts.question!);
  await next(page);

  await page.getByRole('button', { name: 'Thêm một nghiên cứu' }).click();
  await page.getByRole('button', { name: 'Thêm một nghiên cứu' }).click();
  for (const i of [0, 1]) {
    await page.locator(`#study-${i}-source`).fill(`Nguồn ${i + 1} (2023)`);
    await page.locator(`#study-${i}-result`).fill('Ngủ ít hơn.');
  }
  await page.locator('#study-1-link').fill('Cùng hỏi về giấc ngủ.');
  await fill(page, 'same', 'differ', 'gap');
  await next(page);

  // the method and the score of the method are two choices, and both stay
  await page.getByRole('radio', { name: /^Khảo sát bằng bảng hỏi/ }).check();
  await page.getByRole('group', { name: 'Phương pháp nghiên cứu' }).getByRole('radio').nth(2).check();
  await expect(page.getByRole('radio', { name: /^Khảo sát bằng bảng hỏi/ })).toBeChecked();
  await fill(page, 'who', 'measure', 'tool', 'steps', 'ethics');
  await next(page);

  await paste(page, '#cell-0-x', 'Số phút\tĐiểm ngủ\n10\t9\n20\t8\n40\t7\n60\t6,5\n90\t5\n120\t4');
  await expect(page.locator('#yName')).toHaveValue('Điểm ngủ');
  await expect(page.locator('#cell-3-y')).toHaveValue('6,5');
  await expect(page.getByText('Xu hướng giảm khá rõ')).toBeVisible();
  await page.locator('#cell-5-y').fill('bốn');
  await expect(page.getByText('1 hàng có cột thứ hai không phải là số')).toBeVisible();
  await page.locator('#cell-5-y').fill('4');
  await page.locator('#cell-5-y').press('ArrowUp');
  await expect(page.locator('#cell-4-y')).toBeFocused();
  await choose(page, 'view', 'Trung bình từng nhóm');
  await fill(page, 'reading');
  await page.locator('#dataLimits').fill('Chỉ có 24 bạn.');
  await next(page);

  await page.getByRole('button', { name: 'Đưa mọi phần đã làm vào những ô còn trống' }).click();
  await expect(page.locator('[id="r:methodology"]')).toHaveValue(/Khảo sát bằng bảng hỏi[^]*24 học sinh/);
  await expect(page.locator('[id="r:results"]')).toHaveValue(/Điểm ngủ/);
  await expect(page.locator('[id="r:limitations"]')).toHaveValue('Chỉ có 24 bạn.');
  await fill(page, 'r:title', 'r:discussion', 'r:conclusion');
  await next(page);

  await expect(page.getByText('Đã hoàn thành 6/6 bài học')).toBeVisible();
  await page.getByRole('button', { name: 'Lưu vào My Research' }).click();
  await expect(page.getByText('Đã lưu Research Project.')).toBeVisible();
  await page.getByRole('link', { name: 'Xem Research Project' }).click();
  await expect(page.getByRole('article', { name: 'Báo cáo của bạn' })).toContainText(texts['r:title']!);
  await page.goto('/my-research/');
  await expect(book(page, 'Research Project')).toHaveCount(1);
  await page.goto('/home/');
  await expect(page.getByRole('region', { name: 'Research Report' })).toContainText('Bạn đã hoàn thành Milestone này.');
});

test('Research Poster: findings, chart, blocks that move, questions, save', async ({ page }) => {
  await seed(page, { 'draft:research-project:exercise': { ...finished['research-project'], list: finished['research-project'].list.filter((row) => row.row !== 'finding'), picks: { method: 'survey' }, texts: { ...texts, 'chart:title': '', 'say:why': '', 'say:who': '' } } });
  await page.goto(`${POSTER}?step=read-poster`);
  for (const { name } of poster.areas) await page.locator('.piece').getByRole('button', { name }).click();
  await expect(page.getByText('Đã xem 6/6 phần')).toBeVisible();
  await next(page);

  const from = page.getByRole('region', { name: 'Câu lấy từ báo cáo của bạn' }).getByRole('checkbox');
  for (const i of [0, 1, 2, 3, 4]) await from.nth(i).check();
  await expect(from.nth(5)).toBeDisabled();
  const second = await page.locator('#finding-1').inputValue();
  await page.getByRole('button', { name: /^Lên\s?: Phát hiện 2/ }).click();
  await expect(page.locator('#finding-0')).toHaveValue(second);
  await from.nth(2).uncheck();
  await expect(page.getByText('Phát hiện chính cho poster: 4/5')).toBeVisible();
  await next(page);

  await page.getByRole('radio', { name: /^Biểu đồ cột/ }).check();
  await page.getByRole('group', { name: 'Trực quan hóa dữ liệu' }).getByRole('radio').nth(3).check();
  await expect(page.getByRole('radio', { name: /^Biểu đồ cột/ })).toBeChecked();
  await fill(page, 'chart:title');
  await next(page);

  expect(await columns(page)).toEqual([['Câu hỏi nghiên cứu', 'Phương pháp'], ['Biểu đồ', 'Phát hiện chính'], ['Kết luận', 'Tài liệu tham khảo']]);
  const right = page.getByRole('button', { name: 'Sang phải: Câu hỏi nghiên cứu' });
  await right.focus();
  await page.keyboard.press('Enter');
  expect(await columns(page)).toEqual([['Phương pháp'], ['Câu hỏi nghiên cứu', 'Biểu đồ', 'Phát hiện chính'], ['Kết luận', 'Tài liệu tham khảo']]);
  await expect(right).toBeFocused(); // so it can be pressed again
  await page.keyboard.press('Enter');
  await page.keyboard.press('Enter'); // there is no fourth column
  expect(await columns(page)).toEqual([['Phương pháp'], ['Biểu đồ', 'Phát hiện chính'], ['Câu hỏi nghiên cứu', 'Kết luận', 'Tài liệu tham khảo']]);
  await choose(page, 'columns', 'Hai cột, dọc');
  expect((await columns(page)).map((c) => c.length)).toEqual([1, 5]);
  await choose(page, 'colour', 'Đen');
  await expect(page.locator('.poster')).toHaveClass(/tone-ink/);
  await page.locator('[id="p:title"]').fill('Lướt lâu, ngủ kém');
  await expect(page.locator('.poster-title')).toHaveText('Lướt lâu, ngủ kém');
  await next(page);

  for (const answer of ['Vì bạn mình hay buồn ngủ.', 'Nhìn riêng trường mình.', 'Hỏi được nhiều bạn.']) {
    await page.getByLabel('Câu trả lời của bạn').fill(answer);
    await page.getByRole('button', { name: 'Câu tiếp theo' }).click();
    await expect(page.getByLabel('Câu trả lời của bạn')).toHaveValue('');
  }
  await expect(page.getByText('Đã trả lời 3 câu.')).toBeVisible();
  await next(page);
  await page.getByRole('button', { name: 'Lưu vào My Research' }).click();
  await expect(page.getByText('Đã lưu Research Project.')).toBeVisible();
  await page.getByRole('link', { name: 'Xem Research Project' }).click();
  await expect(page.getByRole('article', { name: 'Poster của bạn' })).toContainText('Lướt lâu, ngủ kém');
});

test('poster blocks can be dragged', async ({ page }, info) => {
  test.skip(info.project.name === 'phone', 'fingers use the buttons on the blocks');
  await seed(page, everything);
  await page.goto(`${POSTER}?step=design`);
  await page.locator('.poster').scrollIntoViewIfNeeded();
  const [block, target] = [await page.locator('.is-method h3').boundingBox(), await page.locator('.is-references').boundingBox()];
  await page.mouse.move(block!.x + 5, block!.y + 5);
  await page.mouse.down();
  await page.mouse.move(target!.x + 40, target!.y + 20, { steps: 8 });
  await page.mouse.up();
  expect(await columns(page)).toEqual([['Câu hỏi nghiên cứu'], ['Biểu đồ', 'Phát hiện chính'], ['Kết luận', 'Phương pháp', 'Tài liệu tham khảo']]);
  await page.reload();
  expect((await columns(page))[2]).toEqual(['Kết luận', 'Phương pháp', 'Tài liệu tham khảo']);
});

test('the one-minute clock runs and can be stopped', async ({ page }) => {
  await page.clock.install();
  await page.goto(`${POSTER}?step=present`);
  await page.getByRole('button', { name: 'Bấm giờ một phút' }).click();
  await expect(page.getByRole('timer')).toHaveText('Còn 60 giây');
  for (let i = 0; i < 3; i++) await page.clock.runFor(1000);
  await expect(page.getByRole('timer')).toHaveText('Còn 57 giây');
  for (let i = 0; i < 58; i++) await page.clock.runFor(1000);
  await expect(page.getByText('Hết giờ. Ghi lại ý chính nhé.')).toBeVisible();
});

test('made-up data says so, and clearing the table asks first', async ({ page }) => {
  await page.goto(`${REPORT}?step=data`);
  await page.getByRole('button', { name: 'Thử với số liệu giả định' }).click();
  await expect(page.getByText('Đây là số liệu giả định để luyện tập.')).toBeVisible();
  page.once('dialog', (d) => d.dismiss());
  await page.getByRole('button', { name: 'Xóa hết số liệu' }).click();
  await expect(page.locator('#cell-0-y')).not.toHaveValue('');
  page.once('dialog', (d) => d.accept());
  await page.getByRole('button', { name: 'Xóa hết số liệu' }).click();
  await expect(page.locator('#cell-0-y')).toHaveValue('');
  await expect(page.getByText('Đây là số liệu giả định để luyện tập.')).toHaveCount(0);
});

test('a saved project opens again, but asks before it replaces unsaved work', async ({ page }) => {
  await seed(page, everything);
  await seed(page, { 'saved:other': { ...(everything['saved:research-project'] as object), id: 'other', texts: { ...texts, question: 'Câu hỏi thứ hai?' } } });
  await page.goto('/my-research/view/?id=other');
  await page.getByRole('button', { name: 'Tiếp tục dự án này' }).click(); // the first project is saved, so nothing is lost
  await expect(page).toHaveURL(/research-report/);
  await page.goto(`${REPORT}?step=ask`);
  await expect(page.locator('#question')).toHaveValue('Câu hỏi thứ hai?');
  await page.locator('#question').fill('Đang viết dở?');
  await page.goto('/my-research/view/?id=research-project');
  page.once('dialog', (d) => d.dismiss());
  await page.getByRole('button', { name: 'Tiếp tục dự án này' }).click();
  await page.goto(`${REPORT}?step=ask`);
  await expect(page.locator('#question')).toHaveValue('Đang viết dở?');
});

test('a printed poster is the poster and nothing else', async ({ page }) => {
  await seed(page, everything);
  await page.goto(`${POSTER}?step=design`);
  await expect(page.locator('.poster')).toBeVisible();
  await page.emulateMedia({ media: 'print' });
  for (const gone of [page.locator('header').first(), page.locator('.poster-tools').first(), page.getByRole('button', { name: 'In poster hoặc lưu PDF' }), page.locator('[id="p:title"]')]) await expect(gone).toBeHidden();
  await expect(page.locator('.poster')).toBeVisible();
  const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true }).catch(() => null);
  if (pdf) expect(pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)).toHaveLength(1);
});

test('a question made in The Question Builder mission fills the first step of a project', async ({ page }) => {
  const question = 'Việc dùng mạng xã hội trước khi ngủ liên hệ thế nào với chất lượng giấc ngủ của học sinh THPT?';
  await seed(page, {
    'saved:mine': {
      ...finished['evidence-argument'],
      id: 'mine',
      kind: 'question-mission',
      createdAt: '2026-12-20T09:00:00.000Z',
      updatedAt: '2026-12-20T09:00:00.000Z',
      madeIn: 'lesson',
      list: [],
      texts: { question },
      picks: { topic: 'social-media', 'path:1': 'sleep', 'path:2': 'sleep-f0', 'path:3': 'sleep-i0', 'focus:who': 'high', 'focus:when': 'w0' },
    },
  });
  await page.goto(`${REPORT}?step=read-report`);
  for (const { name } of report.parts) await page.locator('.piece').getByRole('button', { name }).click();
  await next(page);
  await page.getByText('Lấy câu hỏi đã lưu trong My Research').click();
  await page.getByRole('button', { name: 'Dùng câu này' }).or(page.locator('details .judge button')).first().click();
  await expect(page.locator('#question')).toHaveValue(question);
  await expect(page.locator('#topic')).toHaveValue('Mạng xã hội');
  await expect(page.locator('#problem')).toHaveValue('chất lượng giấc ngủ');
  await expect(page.locator('#population')).toHaveValue('học sinh THPT');
  await expect(page.locator('#context')).toHaveValue('Trước khi ngủ');
});
