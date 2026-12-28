import type { Page } from '@playwright/test';
import { everything, expect, finished, seed, test } from './helpers.ts';

const at = (link: string) => new URL(link).pathname + new URL(link).hash;
const made = (page: Page) => page.locator('#made-link').inputValue();

test('peer review goes out in a link, and the feedback comes home', async ({ page, browser }) => {
  const asked: string[] = [];
  await seed(page, everything);
  await page.goto('/community/');
  await page.getByRole('radio', { name: /Evidence-based Argument/ }).check();
  await page.getByText('Bạn của bạn sẽ thấy đúng những dòng này').click();
  await page.getByRole('button', { name: 'Tạo đường dẫn' }).click();
  const link = await made(page);
  expect(link).toContain('/community/#r=');

  // a friend, in another browser
  const friend = await (await browser.newContext()).newPage();
  friend.on('request', (r) => asked.push(r.url()));
  await friend.goto(link);
  await expect(friend.getByRole('heading', { level: 1, name: 'Góp ý cho bạn' })).toBeVisible();
  await expect(friend.getByRole('article')).toContainText(finished['evidence-argument'].texts.claim!);
  await expect(friend.getByRole('article')).not.toContainText(finished['evidence-argument'].reflection); // private notes stay home
  await friend.getByRole('button', { name: 'Tạo đường dẫn góp ý' }).click();
  await expect(friend.getByText('Viết cả hai ô trên trước khi gửi lại.')).toBeVisible();
  await expect(friend.locator('#good')).toBeFocused();
  await friend.getByRole('group').filter({ has: friend.getByRole('radio') }).first().getByRole('radio').nth(3).check();
  await friend.locator('#good').fill('Con số rất rõ.');
  await friend.locator('#ask').fill('<img src=x onerror=alert(1)> Ai trả lời khảo sát?');
  await friend.locator('#from').fill('Lan');
  await friend.getByRole('button', { name: 'Tạo đường dẫn góp ý' }).click();
  const back = await made(friend);
  expect(asked.filter((url) => url.includes(link.split('#r=')[1]!.slice(0, 40)))).toEqual([]); // the work never goes to a server
  expect(await friend.evaluate(() => Object.keys(localStorage).filter((k) => k !== 'inquora:keep'))).toEqual([]);

  // the friend does not have the work, so there is nowhere to keep the feedback
  await friend.goto(back);
  await expect(friend.getByText('Con số rất rõ.')).toBeVisible(); // it can still be read
  await expect(friend.getByText('Bài này không có trong trình duyệt đang mở')).toBeVisible();
  await friend.context().close();

  await page.goto(at(back));
  await expect(page.getByText('Lan đã góp ý cho bài')).toBeVisible();
  await expect(page.getByText('<img src=x onerror=alert(1)> Ai trả lời khảo sát?')).toBeVisible();
  await page.getByRole('button', { name: 'Lưu góp ý này cùng với bài' }).click();
  await expect(page.getByText('Đã lưu góp ý.')).toBeVisible();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Lưu góp ý này cùng với bài' })).toHaveCount(0); // once is enough
  await page.getByRole('link', { name: 'Mở bài để xem' }).click();
  const feedback = page.getByRole('region', { name: 'Góp ý đã nhận' });
  await expect(feedback.getByText('Con số rất rõ.')).toBeVisible();
  await feedback.getByRole('button', { name: /^Bỏ góp ý này\s?: Lan/ }).click();
  await expect(feedback.getByText('Con số rất rõ.')).toHaveCount(0);
});

test('a pasted message is opened, and a broken link is explained', async ({ page }) => {
  await seed(page, everything);
  await page.goto('/community/?work=knowledge-brief');
  await expect(page.getByRole('radio', { name: /Knowledge Brief/ })).toBeChecked();
  await page.getByRole('button', { name: 'Tạo đường dẫn' }).click();
  const link = await made(page);
  const box = page.getByLabel('Dán đường dẫn bạn nhận được');
  await box.fill('chào bạn');
  await page.getByRole('button', { name: 'Mở bài', exact: true }).click();
  await expect(page.getByText('Có thể nó bị cắt khi gửi.')).toBeVisible();
  await box.fill(`Đọc giúp mình nhé ${link} cảm ơn!`);
  await page.getByRole('button', { name: 'Mở bài', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Góp ý cho bạn' })).toBeVisible();
  await page.goBack();
  await expect(page.getByRole('heading', { level: 1, name: 'Community' })).toBeVisible();
  await page.goto('/home/');
  await page.goto(at(link).slice(0, -30));
  await expect(page.getByRole('heading', { level: 1, name: 'Không đọc được đường dẫn này' })).toBeVisible();
});

test('a new student is sent to a lesson before asking for feedback', async ({ page }) => {
  await page.goto('/community/');
  await expect(page.getByText('Bạn chưa lưu bài nào.')).toBeVisible();
  await expect(page.getByRole('list').filter({ hasText: 'INQUORA tạo một đường dẫn chứa bài đó' }).getByRole('listitem')).toHaveCount(3);
  await page.getByRole('link', { name: 'Bắt đầu The Question Builder' }).click();
  await expect(page).toHaveURL(/question-builder/);
});
