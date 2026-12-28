import AxeBuilder from '@axe-core/playwright';
import { finished, record } from '../samples.ts';
import { expect, seed, sideways, test } from './helpers.ts';

test('a name and a character are kept and shown at the top of My Research', async ({ page }) => {
  await page.goto('/my-research/');
  const card = page.getByRole('region', { name: 'Hồ sơ của bạn' });
  await expect(card.getByRole('heading')).toHaveText('Bạn chưa lưu bài nào');
  await card.getByRole('link', { name: 'Cài đặt' }).click();
  await expect(page.locator('main h1')).toHaveText('Cài đặt');
  await page.getByLabel('Tên gọi').fill('Mèo con');
  await page.locator('label').filter({ hasText: 'Tóc búi' }).click();
  await page.locator('label').filter({ hasText: 'Xanh trời' }).click();
  await expect(page.getByText('Đã lưu.')).toBeVisible();
  await page.reload();
  await expect(page.getByLabel('Tên gọi')).toHaveValue('Mèo con');
  await expect(page.getByRole('radio', { name: 'Tóc búi' })).toBeChecked();
  await page.goto('/my-research/');
  await expect(card.getByRole('heading')).toHaveText('Mèo con, bạn chưa lưu bài nào');
  expect(await sideways(page)).toBe(0);
});

test('light, dark, or whatever the device says', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.goto('/settings/');
  const root = page.locator('html');
  await expect(page.getByRole('radio', { name: 'Theo thiết bị' })).toBeChecked();
  for (const [name, theme] of [['Tối', 'dark'], ['Sáng', 'light']] as const) {
    await page.locator('label').filter({ hasText: new RegExp(`^${name}$`) }).click();
    await expect(root).toHaveAttribute('data-theme', theme);
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
  }
  expect(await sideways(page)).toBe(0);
  await page.locator('label').filter({ hasText: 'Theo thiết bị' }).click();
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(root).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(root).toHaveAttribute('data-theme', 'dark');
});

test('deleting everything asks first', async ({ page }) => {
  await seed(page, { 'saved:rec-evidence-argument': record('evidence-argument'), 'draft:research-project:exercise': finished['research-project'], me: { name: 'Mèo con', hair: 'an', shirt: 'sky' } });
  await page.goto('/settings/');
  const erase = page.getByRole('button', { name: 'Xóa hết dữ liệu của mình' });
  const left = () => page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('inquora:') && !/:(theme|keep)$/.test(k)).length);
  page.once('dialog', (d) => { expect(d.message()).toContain('1 bài đã lưu'); void d.dismiss(); });
  await erase.click();
  expect(await left()).toBe(3);
  page.once('dialog', (d) => void d.accept());
  await erase.click();
  await expect(page.getByText('Đã xóa hết.')).toBeVisible();
  expect(await left()).toBe(0);
  await expect(page.getByLabel('Tên gọi')).toHaveValue('');
});
