import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { test } from 'node:test';
import * as english from '../../src/content/legal.en.ts';
import * as legal from '../../src/content/legal.ts';
import { NOTICE } from '../../src/lib/account-state.ts';
import { addressIn } from '../../src/lib/language.ts';
import { shownRows } from '../../src/lib/record.ts';
import type { SavedOutput } from '../../src/lib/types.ts';
import records from '../fixtures/records.json' with { type: 'json' };

const CODES = new Set(['id', 'slug', 'answer', 'tone', 'art', 'step', 'path', 'kind', 'type', 'group', 'needs', 'from', 'criterion', 'order', 'skills', 'show', 'row', 'who', 'of', 'is', 'paper', 'lesson', 'rule', 'say.who']);
/** A word that begins small and has a Vietnamese letter. Names begin with a capital, so they pass. */
const VIETNAMESE = /(?<!\p{L})(?=\p{Ll})\p{L}*[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]\p{L}*/u;

/** What an English word or sentence means in Vietnamese may be empty on the English side: `terms`, `cases` and every key that ends in Vi. */
function* compare(vi: unknown, en: unknown, at: string, key = ''): Generator<string> {
  if (typeof vi !== typeof en || Array.isArray(vi) !== Array.isArray(en)) return yield `${at}: another kind of thing`;
  if (typeof vi === 'string') {
    const text = (en as string).normalize('NFC').replace('“và”', ''); // the word itself is what one hint is about
    if (vi && !text.trim() && !/^\.(terms|cases)\..*\.vi$|Vi$/.test(at)) yield `${at}: empty`;
    if (/—/.test(text)) yield `${at}: em dash`;
    // Codes have no spaces. "kind" is a code in one place and words in another.
    if (CODES.has(key) && /^[\w:-]+$/.test(vi) && vi !== text) yield `${at}: the code ${vi} became ${text}`;
    if (VIETNAMESE.test(text) && !(vi === en && /(\.vi|Vi)(\.|$)/.test(at))) yield `${at}: ${text.match(VIETNAMESE)![0]} in "${text.slice(0, 60)}"`;
  } else if (typeof vi === 'function') {
    if (vi.length !== (en as () => void).length) yield `${at}: takes ${vi.length}, not ${(en as () => void).length}`;
    for (const args of [[1, 1, 1, 1], [2, 5, 3, 4], ['a', 'b', 'c', 'd']]) {
      let [meant, said]: unknown[] = [];
      try { [meant, said] = [vi, en].map((f) => (f as (...x: unknown[]) => unknown)(...args)); } catch { continue; } // wants something else
      const broken = (x: unknown) => /undefined|NaN|\[object/.test(String(x));
      if (typeof said === 'string' && (VIETNAMESE.test(said) || (broken(said) && !broken(meant)))) yield `${at}(${args}): "${said}"`;
    }
  } else if (vi && typeof vi === 'object') {
    const [a, b] = [Object.keys(vi), Object.keys(en as object)];
    for (const k of new Set([...a, ...b])) {
      if (!a.includes(k) || !b.includes(k)) yield `${at}.${k}: only in ${a.includes(k) ? 'Vietnamese' : 'English'}`;
      else yield* compare((vi as Record<string, unknown>)[k], (en as Record<string, unknown>)[k], `${at}.${k}`, /^\d+$/.test(k) ? key : k);
    }
  } else if (vi !== en) yield `${at}: ${vi} became ${en}`;
}

const files = readdirSync('src/content', { recursive: true, encoding: 'utf8' }).map((f) => `src/content/${f.replaceAll('\\', '/')}`).filter((f) => f.endsWith('.ts'));
// vague-words holds the words of both languages in one list.
const pairs = [['src/i18n/vi.ts', 'src/i18n/en.ts'], ...files.filter((f) => f.endsWith('.en.ts') && !f.includes('vague-words')).map((en) => [en.replace('.en.ts', '.ts'), en])] as [string, string][];
test('every file of words has an English one', () => {
  const missing = files.filter((f) => !f.endsWith('.en.ts') && !f.endsWith('lesson-type.ts') && !f.includes('vague-words') && !pairs.some(([vi]) => vi === f));
  assert.deepEqual(missing, []);
});
for (const [vi, en] of pairs) {
  test(`${en} says what the Vietnamese one says, in English`, async () => {
    const [a, b] = await Promise.all([import(`../../${vi}`), import(`../../${en}`)]);
    assert.deepEqual([...compare({ ...a }, { ...b }, '')].map((x) => x.slice(1)), []);
  });
}

test('the address of the same page in the other language', () => {
  const page = { pathname: '/Inquora_JPL/milestones/x/', search: '?step=save', hash: '#a' };
  assert.equal(addressIn('en', page, '/Inquora_JPL'), '/Inquora_JPL/en/milestones/x/?step=save#a');
  assert.equal(addressIn('vi', { ...page, pathname: '/Inquora_JPL/en/milestones/x/' }, '/Inquora_JPL'), '/Inquora_JPL/milestones/x/?step=save#a');
  assert.equal(addressIn('en', { pathname: '/', search: '', hash: '' }, ''), '/en/');
  assert.equal(addressIn('vi', { pathname: '/en/', search: '', hash: '' }, ''), '/');
  assert.equal(addressIn('en', { pathname: '/energy/', search: '', hash: '' }, ''), '/en/energy/');
});

test('scores, reflections and helpers never go to a friend, whatever the labels are called', () => {
  const saved = Object.entries(records).filter(([key]) => key.includes('saved:')).map(([, item]) => (item as { data: SavedOutput }).data);
  assert.ok(saved.length >= 6);
  for (const record of saved) {
    const own = [record.reflection, record.helpUsed, 'firstStop' in record ? record.firstStop : ''].filter((x) => x && x.length > 3);
    for (const row of shownRows(record)) {
      assert.ok(!row.own);
      for (const text of own) assert.ok(!row.text.includes(text!), `${record.kind}: ${row.label}`);
    }
  }
});

test('the day people agree to at the login is the day of the privacy page, in both languages', () => {
  const [year, month, day] = NOTICE.split('-').map(Number);
  assert.equal(legal.updated, `Cập nhật ngày ${day} tháng ${month} năm ${year}`);
  assert.equal(english.updated, `Updated on ${new Date(NOTICE).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}`);
});
