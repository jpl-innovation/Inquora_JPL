import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { communities } from '../../src/content/communities.ts';
import { CONTACT, LINKS, OPEN } from '../../src/lib/forum.ts';

// The page and the database have to agree, or a student is refused without knowing why.
const rules = readFileSync(new URL('../../firebase/firestore.rules', import.meta.url), 'utf8');

test('Community is open or closed in both places', () => {
  assert.equal(/function isForumOpen\(\) \{ return (true|false); \}/.exec(rules)![1], String(OPEN));
});
test('the rules know every community', () => {
  assert.deepEqual(/community in \[([^\]]+)\]/.exec(rules)![1]!.match(/[a-z]+/g), communities.map(({ id }) => id));
});
test('the page finds the same contact details as the rules', () => {
  const [, theirs] = /!it\.matches\('\(\?is\)\.\*\((.+)\)\.\*'\)/.exec(rules)!;
  assert.equal(theirs, CONTACT.source.replaceAll('\\/', '/'));
  for (const bad of ['https://a.b', 'xem www.abc', 'zalo 0912 345 678', '0912.345.678', 'an@gmail.com', 'vào abc.com nhé', 'Facebook.com/an']) assert.ok(CONTACT.test(bad), bad);
  for (const good of ['Từ 2019 đến 2023, 24 bạn', 'Điểm 7,7 và 6,4. Tại sao?', 'Hỏi 120 bạn: 45% đồng ý', 'p < 0.05', 'Mình đọc xong.Còn bạn?']) assert.ok(!CONTACT.test(good), good);
});
test('only pages of a person on LinkedIn and Facebook are taken', () => {
  for (const site of ['linkedin', 'facebook'] as const) {
    const [, theirs] = new RegExp(`data\\.${site}\\.matches\\('([^']+)'\\)`).exec(rules)!;
    assert.equal(`^${theirs}$`, LINKS[site].source.replaceAll('\\/', '/'));
    assert.ok(LINKS[site].test(''));
  }
  assert.ok(LINKS.linkedin.test('https://www.linkedin.com/in/may-nguyen'));
  assert.ok(LINKS.facebook.test('https://www.facebook.com/may.nguyen'));
  for (const bad of ['javascript:alert(1)', 'https://www.linkedin.com.evil.vn/in/a', 'http://www.linkedin.com/in/abc', 'https://www.facebook.com/a?b=c&d']) assert.ok(!LINKS.linkedin.test(bad) && !LINKS.facebook.test(bad), bad);
});
