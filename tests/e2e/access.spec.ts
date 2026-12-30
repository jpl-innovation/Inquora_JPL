import AxeBuilder from '@axe-core/playwright';
import type { Locator, Page } from '@playwright/test';
import { briefPath, everything, expect, finish, finishSheet, focus, LESSON, question, seed, sideways, SOURCES, TABLE, test, weigh } from './helpers.ts';

test.describe.configure({ timeout: 90_000 }); // one test here checks up to nine pages

const PAGES = ['/', '/home/', '/community/', '/simulation/', '/simulation/topic-tree/', '/simulation/evaluation-table/', '/my-research/', '/simulation/evidence-workspace/', '/simulation/citation-builder/', '/simulation/brief-editor/', '/no-such-page/'];
const steps = (lesson: string) => ['intro', 'concepts', 'case-study', 'simulation', 'self-assessment', 'reflection', 'save'].map((s) => `${lesson}?step=${s}`);
const STEPS = steps(LESSON);
const path = (slug: string, names: string[]) => names.map((s) => `/milestones/${slug}/?step=${s}`);
const SOURCE_STEPS = path('source-detective', ['read', 'practise', 'look-back']);
const NEW: Record<string, string[]> = {
  'The Evidence Challenge': steps('/milestones/evidence-challenge/'),
  'The Citation Clinic': steps('/milestones/citation-clinic/'),
  'The Knowledge Brief': steps('/milestones/knowledge-brief/'),
  'Research Report': path('research-report', ['lessons', 'read-report', 'ask', 'literature', 'method', 'data', 'write', 'finish']),
  'Research Poster': path('research-poster', ['lessons', 'read-poster', 'findings', 'chart', 'design', 'present', 'finish']),
  'words, report and settings': ['/words/', '/report/', '/settings/', '/privacy/'],
  'saved work': [...['evidence-argument', 'citation-record', 'knowledge-brief', 'research-project'].map((id) => `/my-research/view/?id=${id}`), '/my-research/', '/community/?work=evidence-argument', '/home/'],
};

const TAPPED = 'button:visible, a:visible, summary:visible, input:not([type=radio]):not([type=checkbox]):visible, textarea:visible, select:visible, .rate label:visible, .tile:visible, .choice:visible';
const tooSmall = (all: Element[]) =>
  all.map((el) => ({ el, height: (el.closest('.word-list dl > div') ?? el).getBoundingClientRect().height })) // there the whole entry can be pressed (words.spec.ts)
    .filter(({ el, height }) => el.getAttribute('href') !== '#main' && !el.matches('p .inline, li .inline') && height < 43.5).map(({ el, height }) => `${el.textContent} ${height}`);

async function check(page: Page, where: string) {
  await expect(page.locator('h1')).toBeVisible(); // a lesson is drawn by its script
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect.soft(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`), where).toEqual([]);
  expect.soft(await sideways(page), `${where} scrolls sideways`).toBe(0);
}

test('axe finds nothing on any page', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const url of PAGES) {
    await page.goto(url);
    await check(page, url);
  }
});

for (const [name, urls] of [['The Question Builder', STEPS], ['The Source Detective', SOURCE_STEPS]] as const) {
  test(`axe finds nothing on any step before work is done: ${name}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const url of urls) {
      await page.goto(url);
      await check(page, url);
    }
  });
}

for (const [name, urls] of Object.entries(NEW)) {
  for (const full of name === 'saved work' ? [true] : [false, true]) {
    test(`axe finds nothing, ${full ? 'with finished work' : 'before work is done'}: ${name}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      if (full) await seed(page, everything);
      for (const url of urls) {
        await page.goto(url);
        await expect(page.locator('h1')).toBeVisible();
        await check(page, url);
      }
    });
  }
  test(`nothing new scrolls sideways or is hard to tap: ${name}`, async ({ page }, info) => {
    await seed(page, everything);
    for (const url of urls) {
      await page.goto(url);
      await expect(page.locator('h1')).toBeVisible();
      expect.soft(await page.locator(TAPPED).evaluateAll(tooSmall), url).toEqual([]);
      if (info.project.name === 'phone') continue; // the widths are set here
      for (const width of [320, 414, 768, 980, 1920]) {
        await page.setViewportSize({ width, height: 800 });
        expect.soft(await sideways(page), `${url} at ${width}`).toBe(0);
      }
      await page.setViewportSize({ width: 1280, height: 800 });
    }
  });
}

test('axe finds nothing while sources are weighed', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(SOURCE_STEPS[2]!);
  for (const answer of await page.locator('main details > summary').all()) await answer.click();
  await check(page, 'look back, every answer open');
  await page.goto(TABLE);
  await weigh(page);
  await check(page, 'weighed');
  await page.getByRole('button', { name: 'Xem INQUORA đọc thế nào' }).click();
  await page.getByText(/chỗ giống nhau/).click();
  await check(page, 'INQUORA’s reading');
});

test('axe finds nothing once two sources are weighed, or in the sheet', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await finishSheet(page);
  for (const url of [TABLE, '/my-research/', '/home/', '/simulation/']) {
    await page.goto(url);
    await check(page, `${url} finished`);
  }
  await page.goto('/my-research/');
  await page.locator('main a:has(h3)').click();
  await expect(page.getByRole('article').first()).toBeVisible();
  await expect(page).toHaveTitle(/INQUORA/);
  await check(page, 'sheet');
  await page.getByRole('button', { name: 'Sửa', exact: true }).click();
  await check(page, 'edit sheet');
});

test('axe finds nothing once the work is done', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await finish(page);
  for (const url of [...STEPS.slice(3), '/my-research/', '/home/']) {
    await page.goto(url);
    await check(page, `${url} finished`);
  }
});

test('axe finds nothing in the profile, its dialog or its edit form', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await finish(page);
  await page.goto('/my-research/');
  await page.locator('main a:has(h3)').click();
  await expect(page.getByRole('article').first()).toBeVisible();
  await expect(page).toHaveTitle(/INQUORA/);
  await check(page, 'profile');
  await page.getByRole('button', { name: 'Xóa', exact: true }).click();
  await check(page, 'delete dialog');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Sửa', exact: true }).click();
  await check(page, 'edit');
});

for (const [name, urls] of [['pages', PAGES], ['steps', STEPS.slice(0, 4)], ['source steps', SOURCE_STEPS], ['finished work', []], ['finished sheet', []]] as const) {
  test(`nothing scrolls sideways from 320 to 1920 pixels wide: ${name}`, async ({ page }, info) => {
    test.skip(info.project.name === 'phone', 'the widths are set here');
    const list: string[] = [...urls];
    if (!list.length) {
      await (name === 'finished work' ? finish : finishSheet)(page);
      list.push(...(name === 'finished work' ? STEPS.slice(3) : [TABLE]), (await page.getByRole('link', { name: /^Xem (Inquiry|Source)/ }).getAttribute('href'))!);
    }
    for (const url of list) {
      await page.goto(url);
      for (const width of [320, 360, 414, 640, 768, 899, 980, 1024, 1280, 1920]) {
        await page.setViewportSize({ width, height: 800 });
        expect.soft(await sideways(page), `${url} at ${width}`).toBe(0);
      }
    }
  });
}

test('the big glass never touches the words beside it', async ({ page }, info) => {
  test.skip(info.project.name === 'phone', 'the widths are set here');
  await page.emulateMedia({ reducedMotion: 'reduce' }); // measured where the words stand, not on their way there
  await page.goto('/');
  for (const [width, height] of [[320, 640], [414, 800], [768, 1024], [899, 800], [900, 700], [1024, 700], [1280, 800], [1440, 1200], [1920, 1000], [2560, 1300]] as const) {
    await page.setViewportSize({ width, height });
    const touching = await page.evaluate(() => {
      const lens = document.querySelector<SVGPathElement>('.hero .lens')!;
      const line = lens.getBoundingClientRect(); // the middle of the stroke, so add half its width
      const half = (Number(lens.getAttribute('stroke-width')) * lens.getScreenCTM()!.a) / 2;
      const mark = { left: line.left - half, right: line.right + half, top: line.top - half, bottom: line.bottom + half };
      const words = [...document.querySelectorAll('.hero h1 span, .hero p, .hero a')].map((e) => {
        const range = document.createRange();
        range.selectNodeContents(e);
        return { text: e.textContent, box: range.getBoundingClientRect() };
      });
      return words.filter(({ box }) => box.right > mark.left && box.left < mark.right && box.bottom > mark.top && box.top < mark.bottom).map((w) => w.text);
    });
    expect.soft(touching, `${width} by ${height}`).toEqual([]);
  }
});

test('the whole lesson works with the keyboard alone', async ({ page }) => {
  await page.goto('/');
  await expect(question(page)).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.locator('a[href="#main"]')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();

  /** Tabs to something, then checks that the focus can be seen and is not under another part of the page. */
  const tabTo = async (what: Locator) => {
    for (let i = 0; i < 40; i++) {
      await page.keyboard.press('Tab');
      if (await what.evaluate((el) => el === document.activeElement, null, { timeout: 1000 }).catch(() => false)) break;
    }
    await expect(what).toBeFocused();
    const seen = await what.evaluate((el) => {
      const { outlineStyle, outlineWidth } = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return { outline: outlineStyle !== 'none' && parseFloat(outlineWidth) >= 2, clear: el.contains(top) || !!top?.contains(el) };
    });
    expect(seen).toEqual({ outline: true, clear: true });
  };
  const press = async (what: Locator, key = 'Enter') => {
    await tabTo(what);
    await page.keyboard.press(key);
  };
  const go = page.getByRole('button', { name: 'Tiếp tục', exact: true });

  await press(page.getByRole('link', { name: 'Xem các bài học' }));
  await expect(page).toHaveURL(/\/home\/$/);
  await press(page.getByRole('link', { name: 'Bắt đầu The Question Builder' }));
  await expect(page).toHaveURL(/step=intro/);
  await tabTo(page.getByLabel('Bạn đang tò mò điều gì?'));
  await page.keyboard.type('Is my phone bad for me?');
  for (const step of ['concepts', 'case-study']) {
    await press(go);
    await expect(page).toHaveURL(new RegExp(`step=${step}`));
    await expect(page.locator('h1')).toBeFocused();
  }
  await press(page.getByRole('checkbox', { name: 'Specific issue' }), 'Space');
  await expect(question(page)).not.toHaveAttribute('data-level', '0');
  await press(go);

  for (const [level, name] of [[0, 'Social media'], [1, 'sleep'], [2, 'use before bedtime'], [3, 'sleep quality']] as const) {
    await press(page.locator(`[data-level="${level}"]`).getByRole('button', { name }));
    await expect(page.locator(`[data-level="${level}"] [aria-pressed="true"]`)).toContainText(name);
  }
  await tabTo(page.getByLabel('Population'));
  await page.keyboard.type('Grade 10 students');
  await tabTo(page.getByLabel('Context'));
  await page.keyboard.type('in Term 1');
  await expect(question(page)).toHaveText(/Grade.10 students in Term.1/);
  await press(page.getByRole('button', { name: /^Dùng:/ }));
  await expect(page.getByLabel('Specific issue')).toBeFocused();
  await press(page.getByRole('button', { name: 'Bắt đầu từ câu gợi ý' }), 'Space');
  await expect(page.getByLabel('Research question của bạn')).toBeFocused();
  await press(go);

  for (const group of ['Topic Specificity', 'Researchability', 'Question Clarity']) {
    const choices = page.getByRole('group', { name: group }).getByRole('radio');
    await press(choices.first(), 'Space');
    await page.keyboard.press('ArrowDown');
    await expect(choices.nth(1)).toBeChecked();
  }
  await press(go);
  await tabTo(page.getByLabel('Điều gì đã thay đổi?'));
  await page.keyboard.type('It is about one habit now.');
  await press(go);
  await press(page.getByRole('button', { name: 'Lưu vào My Research' }));
  await expect(page.getByText('Đã lưu Inquiry Profile.')).toBeVisible();
  await press(page.getByRole('link', { name: 'Xem Inquiry Profile' }));
  await expect(page.getByRole('article')).toContainText('Grade 10 students in Term 1');
});

test('typing a branch keeps the keyboard in the tree', async ({ page }) => {
  await page.goto('/simulation/topic-tree/');
  await page.locator('[data-level="0"]').getByRole('button', { name: 'Tự viết' }).click();
  await expect(page.locator('[data-level="0"] input')).toBeFocused();
  await page.keyboard.type('chess');
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-level="1"] input')).toBeFocused();
});

test('with reduced motion the change is instant and complete', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(`${LESSON}?step=simulation`);
  await briefPath(page);
  await focus(page);
  await expect(page.locator('.room.chart')).toBeVisible();
  expect(await page.locator('.seat').first().evaluate((el) => getComputedStyle(el).transitionDuration)).toMatch(/^0s/);
  await expect(page.locator('.axes')).toHaveCSS('opacity', '1');
});

test('the class sits still until something changes', async ({ page }) => {
  await page.goto('/', { waitUntil: 'commit' });
  const moving = () => page.evaluate(() => document.getAnimations().filter((a) => a.effect instanceof KeyframeEffect && a.effect.target?.closest('.room')).length);
  await expect(page.locator('.seat').first()).toBeAttached();
  expect(await moving()).toBe(0);
  await expect(question(page)).toBeVisible();
  expect(await moving()).toBe(0);
  await page.locator('[data-level="1"]').getByRole('button', { name: 'sleep' }).click();
  await page.locator('[data-level="2"]').getByRole('button', { name: 'use before bedtime' }).click();
  await expect.poll(moving).toBeGreaterThan(0);
});

test('tap targets are at least 44 pixels high', async ({ page }) => {
  for (const url of ['/', '/home/', `${LESSON}?step=simulation`, `${LESSON}?step=self-assessment`, `${SOURCES}?step=read`, TABLE, '/my-research/']) {
    await page.goto(url);
    await page.waitForLoadState('networkidle');
    if (url === TABLE) await weigh(page);
    expect.soft(await page.locator(TAPPED).evaluateAll(tooSmall), url).toEqual([]);
  }
});

test('Vietnamese is drawn with our own fonts in headings and in text', async ({ page, context }) => {
  await page.goto('/home/');
  await page.waitForFunction(() => Object.keys(document.querySelector('main')!).some((key) => key.startsWith('__reactProps'))); // or React draws the page again without these two
  await page.evaluate(async () => {
    for (const tag of ['h2', 'p']) {
      const el = document.createElement(tag);
      el.id = `sample-${tag}`;
      el.textContent = 'Nghiên cứu khoa học, dữ liệu';
      document.querySelector('main')!.append(el);
    }
    await document.fonts.ready;
    await new Promise((r) => setTimeout(r, 400));
  });
  const cdp = await context.newCDPSession(page);
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');
  const { root } = await cdp.send('DOM.getDocument');
  for (const [tag, family] of [['h2', 'Bricolage'], ['p', 'Vietnam']] as const) {
    const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: `#sample-${tag}` });
    const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
    expect(fonts.map((f) => f.familyName).join()).toContain(family);
    expect(fonts.every((f) => f.isCustomFont), JSON.stringify(fonts)).toBe(true);
  }
});

for (const [name, make] of [['Inquiry Profile', finish], ['Source Evaluation Sheet', finishSheet]] as const) {
  test(`the printed page is the student's work only: ${name}`, async ({ page }) => {
    await make(page);
    await page.getByRole('link', { name: `Xem ${name}` }).click();
    await expect(page.getByRole('article')).toBeVisible();
    await page.emulateMedia({ media: 'print' });
    await expect(page.locator('header')).toBeHidden();
    await expect(page.getByRole('button', { name: 'Sửa', exact: true })).toBeHidden();
    await expect(page.getByText('Nhận xét của thầy cô')).toBeVisible();
  });
}
