import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { milestones, stageTwo } from '../../src/content/milestones.ts';
import { deviceOf, inApp, pageOf } from '../../src/lib/report.ts';

// What goes along with a report has to pass the rules of the database, or the report is refused and nobody can see why.
const rules = readFileSync(new URL('../../firebase/firestore.rules', import.meta.url), 'utf8');
const allowed = (field: string, text: string) => {
  const pattern = new RegExp(`data\\.${field}\\.matches\\('([^']+)'\\)`).exec(rules)![1]!;
  const most = Number(new RegExp(`data\\.${field}\\.size\\(\\) <= (\\d+)`).exec(rules)![1]);
  return new RegExp(`^(?:${pattern})$`).test(text) && text.length <= most;
};
const at = (address: string, folder = '') => pageOf(new URL(address, 'https://example.com'), folder);

test('the page of a report is its name and the step, and passes the rules', () => {
  const pages = ['/', '/home/', '/settings/', '/words/', '/my-research/print/', '/simulation/evidence-workspace/', ...[...milestones, ...stageTwo].flatMap(({ slug }) => [`/milestones/${slug}/`, `/milestones/${slug}/?step=self-assessment`])];
  for (const page of pages) {
    assert.equal(at(page), page);
    assert.equal(at(`/Inquora_JPL${page}`, '/Inquora_JPL'), page);
    assert.equal(at(`/Inquora_JPL/en${page}`, '/Inquora_JPL'), page);
    assert.ok(allowed('page', page), page);
  }
});

test('a reported post can be found', () => {
  const page = `/community/?post=${'0a'.repeat(16)}`;
  assert.equal(at(page), page);
  assert.ok(allowed('page', page));
});

test('nothing of the student goes along with the page', () => {
  assert.equal(at('/my-research/view/?id=3f2a9c'), '/my-research/view/');
  assert.equal(at('/community/?work=3f2a9c&step=save#w=abcdef'), '/community/?step=save');
  assert.equal(at('/community/?post=nguyen'), '/community/');
  assert.equal(at('/home/?step=Nguyễn%20An'), '/home/');
  assert.equal(at('/home/?step=a%26b%3Dc'), '/home/');
  assert.equal(at(`/${'a'.repeat(120)}/`), '');
  assert.equal(at('/Ảnh/'), '');
});

test('the device is told in a few plain words, and passes the rules', () => {
  const mobile = 'Mozilla/5.0 (Linux; Android 16; SM-A536E) AppleWebKit/537.36 (KHTML, like Gecko)';
  const phone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 19_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko)';
  const desk = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko)';
  const cases: [string, string, string | null][] = [
    [`${desk} Chrome/143.0.0.0 Safari/537.36`, 'Chrome 143, Windows, 360 x 740', null],
    [`${desk} Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0`, 'Edge 143, Windows, 360 x 740', null],
    [`${desk} coc_coc_browser/130.0 Chrome/124.0.0.0 Safari/537.36`, 'Coc Coc 130, Windows, 360 x 740', null],
    [`${mobile} SamsungBrowser/28.0 Chrome/130.0.0.0 Mobile Safari/537.36`, 'Samsung Internet 28, Android, 360 x 740', null],
    [`${phone} Version/19.1 Mobile/15E148 Safari/604.1`, 'Safari 19, iOS, 360 x 740', null],
    [`${phone} CriOS/143.0.0 Mobile/15E148 Safari/604.1`, 'Chrome 143, iOS, 360 x 740', null],
    [`${mobile} Version/4.0 Chrome/140.0.0.0 Mobile Safari/537.36 Zalo android/25`, 'Zalo, Chrome 140, Android, 360 x 740', 'Zalo'],
    [`${phone} Mobile/15E148 [FBAN/FBIOS;FBAV/500.0]`, 'Facebook, iOS, 360 x 740', 'Facebook'],
    ['something else', '360 x 740', null],
  ];
  for (const [agent, device, app] of cases) {
    assert.equal(deviceOf(agent, 360, 740), device);
    assert.equal(inApp(agent), app);
    assert.ok(allowed('device', device), device);
  }
});
