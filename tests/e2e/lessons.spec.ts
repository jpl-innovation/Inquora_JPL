import type { Page } from '@playwright/test';
import { evidence, reasonings, statementKinds, statements, trays, verdicts } from '../../src/content/evidence-challenge/lesson.ts';
import { mistakes, samples } from '../../src/content/citation-clinic/lesson.ts';
import { themes } from '../../src/content/knowledge-brief/lesson.ts';
import { book, choose, everything, expect, finished, next, seed, test } from './helpers.ts';

const named = (kinds: { id: string; name: string }[], id: string) => kinds.find((kind) => kind.id === id)!.name;
const save = (page: Page) => page.getByRole('button', { name: 'Lưu vào My Research' }).click();
/** Scores the work, writes one line about it, saves, and finds it in My Research. */
async function wrapUp(page: Page, kind: string, shown: string) {
  await next(page);
  await expect(page).toHaveURL(/step=self-assessment/);
  await expect(page.locator('main h1')).toBeFocused(); // the step before it is gone
  for (const group of await page.getByRole('group').filter({ has: page.getByRole('radio') }).all()) await group.getByRole('radio').nth(2).check();
  await next(page);
  await page.locator('#reflection').fill('Lần tới mình sẽ kiểm tra kỹ hơn.');
  await next(page);
  await save(page);
  await expect(page.getByText(`Đã lưu ${kind}.`)).toBeVisible();
  await page.getByRole('link', { name: `Xem ${kind}` }).click();
  await expect(page.getByRole('article').first()).toContainText(shown);
  await page.goto('/my-research/');
  await expect(book(page, kind)).toHaveCount(1);
}

test('The Evidence Challenge: judge, weigh, argue, save', async ({ page }) => {
  await page.goto('/milestones/evidence-challenge/?step=simulation');
  for (const { id, answer } of statements) await choose(page, `statements-${id}`, named(statementKinds, answer));
  await expect(page.locator('#statements').getByText('Chính xác!')).toHaveCount(statements.length);
  await choose(page, `statements-${statements[0]!.id}`, 'Ý kiến (Opinion)');
  await expect(page.locator('#statements').getByText('Đáp án đúng: Sự thật (Fact).')).toBeVisible();

  for (const { id } of evidence.slice(1)) await choose(page, `tray-${id}`, named(trays, 'support'));
  await expect(page.getByText('Còn 1 thẻ.')).toBeVisible();
  await expect(page.locator('#scale').getByText('Chính xác!')).toHaveCount(0); // no hints before every card is placed
  for (const { id, answer } of evidence) await choose(page, `tray-${id}`, named(trays, answer));
  await expect(page.getByText('Bạn xếp đúng 5/5 thẻ.')).toBeVisible();
  for (const { id, answer } of reasonings) await choose(page, `verdicts-${id}`, named(verdicts, answer));

  const { link, claim, evidence: proof, reasoning } = finished['evidence-argument'].texts;
  await page.locator('#link').fill(link!);
  await page.locator('#claim').fill('Ngủ đủ làm tăng điểm.');
  await expect(page.getByText('nói về nguyên nhân. Khảo sát này chỉ cho thấy')).toBeVisible();
  await page.locator('#claim').fill(claim!);
  await expect(page.getByText('nói về nguyên nhân. Khảo sát này chỉ cho thấy')).toHaveCount(0);
  await page.locator('#evidence').fill(proof!);
  await page.locator('#reasoning').fill(reasoning!);
  await wrapUp(page, 'Evidence-based Argument', claim!);
});

test('evidence can be dragged onto the scale, and off it again', async ({ page }, info) => {
  test.skip(info.project.name === 'phone', 'fingers use the choices on the cards');
  await page.goto('/milestones/evidence-challenge/?step=simulation');
  const chip = page.locator('.chip').filter({ hasText: 'Bảng điểm' });
  const drag = async (zone: string) => {
    await chip.scrollIntoViewIfNeeded();
    const [from, to] = [await chip.boundingBox(), await page.locator(`[data-zone="${zone}"]`).boundingBox()];
    await page.mouse.move(from!.x + 10, from!.y + 10);
    await page.mouse.down();
    await page.mouse.move(to!.x + to!.width / 2, to!.y + 24, { steps: 6 });
    await page.mouse.up();
  };
  await drag('support');
  await expect(page.locator('[data-zone="support"] .chip')).toHaveText(['Bảng điểm']);
  await expect(page.locator('input[name="tray-table"]').first()).toBeChecked();
  await drag('careful');
  await expect(page.locator('[data-zone="careful"] .chip')).toHaveText(['Bảng điểm']);
  await drag('');
  await expect(page.locator('[data-zone="careful"] .chip')).toHaveCount(0);
  await page.reload();
  await expect(page.getByText('Còn 5 thẻ.')).toBeVisible();
});

test('The Citation Clinic: cite, list, rewrite, find mistakes, save', async ({ page }) => {
  await page.goto('/milestones/citation-clinic/?step=simulation');
  const form = page.locator('#source-form');
  await page.getByRole('button', { name: 'Thêm vào danh mục' }).click();
  await expect(page.getByText('Nhập nhan đề trước khi thêm.')).toBeVisible();
  const fill = async (all: Record<string, string>) => {
    for (const [label, text] of Object.entries(all)) await form.getByLabel(label, { exact: true }).fill(text);
  };
  await fill({ 'Tác giả': 'Phạm, Thu', 'Năm xuất bản': '2021', 'Nhan đề': 'Học và ngủ', 'Nguồn xuất bản': 'Tạp chí Học đường', 'Tập (Volume)': '4', 'Số trang (Pages)': '10-19' });
  await expect(page.getByText('Phạm, T. (2021). Học và ngủ. Tạp chí Học đường, 4, 10–19.').first()).toBeVisible();
  await expect(page.getByText('(Phạm, 2021)').first()).toBeVisible();
  await page.getByRole('button', { name: 'Thêm vào danh mục' }).click();
  await expect(page.getByText('Đã thêm vào danh mục.')).toBeVisible();
  await page.getByRole('button', { name: 'Điền nhanh bằng dữ liệu mẫu' }).click();
  await page.getByRole('button', { name: 'Thêm vào danh mục' }).click();
  const list = page.locator('#list').getByRole('listitem');
  await expect(list).toHaveCount(2);
  await expect(list.first()).toContainText('Nguyễn'); // in order of name, not of typing

  await list.nth(1).getByRole('button', { name: /^Sửa/ }).click();
  await fill({ 'Năm xuất bản': '2020' });
  await page.getByRole('button', { name: 'Lưu nguồn này' }).click();
  await expect(list.nth(1)).toContainText('(2020)');
  await expect(list).toHaveCount(2);
  await list.nth(1).getByRole('button', { name: /^Bỏ/ }).click();
  await expect(list).toHaveCount(1);

  await page.locator('#paraphrase').fill('Bạn nào ngủ ngon thì học vào hơn.');
  await expect(page.getByText('Chưa thấy nguồn.')).toBeVisible();
  await page.locator('#paraphrase').fill('Bạn nào ngủ ngon thì học vào hơn (Nguyễn và cộng sự, 2024).');
  await expect(page.getByText('Đã có nguồn.')).toBeVisible();
  for (const { id, answer } of samples) await choose(page, `mistakes-${id}`, named(mistakes, answer));
  await wrapUp(page, 'Citation & Ethics Record', 'Nguyễn');
});

test('The Knowledge Brief: three sources, one text, save', async ({ page }) => {
  await page.goto('/milestones/knowledge-brief/?step=simulation');
  const boxes = page.locator('#sources').getByRole('checkbox');
  for (const i of [0, 1, 2]) await boxes.nth(i).check();
  await expect(boxes.nth(3)).toBeDisabled();
  const ids = await page.locator('#points textarea[id^="point:"]').evaluateAll((all) => all.map((el) => el.id.slice(6)));
  expect(ids).toHaveLength(3);
  for (const [i, id] of ids.entries()) {
    await page.locator(`[id="point:${id}"]`).fill(`Ý của nguồn số ${i + 1}, viết lại.`);
    await choose(page, `theme-${id}`, themes[i]!.name);
  }
  const { same, differ, topic, findings, support, takeaways } = finished['knowledge-brief'].texts;
  for (const [id, text] of Object.entries({ same, differ, topic, findings, support, takeaways })) await page.locator(`#${id}`).fill(text!);
  await expect(page.getByText('Chưa thấy trích dẫn của:')).toBeVisible();
  await page.reload(); // kept while typing
  await expect(page.locator('#topic')).toHaveValue(topic!);
  await wrapUp(page, 'Knowledge Brief', topic!);
});

for (const [slug, kind] of [['evidence-challenge', 'Evidence-based Argument'], ['citation-clinic', 'Citation & Ethics Record'], ['knowledge-brief', 'Knowledge Brief']] as const) {
  test(`${kind}: every step opens in turn, and nothing is saved while parts are missing`, async ({ page }) => {
    await page.goto(`/milestones/${slug}/`);
    for (const step of ['concepts', 'simulation', 'self-assessment', 'reflection', 'save']) {
      await next(page);
      await expect(page).toHaveURL(new RegExp(`step=${step}`));
      await expect(page.locator('h1')).toBeVisible();
    }
    await save(page);
    expect(await page.evaluate(() => Object.keys(localStorage).filter((k) => k.includes('saved:')))).toEqual([]);
    await page.locator('main ul button').first().click(); // the first missing part takes the student there
    await expect(page).toHaveURL(/step=simulation/);
  });
}

test('the practice library filters by skill, and finds words without accents', async ({ page }) => {
  test.setTimeout(120_000); // it opens all 29 pages
  await page.goto('/simulation/');
  await expect(page.getByText('29 bài thực hành')).toBeVisible();
  await choose(page, 'skill', 'Viết và trích dẫn');
  await expect(page.getByRole('link', { name: /Citation Builder/ }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: /Topic Narrowing Tree/ })).toHaveCount(0);
  await page.getByRole('button', { name: 'Xem lại tất cả' }).click();
  await page.getByLabel('Tìm bài thực hành').fill('trich dan');
  await expect(page.getByRole('link', { name: /Citation Builder/ }).first()).toBeVisible();
  await page.getByLabel('Tìm bài thực hành').fill('zzz');
  await expect(page.getByText('Không có bài nào khớp.')).toBeVisible();
  await page.getByRole('button', { name: 'Xem lại tất cả' }).click();
  await expect(page.getByText('29 bài thực hành')).toBeVisible();
  const links = await page.locator('main a:not([href$=".pdf"])').evaluateAll((all) => [...new Set(all.map((a) => (a as HTMLAnchorElement).pathname + (a as HTMLAnchorElement).search))]);
  expect(links).toHaveLength(29);
  for (const url of links) {
    await page.goto(url);
    await expect(page.locator('h1')).toBeVisible();
    const step = new URL(url, 'http://x').searchParams.get('step');
    if (step) await expect(page).toHaveURL(new RegExp(`step=${step}`)); // an unknown step would open the first one
  }
});

test('Home counts five lessons and two pathways, and all of them open', async ({ page }) => {
  await page.goto('/home/');
  for (const name of ['The Question Builder', 'The Source Detective', 'The Evidence Challenge', 'The Citation Clinic', 'The Knowledge Brief', 'Research Report', 'Research Poster']) {
    await expect(page.getByRole('region', { name }).getByRole('link', { name: /Bắt đầu/ })).toBeVisible();
  }
  await expect(page.getByText(/[Ss]ắp (có|mở)/)).toHaveCount(0);
  await seed(page, everything);
  await page.goto('/my-research/');
  await expect(page.getByText('Bạn đã có 3/5.')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Làm Inquiry Profile' })).toBeVisible();
});

test('Home points at one lesson to open next, and a newcomer sees no zeros', async ({ page }) => {
  const filled = page.locator('main .btn:not(.btn-quiet)');
  const none = /(?<!\d)0(?!\d)/;
  await page.goto('/home/');
  await expect(filled).toHaveText(['Bắt đầu The Question Builder', 'Bắt đầu: The Question Builder']);
  await expect(page.getByText('Chưa biết bắt đầu từ đâu?')).toBeVisible();
  await expect(page.locator('main')).not.toContainText(none);
  await page.goto('/my-research/');
  const card = page.getByRole('region', { name: 'Hồ sơ của bạn' });
  await expect(card.getByRole('link', { name: 'Bắt đầu The Question Builder' })).toBeVisible();
  await expect(page.locator('main')).not.toContainText(none);
  await seed(page, { 'progress:lesson:question-builder': { step: 'save', read: [], seconds: 0, savedId: null, completedAt: '2026-12-20T09:00:00.000Z' } });
  await page.goto('/home/');
  await expect(filled).toHaveText(['Bắt đầu The Source Detective', 'Bắt đầu: The Source Detective']);
  await expect(page.getByText('Bạn đã xong 1/5 Milestone')).toBeVisible();
  await page.goto('/my-research/');
  await expect(card.getByRole('definition')).toHaveText(['1/7']);
  await seed(page, { 'progress:lesson:evidence-challenge': { step: 'simulation', read: [], seconds: 0, savedId: null, completedAt: null } }); // begun, so it comes first
  await page.goto('/home/');
  await expect(filled).toHaveText(['Tiếp tục The Evidence Challenge', 'Tiếp tục: The Evidence Challenge']);
  await expect(page.getByText('Chưa biết bắt đầu từ đâu?')).toBeHidden();
  await seed(page, everything); // much is saved, and still only one button stands out
  await page.goto('/my-research/');
  await expect(card.getByRole('link', { name: 'Tiếp tục The Evidence Challenge' })).toBeVisible();
  await expect(filled).toHaveCount(1);
  const all = ['question-builder', 'source-detective', 'evidence-challenge', 'citation-clinic', 'knowledge-brief', 'research-report', 'research-poster'];
  await seed(page, Object.fromEntries(all.map((slug) => [`progress:lesson:${slug}`, { completedAt: '2026-12-20T09:00:00.000Z' }])));
  await page.goto('/home/');
  await expect(page.getByText('Bạn đã học xong tất cả các bài.')).toBeVisible();
  await expect(filled).toHaveText(['Xem bài làm trong My Research']);
});

test('a saved piece keeps how it read before it was changed', async ({ page }) => {
  await seed(page, everything);
  await page.goto('/my-research/view/?id=evidence-argument');
  await expect(page.getByText('Khảo sát hỏi bao nhiêu người?')).toBeVisible();
  await page.getByRole('button', { name: 'Sửa', exact: true }).click();
  await page.locator('#claim').fill('Một claim khác hẳn.');
  await page.getByRole('button', { name: 'Lưu thay đổi' }).click();
  await expect(page.getByRole('article').first()).toContainText('Một claim khác hẳn.');
  await page.reload();
  const older = page.getByRole('region', { name: 'Các bản trước' });
  await expect(older.locator('details')).toHaveCount(2);
  await older.locator('summary').first().click();
  await expect(older.locator('details').first()).toContainText(finished['evidence-argument'].texts.claim!);
});

for (const [lang, right, notes] of [['', 'Chính xác!', 'Ghi nhớ'], ['en/', 'Correct!', 'Key notes']] as const) {
  test(`the quiz of a lesson sits under its key notes and knows the right answers (${lang || 'vi/'})`, async ({ page }) => {
    for (const [slug, names] of [['knowledge-brief', lang ? ['Common ground', 'Common ground', 'A different angle'] : ['Điểm chung', 'Điểm chung', 'Góc nhìn riêng']], ['citation-clinic', lang ? ['Acceptable', 'Acceptable', 'Not acceptable yet'] : ['Hợp lệ', 'Hợp lệ', 'Chưa hợp lệ']]] as const) {
      await page.goto(`/${lang}milestones/${slug}/?step=concepts`);
      await expect(page.getByRole('heading', { name: lang ? 'Knowledge & Key Notes' : 'Nội dung bài giảng và ghi nhớ' })).toBeVisible();
      await expect(page.locator('.note-head').getByText(notes).first()).toBeVisible({ visible: page.viewportSize()!.width > 900 });
      const cards = page.locator('#cases fieldset');
      await expect(cards).toHaveCount(3);
      for (const [i, name] of names.entries()) await cards.nth(i).locator('label').filter({ hasText: new RegExp(`^${name}`) }).click();
      await expect(page.locator('#cases').getByText(right, { exact: true })).toHaveCount(3);
    }
  });
}

test('every reading comes in numbered parts, one idea per line, with a key note for each part', async ({ page }) => {
  for (const url of ['question-builder/?step=concepts', 'source-detective/?step=concepts', 'evidence-challenge/?step=concepts', 'citation-clinic/?step=concepts', 'knowledge-brief/?step=concepts', 'research-report/?step=method', 'research-poster/?step=design']) {
    await page.goto(`/milestones/${url}`);
    await expect(page.getByRole('heading', { name: /^I\. / }).first(), url).toBeVisible();
    await expect(page.getByRole('heading', { name: /^III\. / }).first(), url).toBeVisible();
    const bare = await page.locator('.note:not(.note-head)').evaluateAll((rows) => rows.filter((row) => !row.querySelector('.cue')?.textContent || !row.querySelector('.said')?.textContent).length);
    expect(bare, url).toBe(0);
    const long = await page.locator('.said p').evaluateAll((lines) => lines.map((p) => p.textContent!).filter((text) => text.length > 420));
    expect(long, url).toEqual([]);
  }
});

test('the two example websites are drawn, and every clue on them is explained beside them', async ({ page }) => {
  await page.goto('/milestones/source-detective/?step=concepts');
  for (const name of ['dennguxinh.example', 'kyyeu.example']) {
    const site = page.getByRole('article', { name });
    await expect(site.locator('.browser')).toBeVisible();
    expect((await site.locator('.browser .pin').allTextContents()).sort()).toEqual(['1', '2', '3', '4']);
    await expect(site.locator('.site-clues li')).toHaveCount(4);
  }
});

test('the self-check shows all three criteria with a tip once each has a level, and leads back to the practice and on', async ({ page }) => {
  for (const slug of ['question-builder', 'evidence-challenge']) {
    await page.goto(`/milestones/${slug}/?step=self-assessment`);
    await page.getByRole('button', { name: 'Quay lại Luyện tập', exact: true }).click(); // nothing written yet: one press away
    await expect(page).toHaveURL(/step=simulation/);
    await page.goBack();
    const overview = page.getByRole('region', { name: 'Tổng quan phần tự đánh giá' });
    const sets = page.locator('#scores fieldset');
    for (const [i, level] of [2, 4].entries()) await sets.nth(i).getByRole('radio').nth(level - 1).check();
    await expect(overview).toBeHidden();
    await sets.nth(2).getByRole('radio').nth(0).check();
    await expect(overview.locator('dl > div')).toContainText([/Đang phát triển\S.{40,}/, /Xuất sắcBạn đã chọn mức cao nhất\./, /Cần cải thiện\S.{40,}/]); // one thing to do for each that is not at the top
    await overview.getByRole('button', { name: 'Tiếp tục sang Nhìn lại' }).click();
    await expect(page).toHaveURL(/step=reflection/);
  }
});

test('the question builder names what is missing, and keeps its examples outside the boxes', async ({ page }) => {
  await page.goto('/milestones/question-builder/?step=simulation');
  await expect(page.getByText('Còn thiếu: chủ đề, hướng tìm hiểu, yếu tố, kết quả, đối tượng nghiên cứu, bối cảnh nghiên cứu.')).toBeVisible();
  await expect(page.locator('#population')).not.toHaveAttribute('placeholder', /./);
  await expect(page.locator('#population-hint')).toContainText('Ví dụ: học sinh lớp 10');
  await page.locator('#population').fill('học sinh lớp 11');
  await expect(page.getByText(/Còn thiếu: .*kết quả, bối cảnh nghiên cứu\.$/)).toBeVisible();
});

test('the evidence lesson asks for a link or a cause in a new case, and joins the argument only when all three parts are there', async ({ page }) => {
  await page.goto('/milestones/evidence-challenge/?step=concepts');
  const cards = page.locator('#link-or-cause fieldset');
  await expect(cards).toHaveCount(4);
  await cards.nth(0).getByText('Nguyên nhân').click();
  await expect(cards.nth(0).getByRole('status')).toContainText('“Có xu hướng” chỉ nói hai điều thường đi cùng nhau.');
  await cards.nth(1).getByText('Nguyên nhân').click();
  await expect(cards.nth(1).getByRole('status')).toContainText('nói về nguyên nhân');
  await page.goto('/milestones/evidence-challenge/?step=simulation');
  const whole = page.getByRole('heading', { name: 'Đọc liền một mạch' }).locator('..');
  await page.locator('#claim').fill('Claim của mình.');
  await page.locator('#evidence').fill('7,7 so với 6,4.');
  await expect(whole).toContainText('Viết xong cả ba phần');
  await page.locator('#reasoning').fill('Hai điều có mối liên hệ.');
  await expect(whole).toContainText('Claim của mình. 7,7 so với 6,4. Hai điều có mối liên hệ.');
});
