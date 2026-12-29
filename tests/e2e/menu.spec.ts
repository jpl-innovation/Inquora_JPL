import type { Locator, Page } from '@playwright/test';
import { expect, test } from './helpers';

const menu = (page: Page) => page.locator('body > header');
const top = (page: Page) => menu(page).evaluate((el) => Math.round(el.getBoundingClientRect().top));
const tall = (page: Page) => menu(page).evaluate((el) => Math.round(el.getBoundingClientRect().height));
const place = (page: Page) => page.evaluate(() => Math.round(scrollY));

/** With the pointer itself: `click()` would scroll the page first. */
async function press(page: Page, what: Locator) {
  const { x, y, width, height } = (await what.boundingBox())!;
  await page.mouse.click(x + width / 2, y + height / 2);
}

/** Down to the middle of the page and a little up again, so that the menu is back. */
async function halfway(page: Page) {
  await page.mouse.move(180, 500);
  await page.mouse.wheel(0, 900);
  await expect.poll(() => place(page)).toBe(900);
  await page.mouse.wheel(0, -60);
  await expect.poll(() => top(page)).toBe(0);
}

test('the menu leaves with the page on the way down and is back after a small move up', async ({ page }) => {
  await page.goto('/home/');
  const high = await tall(page);
  await page.mouse.move(180, 500);
  await page.mouse.wheel(0, 30);
  await expect.poll(() => top(page)).toBe(-30); // it goes with the page and does not hang on
  await page.mouse.wheel(0, 870);
  await expect.poll(() => place(page)).toBe(900);
  expect(await top(page)).toBeLessThanOrEqual(-high);

  await page.mouse.wheel(0, -4);
  await expect.poll(() => place(page)).toBe(896);
  expect(await top(page)).toBeLessThanOrEqual(-high); // a finger that trembles brings nothing back
  await page.mouse.wheel(0, -56);
  await expect.poll(() => top(page)).toBe(0);
  expect(await page.locator('main').evaluate((el) => Math.round(el.getBoundingClientRect().top + scrollY))).toBe(high); // the page under it has not moved

  await page.mouse.wheel(0, 60);
  await expect.poll(() => top(page)).toBeLessThanOrEqual(-high);
  await page.mouse.wheel(0, -2000);
  await expect.poll(() => place(page)).toBe(0);
  await expect.poll(() => top(page)).toBe(0);
  await page.mouse.wheel(0, 40);
  await expect.poll(() => top(page)).toBe(-40); // at the top it belongs to the page again
});

test('near the top of the page the menu is never cut in two, and leaves no empty strip', async ({ page }) => {
  await page.goto('/home/');
  await page.mouse.move(180, 500);
  await page.mouse.wheel(0, 50);
  await expect.poll(() => top(page)).toBe(-50);
  await page.mouse.wheel(0, -20);
  await expect.poll(() => top(page)).toBe(0); // half of it was still there, and all of it comes back
  await page.mouse.wheel(0, 15);
  await expect.poll(() => place(page)).toBe(45);
  await expect.poll(() => top(page)).toBe(-45); // back in its place on the page, right above what follows

  await page.mouse.wheel(0, -20);
  await expect.poll(() => top(page)).toBe(0);
  const lowest = menu(page).evaluate((el) => new Promise<number>((done) => {
    let low = -Infinity;
    const start = performance.now();
    const look = () => {
      low = Math.max(low, el.getBoundingClientRect().top);
      if (performance.now() - start < 900) requestAnimationFrame(look);
      else done(low);
    };
    look();
  }));
  await page.mouse.wheel(0, 25);
  await expect.poll(() => place(page)).toBe(50);
  await page.mouse.wheel(0, -200); // turned back while it was leaving
  expect(await lowest).toBeLessThanOrEqual(1); // it never hung below the edge
  expect([await top(page), await place(page)]).toEqual([0, 0]);
});

test('the menu that came back stays through a change of language, of the look and of the page', async ({ page }) => {
  await page.goto('/home/');
  await halfway(page);
  await press(page, menu(page).locator('.sky-switch'));
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.theme)).toBe('dark');
  expect([await top(page), await place(page)]).toEqual([0, 840]);
  await expect(page.locator('html')).not.toHaveAttribute('data-changing');
  await press(page, menu(page).getByRole('button', { name: 'English', exact: true }));
  await page.waitForURL('**/en/home/');
  await expect.poll(async () => [await top(page), await place(page)]).toEqual([0, 840]);
  await press(page, menu(page).getByRole('link', { name: 'Community', exact: true }));
  await page.waitForURL('**/en/community/');
  await expect.poll(async () => [await top(page), await place(page)]).toEqual([0, 0]);
});

for (const letters of ['100%', '125%']) test(`what sticks to the top makes room for the menu: letters at ${letters}`, async ({ page, isMobile }) => {
  await page.goto(isMobile ? '/simulation/topic-tree/' : '/words/');
  await page.addStyleTag({ content: `:root { font-size: ${letters} } main { padding-bottom: 100vh }` }); // long enough to scroll that far
  const stuck = page.locator(isMobile ? 'main .say' : 'main .word-list h2').first();
  const own = isMobile ? 0 : 14;
  const at = () => stuck.evaluate((el) => Math.round(el.getBoundingClientRect().top));
  await stuck.waitFor();
  const start = await stuck.evaluate((el, own) => Math.round(el.getBoundingClientRect().top + scrollY - own), own);
  await page.mouse.move(180, 500);
  await page.mouse.wheel(0, start + 90);
  await expect.poll(() => place(page)).toBe(start + 90);
  expect(await at()).toBe(own);
  await page.mouse.wheel(0, -40);
  await expect.poll(() => top(page)).toBe(0);
  await expect.poll(async () => Math.abs((await at()) - (await tall(page)) - own)).toBeLessThanOrEqual(1); // right under it
  await page.mouse.wheel(0, 30);
  await expect.poll(at).toBe(own);
  await expect.poll(async () => (await top(page)) + (await tall(page))).toBeLessThanOrEqual(0); // and nothing of the menu stays behind
});

test('on a phone on its side the question bar goes with the page, and the menu does not push it', async ({ page }) => {
  await page.setViewportSize({ width: 800, height: 375 });
  await page.goto('/simulation/evaluation-table/');
  await page.getByRole('checkbox', { name: /Bài báo khoa học/ }).check();
  await page.getByRole('checkbox', { name: /Trang web cá nhân/ }).check();
  const bar = page.locator('.ask-bar').first();
  const at = () => bar.evaluate((el) => Math.round(el.getBoundingClientRect().top + scrollY));
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  const own = await at();
  await page.mouse.move(180, 300);
  await page.mouse.wheel(0, own + 100);
  await expect.poll(() => place(page)).toBe(own + 100);
  expect(await at()).toBe(own);
  await page.mouse.wheel(0, -30);
  await expect.poll(() => top(page)).toBe(0);
  expect(await at()).toBe(own);
});

test('on the way back with the keyboard, nothing in focus lies behind the menu', async ({ page }) => {
  await page.goto('/home/');
  await page.locator('footer a').first().focus();
  for (let i = 0; i < 16; i++) {
    await page.keyboard.press('Shift+Tab');
    await expect.poll(() => page.evaluate(() => {
      const { top, bottom, left, width } = document.activeElement!.getBoundingClientRect();
      const over = document.elementFromPoint(left + width / 2, Math.max(top, 0) + 2);
      return top >= 0 && bottom <= innerHeight && (!over?.closest('body > header') || Boolean(document.activeElement!.closest('body > header')));
    })).toBe(true);
  }
});

test('the keyboard brings the menu back, and while it is in there the page and the menu stay', async ({ page }) => {
  await page.goto('/home/');
  await page.mouse.move(180, 500);
  await page.mouse.wheel(0, 900);
  await expect.poll(() => place(page)).toBe(900);
  await page.locator('main a').first().evaluate((el: HTMLElement) => el.focus({ preventScroll: true }));
  await page.keyboard.press('Shift+Tab');
  await expect.poll(() => top(page)).toBe(0);
  await page.waitForTimeout(200); // the last pixel of the way
  const here = await place(page);
  expect(here).toBeGreaterThan(0); // not all the way back to the start
  for (let i = 0; i < 3; i++) await page.keyboard.press('Shift+Tab', { delay: 80 }); // as fast as a hand
  expect([await top(page), await place(page)]).toEqual([0, here]);
  await page.mouse.wheel(0, 200);
  await expect.poll(() => place(page)).toBe(here + 200);
  expect(await top(page)).toBe(0);
});

test('without motion the menu is there at once', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/home/');
  await halfway(page);
  expect(await menu(page).evaluate((el) => el.getAnimations().length)).toBe(0);
});
