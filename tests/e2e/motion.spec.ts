import type { Page } from '@playwright/test';
import { expect, finish, LESSON, next, SOURCES, TABLE, test, weigh } from './helpers.ts';

const KINDS = '.btn, .link:not(.inline):not(.tool .link), .link.inline, .brand, nav a, .languages [aria-pressed="false"], .icon-button, .tab, .book, .tool, .pale, label.tile, button.node, .choice, .step-button, .mtree-branch, .mtree-node, .ex-list button, .piece h3 button, .hard-word, .source-card, .rate label, .line, .letter, .field, summary';
const PLACES = ['/', '/home/', '/community/', '/simulation/', '/my-research/', `${LESSON}?step=concepts`, `${LESSON}?step=simulation`, `${LESSON}?step=self-assessment`, `${SOURCES}?step=read`, `${SOURCES}?step=look-back`, TABLE, '/simulation/question-mission/', '/simulation/report-explorer/', '/report/', '/settings/'];
/** How many things move by themselves. What is tied to the scroll stands still when the page does. */
const moving = (page: Page) => page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running' && a.timeline instanceof DocumentTimeline).length);
const sliding = (page: Page) => expect.poll(() => page.evaluate(() => document.getAnimations().some((a) => (a.effect as KeyframeEffect).pseudoElement?.startsWith('::view-transition-new')))).toBe(true);
/** Everything has come to rest. What never stops, a classmate's blink, does not count. */
const settled = async (page: Page) => {
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))); // a move that follows from a scroll starts a frame later
  await expect.poll(() => page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running' && a.timeline instanceof DocumentTimeline && a.effect!.getTiming().iterations !== Infinity).length)).toBe(0);
};

/** One visible control of every kind on the page, marked so that it can be found again. */
async function oneOfEach(page: Page) {
  await page.waitForLoadState('networkidle');
  return page.evaluate((kinds) => {
    const usable = (e: HTMLElement) => e.checkVisibility({ visibilityProperty: true }) && !e.matches('[href="#main"], :disabled, :has(:disabled)');
    const found = [...new Set(kinds.split(', ').flatMap((kind) => [...document.querySelectorAll<HTMLElement>(kind)].filter(usable).slice(0, 1)))];
    found.forEach((e, i) => (e.dataset.try = String(i)));
    return found.map((e, i) => ({ i, name: `${e.tagName}.${e.className} ${e.textContent!.trim().slice(0, 24)}` }));
  }, KINDS);
}

/** The part of two pictures that is clearly not the same. */
const changed = (page: Page, a: Buffer, b: Buffer) => page.evaluate(async (pictures) => {
  const [one, two] = await Promise.all(pictures.map(async (data) => {
    const image = await createImageBitmap(new Blob([Uint8Array.from(atob(data), (c) => c.charCodeAt(0))]));
    const pen = new OffscreenCanvas(image.width, image.height).getContext('2d')!;
    pen.drawImage(image, 0, 0);
    return pen.getImageData(0, 0, image.width, image.height).data;
  }));
  let count = 0;
  for (let i = 0; i < one!.length; i += 4) if (Math.abs(one![i]! - two![i]!) + Math.abs(one![i + 1]! - two![i + 1]!) + Math.abs(one![i + 2]! - two![i + 2]!) > 24) count++;
  return count / (one!.length / 4);
}, [a.toString('base64'), b.toString('base64')]);

for (const url of PLACES) {
  const open = async (page: Page) => {
    await page.goto(url);
    if (url === TABLE) await weigh(page);
    return oneOfEach(page);
  };

  test(`a control rises straight up at most, and never slips away from the pointer: ${url}`, async ({ page }, info) => {
    test.skip(info.project.name === 'phone', 'there is no pointer to rest on a phone');
    for (const { i, name } of await open(page)) {
      const control = page.locator(`[data-try="${i}"]`);
      await control.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await page.mouse.move(0, 0);
      await settled(page);
      const box = () => control.evaluate((e) => { const { x, y, width, height } = e.getBoundingClientRect(); return [x, y, width, height].map(Math.round); });
      const before = await box();
      const [x, y, width, height] = before as [number, number, number, number];
      await page.mouse.move(x + width / 2, y + height / 2);
      await page.waitForTimeout(500);
      const after = await box();
      expect.soft([after[0], after[2], after[3]], name).toEqual([x, width, height]);
      expect.soft(y - after[1]!, name).toBeGreaterThanOrEqual(0);
      expect.soft(y - after[1]!, name).toBeLessThanOrEqual(8);
      if (!(await control.evaluate((e) => e.matches('.btn, .link:not(.inline, .tool .link), .tool, .node, .tile, .choice, .rate label, .source-card, .mtree-branch, .mtree-node, .step-button')))) continue;
      // The lowest edge is where it would flicker: up, off the pointer, down again.
      await page.mouse.move(0, 0);
      await settled(page);
      await page.mouse.move(x + width / 2, y + height - 1.5);
      const lost = await control.evaluate((e) => new Promise<number>((done) => {
        let off = 0, seen = false;
        const start = performance.now();
        const look = (now: number) => {
          if (e.matches(':hover')) seen = true;
          else if (seen) off++;
          if (now - start < 500) requestAnimationFrame(look);
          else done(seen ? off : -1);
        };
        requestAnimationFrame(look);
      }));
      expect.soft(lost, `${name} under a pointer on its lower edge`).toBe(0);
    }
  });

  test(`pointing at a control changes what is seen: ${url}`, async ({ page }, info) => {
    test.skip(info.project.name === 'phone', 'there is no pointer to rest on a phone');
    const weak: string[] = [];
    for (const { i, name } of await open(page)) {
      const control = page.locator(`[data-try="${i}"]`);
      if (await control.evaluate((e) => e.matches('.field, [aria-current], :has(.here), [aria-pressed="true"], :has(:checked)'))) continue; // a box to write in only gets a darker edge
      await control.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await page.mouse.move(0, 0);
      await settled(page);
      const { x, y, width, height } = (await control.boundingBox())!;
      const clip = { x: Math.max(0, x - 8), y: Math.max(0, y - 8), width: width + 16, height: height + 16 };
      const before = await page.screenshot({ clip });
      await control.hover();
      await page.waitForTimeout(300);
      const seen = await changed(page, before, await page.screenshot({ clip }));
      if (seen < 0.035) weak.push(`${name}: ${(seen * 100).toFixed(1)}%`);
    }
    expect(weak).toEqual([]);
  });

  test(`a press on the very edge still counts while the control is smaller: ${url}`, async ({ page }, info) => {
    test.skip(info.project.name === 'phone', 'pressed with a mouse');
    const controls = await open(page);
    await page.evaluate(() => {
      // Only the click itself is of interest, not where it leads.
      window.addEventListener('click', (e) => { e.preventDefault(); e.stopImmediatePropagation(); (e.target as Element).closest<HTMLElement>('[data-try]')?.setAttribute('data-clicked', ''); }, { capture: true });
    });
    for (const { i, name } of controls) {
      const control = page.locator(`[data-try="${i}"]`);
      await control.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await settled(page); // the menu may be on its way back in
      const { x, y, height } = (await control.boundingBox())!;
      const edge = await control.evaluate((e) => (e.matches('.now-book') ? 14 : 2)); // that one stands at an angle
      await page.mouse.move(x + edge, y + height / 2);
      await page.mouse.down();
      await page.waitForTimeout(170);
      await page.mouse.up();
      expect.soft(await control.getAttribute('data-clicked'), name).toBe('');
    }
  });
}

test('steps slide, start at the top with the title in focus, and Back returns', async ({ page }) => {
  await page.goto(`${LESSON}?step=concepts`);
  await expect(page.getByRole('heading', { name: 'Vấn đề nghiên cứu (Research Problem)', exact: true })).toBeVisible();
  await page.evaluate(() => window.scrollTo({ top: 9999, behavior: 'instant' }));
  await next(page);
  await sliding(page);
  await settled(page);
  await expect(page.locator('h1')).toBeFocused();
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await expect(page.locator('.tab[aria-current]')).toHaveAttribute('href', '?step=simulation');
  await page.goBack();
  await expect(page.getByRole('heading', { name: 'Vấn đề nghiên cứu (Research Problem)', exact: true })).toBeVisible();
  await expect(page.locator('.tab[aria-current]')).toHaveAttribute('href', '?step=concepts');
});

test('a second press never waits for the first change to finish', async ({ page }) => {
  await page.goto(`${LESSON}?step=intro`);
  await page.addStyleTag({ content: '::view-transition-old(*), ::view-transition-new(*) { animation-duration: 60s !important; }' });
  for (const i of [1, 2, 4]) {
    await page.locator('.tab').nth(i).click();
    await expect(page.locator('.tab').nth(i)).toHaveAttribute('aria-current', 'step');
  }
});

test('presses that come faster than the page can change never load it again', async ({ page }) => {
  await page.goto(`${LESSON}?step=intro`);
  await page.locator('.tab').first().click(); // the page listens
  await page.waitForLoadState('networkidle');
  const loads: string[] = [];
  page.on('request', (r) => r.isNavigationRequest() && loads.push(r.url()));
  for (const gap of [0, 5, 15]) {
    await page.evaluate(async (gap) => {
      for (const i of [1, 2, 5, 3, 0, 4]) {
        document.querySelectorAll<HTMLElement>('.tab')[i]!.click();
        await new Promise((r) => setTimeout(r, gap));
      }
    }, gap);
    await expect(page.locator('.tab').nth(4)).toHaveAttribute('aria-current', 'step');
    await settled(page);
  }
  expect(loads).toEqual([]);
});

test('a press on what is still sliding in counts', async ({ page }, info) => {
  await page.goto(`${LESSON}?step=simulation`);
  await page.addStyleTag({ content: '::view-transition-old(*), ::view-transition-new(*) { animation-duration: 60s !important; }' });
  await page.locator('.tab').nth(3).click();
  await sliding(page);
  const tile = page.locator('.tile').nth(1);
  await tile.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const { x, y, width, height } = (await tile.boundingBox())!;
  // Straight at the place and held for a moment, the way a hand does it: locator.click() would wait for the slide to end.
  if (info.project.name === 'phone') await page.touchscreen.tap(x + width / 2, y + height / 2);
  else await page.mouse.click(x + width / 2, y + height / 2, { delay: 70 });
  await expect(tile.getByRole('radio')).toBeChecked();
});

test('the marks sit on the current item at every width', async ({ page }, info) => {
  await page.goto(`${LESSON}?step=concepts`);
  await expect(page.locator('.tab[aria-current]')).toHaveCount(1); // the lesson is there
  const off = () => page.evaluate(() => [['nav .glides, nav.glides', '.here'], ['.tabs', '[aria-current]']].map(([boxes, at]) => {
    const box = document.querySelector(boxes!)!, mark = box.querySelector<HTMLElement>(':scope > .glide')!, item = box.querySelector(at!)!.getBoundingClientRect(), outer = box.getBoundingClientRect();
    const px = (name: string) => parseFloat(getComputedStyle(mark).getPropertyValue(name));
    return Math.max(Math.abs(outer.left + px('--l') - item.left), Math.abs(outer.right - px('--e') - item.right));
  }));
  for (const width of info.project.name === 'phone' ? [320, 360, 414] : [1280, 900, 640, 1600]) {
    await page.setViewportSize({ width, height: 800 });
    await expect.poll(async () => Math.max(...(await off())), { message: `${width}` }).toBeLessThanOrEqual(1);
  }
  await page.locator('.tab').nth(3).click();
  await expect(page.locator('.tab[aria-current]')).toHaveAttribute('href', '?step=self-assessment');
  await expect.poll(async () => Math.max(...(await off()))).toBeLessThanOrEqual(1);
});

test('the whole card in the library opens its exercise', async ({ page }) => {
  await page.goto('/simulation/');
  const card = page.locator('.tool').first();
  await card.scrollIntoViewIfNeeded();
  const { x, y, width } = (await card.boundingBox())!;
  await page.mouse.click(x + width - 24, y + 24, { delay: 80 }); // the picture, far from the link
  await expect(page).toHaveURL(/\/simulation\/report-explorer\//);
});

test('the whole cover of saved work opens it', async ({ page }) => {
  await finish(page);
  await page.goto('/my-research/');
  const cover = page.locator('main .book').first();
  const box = (await cover.boundingBox())!;
  await cover.click({ position: { x: box.width / 2, y: 30 } }); // the picture, well above the words
  await expect(page.getByRole('article')).toBeVisible();
});

test('with reduced motion nothing moves, and everything still works', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/home/');
  const still = async (what: string) => expect.soft(await moving(page), what).toBe(0);
  await still('the page');
  await page.locator('.open-book .btn').first().hover();
  await still('a button');
  await page.locator('.open-book .btn').first().click();
  await expect(page.locator('.tab').first()).toBeVisible();
  await still('a lesson');
  await next(page);
  await expect(page.locator('.tab[aria-current]')).toHaveAttribute('href', '?step=concepts');
  await still('a step');
  await page.goto(`${LESSON}?step=simulation`);
  await page.locator('[data-level="0"] .node').first().click();
  await expect(page.locator('[data-level="1"] .node').first()).toBeVisible();
  await still('a branch');
});

test('the eyes of Curious look at the pointer and stay in the glass', async ({ page, isMobile }) => {
  test.skip(isMobile, 'no pointer to follow');
  await page.goto('/');
  await page.waitForTimeout(2800); // they open first
  for (const glass of ['.hero-art', 'header .brand']) {
    const lens = (await page.locator(`${glass} .glass`).boundingBox())!;
    const [mx, my] = [lens.x + lens.width / 2, lens.y + lens.height / 2];
    for (const [dx, dy] of [[-1, 0], [1, 0], [0, 1], [-1, 1], [1, 1]] as const) {
      await page.mouse.move(Math.min(1270, Math.max(4, mx + dx * 600)), Math.max(4, my + dy * 500));
      await page.waitForTimeout(350);
      const eyes = await page.locator(`${glass} .eyes circle`).evaluateAll((all) => all.map((e) => { const b = e.getBoundingClientRect(); return { x: b.x + b.width / 2, y: b.y + b.height / 2, r: b.width / 2 }; }));
      const middle = { x: (eyes[0]!.x + eyes[1]!.x) / 2 - mx, y: (eyes[0]!.y + eyes[1]!.y) / 2 - my };
      if (dx) expect(Math.sign(middle.x), `${glass} ${dx} ${dy}`).toBe(dx);
      if (dy) expect(Math.sign(middle.y), `${glass} ${dx} ${dy}`).toBe(dy);
      for (const eye of eyes) expect(Math.hypot(eye.x - mx, eye.y - my) + eye.r, `${glass} ${dx} ${dy}`).toBeLessThan(lens.width / 2);
    }
  }
});

// A finger. Playwright can only tap, so these go through the browser itself.
const finger = async (page: Page) => {
  const browser = await page.context().newCDPSession(page);
  const send = (type: 'touchStart' | 'touchMove' | 'touchEnd', touchPoints: { x: number; y: number }[]) => browser.send('Input.dispatchTouchEvent', { type, touchPoints });
  return { down: (x: number, y: number) => send('touchStart', [{ x, y }]), move: (x: number, y: number) => send('touchMove', [{ x, y }]), up: () => send('touchEnd', []) };
};
/** At rest, and nothing is showing itself because it was scrolled to. */
const calm = async (page: Page) => {
  await page.waitForTimeout(150);
  await expect.poll(() => page.locator('[data-wake], [data-finger]').evaluateAll((all) => all.map((e) => `${e.className} ${e.textContent!.slice(0, 30)}`))).toEqual([]);
  await settled(page);
};

for (const [device, width, height] of [['phone', 360, 740], ['tablet', 820, 1180]] as const) {
  for (const url of device === 'phone' ? PLACES : ['/home/', '/simulation/', '/my-research/', `${LESSON}?step=simulation`]) {
    test(`a control under a finger changes what is seen, and rests again after: ${device} ${url}`, async ({ page }, info) => {
      test.skip(info.project.name !== 'phone', 'needs a screen that is touched');
      await page.setViewportSize({ width, height });
      await page.goto(url);
      if (url === TABLE) await weigh(page);
      const { down, up } = await finger(page);
      const weak: string[] = [];
      const controls = await oneOfEach(page);
      await page.evaluate(() => window.addEventListener('click', (e) => { e.preventDefault(); e.stopImmediatePropagation(); }, { capture: true }));
      for (const { i, name } of controls) {
        const control = page.locator(`[data-try="${i}"]`);
        if (await control.evaluate((e) => e.matches('.field, [aria-current], :has(.here), [aria-pressed="true"], :has(:checked)'))) continue;
        await control.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
        await calm(page);
        const box = (await control.boundingBox())!;
        const x = Math.max(0, box.x - 8), y = Math.max(0, box.y - 8);
        const clip = { x, y, width: Math.min(width - x, box.width + 16), height: Math.min(height - y, box.height + 16) };
        const before = await page.screenshot({ clip });
        await down(box.x + box.width / 2, box.y + box.height / 2);
        await page.waitForTimeout(550);
        const seen = await changed(page, before, await page.screenshot({ clip }));
        await up();
        if (seen < 0.035) weak.push(`${name}: ${(seen * 100).toFixed(1)}%`);
      }
      expect(weak).toEqual([]);
      await calm(page);
    });
  }
}

test('a quick tap is seen, and a finger slides along the notebooks', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'needs a screen that is touched');
  await page.goto('/home/');
  const { down, move, up } = await finger(page);
  const spines = page.locator('.spine');
  await spines.first().scrollIntoViewIfNeeded();
  await calm(page);
  const at = await spines.evaluateAll((all) => all.map((e) => { const { x, y, width } = e.getBoundingClientRect(); return { x: x + width / 2, y: y + 110 }; }));
  const risen = () => spines.evaluateAll((all) => all.map((e) => parseFloat(getComputedStyle(e).translate.split(' ')[1] ?? '0') < -4));
  await down(at[0]!.x, at[0]!.y);
  for (const [i, { x }] of at.entries()) {
    await move(x, at[0]!.y);
    await expect.poll(risen).toEqual(at.map((_, n) => n === i));
  }
  await up();
  await expect.poll(risen).toEqual([false, false, false, false, false]);
  await expect(page).toHaveURL(/\/home\/$/); // a slide opens nothing
  await page.evaluate(() => window.addEventListener('click', (e) => { e.preventDefault(); e.stopImmediatePropagation(); }, { capture: true })); // or the site waits for a page that never comes
  await down(at[2]!.x, at[2]!.y);
  await up();
  await expect.poll(risen).toEqual([false, false, true, false, false]);
  await calm(page);
});

test('notebooks and cards show themselves once when they are scrolled to, and the eyes follow the finger', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'needs a screen that is touched');
  await page.goto('/home/');
  const book = page.locator('.now-book').nth(3);
  await calm(page);
  const lifted = () => book.evaluate((e) => getComputedStyle(e).getPropertyValue('--up'));
  expect(await lifted()).toBe('0px');
  await book.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await expect.poll(lifted, { intervals: [50] }).toBe('16px');
  expect(await book.evaluate((e) => e.closest('.open-books')!.querySelectorAll('.book').length)).toBeGreaterThan(1);
  await calm(page);
  expect(await lifted()).toBe('0px');

  await page.goto('/');
  await page.waitForTimeout(2800); // the eyes open first
  const { down, move, up } = await finger(page);
  const eyes = () => page.locator('.hero-art .look').first().evaluate((e) => parseFloat(e.style.translate));
  await down(10, 600);
  await expect.poll(eyes).toBeLessThan(0);
  await up();
  await calm(page);
  await down(350, 600);
  for (let y = 600; y > 300; y -= 25) await move(350, y);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(150);
  await expect.poll(eyes).toBeGreaterThan(0);
  await expect(page.locator('[data-finger]')).toHaveCount(0); // it scrolls, so it is not pointing at anything
  await up();
});

test('a card at the very edge of where cards wake shows itself once, and does not hop for ever', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'needs a screen that is touched');
  await page.goto('/simulation/');
  const card = page.locator('.tool').nth(6);
  await card.evaluate((e) => {
    e.setAttribute('data-times', '0');
    new MutationObserver(() => e.hasAttribute('data-wake') && e.setAttribute('data-times', String(Number(e.getAttribute('data-times')) + 1))).observe(e, { attributeFilter: ['data-wake'] });
    window.scrollTo({ top: e.getBoundingClientRect().bottom + scrollY - innerHeight * 0.12 - 4, behavior: 'instant' }); // rising takes it out of there
  });
  await page.waitForTimeout(4000);
  await expect(card).toHaveAttribute('data-times', '1');
});

test('nothing that shows itself makes the page wider than the phone', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'needs a screen that is touched');
  await page.setViewportSize({ width: 320, height: 740 });
  await page.addInitScript(() => {
    const look = () => {
      if (document.body && document.documentElement.scrollWidth > 320) document.documentElement.dataset.wide = `${document.documentElement.scrollWidth}`;
      requestAnimationFrame(look);
    };
    look();
  });
  for (const url of ['/', '/home/', '/community/', '/simulation/', '/my-research/']) {
    await page.goto(url);
    await page.waitForTimeout(900);
    const end = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < end; y += 400) {
      await page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), y);
      await page.waitForTimeout(130);
    }
    expect.soft(await page.evaluate(() => document.documentElement.dataset.wide), url).toBeUndefined();
  }
});

test('with reduced motion nothing shows itself', async ({ page }, info) => {
  test.skip(info.project.name !== 'phone', 'needs a screen that is touched');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/home/');
  await page.evaluate(() => new MutationObserver(() => (document.title = 'woke')).observe(document.body, { subtree: true, attributeFilter: ['data-wake'] }));
  await page.locator('.now-book').nth(3).evaluate((e) => e.scrollIntoView({ block: 'center' }));
  await page.waitForTimeout(500);
  expect(await page.title()).not.toBe('woke');
});
