import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { CRAAP, sourceList, sources } from '../../src/content/source-detective/sources.ts';
import { aiSourcePrompt } from '../../src/lib/ai-prompt.ts';
import { doneSourceSteps, keptSteps } from '../../src/lib/lesson.ts';
import { findSaved, profiles, save, sheets } from '../../src/lib/save.ts';
import { better, readings, sheetGaps, sheetText, take } from '../../src/lib/sheet.ts';
import * as storage from '../../src/lib/storage.ts';
import type { Ratings, Score, SourceDraft } from '../../src/lib/types.ts';

const box = new Map<string, string>();
Object.defineProperty(globalThis, 'localStorage', {
  value: new Proxy(
    { getItem: (k: string) => box.get(k) ?? null, setItem: (k: string, v: string) => { box.set(k, v); }, removeItem: (k: string) => { box.delete(k); } },
    { ownKeys: () => [...box.keys()], getOwnPropertyDescriptor: () => ({ enumerable: true, configurable: true }) },
  ),
});
Object.defineProperty(globalThis, 'sessionStorage', { value: localStorage }); // one box is enough here, lib/keep.ts has its own test
beforeEach(() => box.clear());

const rate = (score: Score): Ratings => Object.fromEntries(CRAAP.map((c) => [c, score]));
const finished = (): SourceDraft => ({
  ...storage.emptySources(), firstStop: 'Google', picked: ['journal', 'website'], ratings: { journal: rate(4), website: rate(1) }, chosen: 'journal',
  why: 'Có 412 học sinh.', doubt: 'Con số 90% không có nguồn.', tradeOff: 'Chỉ một thành phố.',
  scores: { inspection: 3, 'use-of-evidence': 3, 'justified-choice': 4 }, reflection: 'Tìm tên tác giả.',
});

test('every practice source is complete, has a strong side and a weak side, and no two are equal', () => {
  for (const s of sourceList) {
    assert.deepEqual([...s.order].sort(), [...CRAAP].sort(), `${s.id} shows each line once`);
    for (const c of CRAAP) assert.ok(s.clues[c].fair[0] <= s.clues[c].fair[1], `${s.id} ${c}`);
    assert.ok(CRAAP.some((c) => s.clues[c].fair[1] >= 3) && s.strength && s.limit && s.use, s.id);
  }
  assert.equal(new Set(sourceList.map((s) => s.rank)).size, sourceList.length);
  assert.equal(better(['website', 'journal']), 'journal');
  assert.equal(better(['news', 'book']), 'book');
});

test('a third source is not taken, and putting one back clears the choice but not the ratings', () => {
  const draft = finished();
  assert.deepEqual(take(draft, 'news').picked, ['journal', 'website']);
  const back = { ...draft, ...take(draft, 'journal') };
  assert.deepEqual([back.picked, back.chosen, back.ratings.journal], [['website'], null, rate(4)]);
});

test('feedback names the lines that were read differently, and only those', () => {
  const all = readings(finished());
  assert.equal(all.length, 10);
  assert.deepEqual(all.filter((r) => !r.agrees).map((r) => `${r.id} ${r.criterion}`), ['website currency', 'website relevance']);
});

test('the sheet asks for its parts in order, and the exercise for fewer', () => {
  assert.deepEqual(sheetGaps(storage.emptySources(), 'exercise'), ['picked']);
  assert.deepEqual(sheetGaps({ ...storage.emptySources(), picked: ['journal', 'news'] }, 'lesson'), ['ratings', 'chosen', 'why', 'doubt', 'tradeOff', 'scores', 'reflection']);
  assert.deepEqual(sheetGaps(finished(), 'lesson'), []);
});

test('lesson 2 has three steps, and a student who was in the eight old ones goes on in the right one', () => {
  assert.deepEqual(storage.stepsOf('source-detective'), ['read', 'practise', 'look-back']);
  assert.equal(storage.stepsOf('question-builder').length, 6);
  box.set('inquora:progress:lesson:question-builder', JSON.stringify({ v: 1, data: { step: 'video', read: ['intro', 'video'], seconds: 60, savedId: null, completedAt: null } }));
  assert.deepEqual([storage.readLesson('question-builder').step, storage.readLesson('question-builder').read], ['concepts', ['intro']], 'the video is gone, and the reading comes next');
  box.set('inquora:progress:lesson:citation-clinic', JSON.stringify({ v: 1, data: { step: 'case-study', read: ['intro', 'concepts', 'case-study'], seconds: 60, savedId: null, completedAt: null } }));
  assert.deepEqual([storage.readLesson('citation-clinic').step, storage.readLesson('citation-clinic').read], ['concepts', ['intro', 'concepts']], 'the case study is a quiz under the concepts now');
  const at = (step: string, read: string[] = []) => {
    box.set('inquora:progress:lesson:source-detective', JSON.stringify({ v: 1, data: { step, read, seconds: 60, savedId: 'old-sheet', completedAt: '2026-12-20T09:00:00.000Z' } }));
    return storage.readLesson('source-detective');
  };
  for (const [then, now] of [['intro', 'read'], ['video', 'read'], ['concepts', 'read'], ['case-study', 'read'], ['simulation', 'practise'], ['self-assessment', 'look-back'], ['reflection', 'look-back'], ['save', 'look-back'], ['data', 'read']]) assert.equal(at(then!).step, now, then);
  assert.deepEqual(at('concepts', ['intro', 'video']).read, []);
  assert.deepEqual(at('save', ['intro', 'video', 'concepts', 'case-study']), { step: 'look-back', read: ['read'], seconds: 60, savedId: 'old-sheet', completedAt: '2026-12-20T09:00:00.000Z' });
  assert.deepEqual(at('practise', ['read']).read, ['read']);
  assert.deepEqual(keptSteps('source-detective', storage.readLesson('source-detective')), ['read', 'look-back']);
  assert.deepEqual(doneSourceSteps(storage.emptyLesson()), []);
});

test('a table that was begun in the lesson and never saved goes on in the exercise', () => {
  storage.writeSources('lesson', finished());
  assert.deepEqual(storage.readSources('exercise').value, finished());
  storage.writeLesson('source-detective', { ...storage.emptyLesson(), savedId: 'old-sheet' });
  assert.deepEqual(storage.readSources('exercise').value, storage.emptySources(), 'a saved one is in My Research already');
  storage.writeLesson('source-detective', storage.emptyLesson());
  storage.writeSources('exercise', storage.emptySources());
  assert.deepEqual(storage.readSources('exercise').value, storage.emptySources(), 'started again on purpose');
});

test('a sheet comes back as it was saved, and an edit carries over to the lesson', () => {
  storage.writeSources('lesson', finished());
  assert.deepEqual(storage.readSources('lesson').value, finished());
  const got = save(sheets, { ...finished(), ratings: { ...finished().ratings, book: rate(2) } }, 'lesson', null);
  assert.ok(got.ok);
  assert.deepEqual(findSaved(sheets, got.record.id), got.record);
  assert.deepEqual(Object.keys(got.record.ratings), ['journal', 'website'], 'only the two sources in it');
  storage.writeLesson('source-detective', { ...storage.emptyLesson(), savedId: got.record.id });
  save(sheets, { ...sheets.toDraft(got.record), why: 'Khác.' }, 'lesson', got.record.id);
  assert.equal(storage.readSources('lesson').value.why, 'Khác.');
  assert.equal(storage.listSaved().records.length, 1);
});

test('strange stored values are dropped, not trusted', () => {
  box.set('inquora:draft:sources:lesson', JSON.stringify({ v: 1, data: { picked: ['journal', 'journal', 'x', 'book', 'news'], chosen: 'news', ratings: { journal: { currency: 9, purpose: 2 }, x: {} }, why: 5 } }));
  const { picked, chosen, ratings, why } = storage.readSources('lesson').value;
  assert.deepEqual({ picked, chosen, ratings, why }, { picked: ['journal', 'book'], chosen: null, ratings: { journal: { purpose: 2 } }, why: '' });
});

test('an Inquiry Profile saved by Release 1 still opens, and is never taken for a sheet', () => {
  const choice = { id: 'a', name: { en: 'A', vi: 'A' }, phrase: { en: 'a', vi: 'a' } };
  const old = {
    id: 'old', kind: 'inquiry-profile', createdAt: '2026-12-23T10:00:00.000Z', updatedAt: '2026-12-23T10:00:00.000Z', madeIn: 'lesson', lang: 'en', firstQuestion: '',
    path: [choice, choice, choice, choice], population: 'p', context: 'c', issue: 'i', question: 'How?', checks: { specific: true, clear: false, researchable: false },
    scores: { researchability: 2 }, reflection: 'r', usefulTo: '', helpUsed: '',
  };
  box.set('inquora:saved:old', JSON.stringify({ v: 1, data: old }));
  assert.deepEqual(findSaved(profiles, 'old'), old);
  assert.equal(findSaved(sheets, 'old'), null);
});

test('the copied texts hold both sources, every rating and the reasons', () => {
  const got = save(sheets, finished(), 'lesson', null);
  assert.ok(got.ok);
  for (const text of [aiSourcePrompt(finished()), sheetText(got.record)]) {
    for (const part of [sources.journal.title, sources.website.title, 'Accuracy', '90%', 'Chỉ một thành phố.', 'giả định']) assert.ok(text.includes(part), part);
    assert.equal(text.match(/[14]\/4/g)!.length >= 10, true);
  }
  assert.ok(aiSourcePrompt(storage.emptySources()).includes('(chưa viết)'));
});
