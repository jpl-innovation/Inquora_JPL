import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { topics } from '../../src/content/question-builder/topics.ts';
import { aiPrompt } from '../../src/lib/ai-prompt.ts';
import { classAsks, readyCount } from '../../src/lib/class.ts';
import { choose, isFull, optionsAt, typed } from '../../src/lib/path.ts';
import { isSaved, missing, profileText, toProfile } from '../../src/lib/profile.ts';
import { ask, hints, plain } from '../../src/lib/question.ts';
import * as storage from '../../src/lib/storage.ts';
import type { Path, QuestionDraft } from '../../src/lib/types.ts';

// A stand-in for the browser's storage, with a switch to make it fail.
let fail: '' | 'full' | 'blocked' = '';
const box = new Map<string, string>();
const fake = {
  getItem: (k: string) => { if (fail === 'blocked') throw new DOMException('no', 'SecurityError'); return box.get(k) ?? null; },
  setItem: (k: string, v: string) => { if (fail) throw new DOMException('no', fail === 'full' ? 'QuotaExceededError' : 'SecurityError'); box.set(k, v); },
  removeItem: (k: string) => { box.delete(k); },
};
Object.defineProperty(globalThis, 'localStorage', {
  value: new Proxy(fake, { ownKeys: () => [...box.keys()], getOwnPropertyDescriptor: () => ({ enumerable: true, configurable: true }) }),
});
Object.defineProperty(globalThis, 'sessionStorage', { value: localStorage }); // one box is enough here, lib/keep.ts has its own test
beforeEach(() => { box.clear(); fail = ''; });

const walk = (...ids: string[]) => ids.reduce<Path>((path, id, level) => choose(topics, path, level, optionsAt(topics, path, level).find((x) => x.id === id)!), []);
const brief = () => walk('social-media', 'sleep', 'before-bed', 'sleep-quality');
const finished = (): QuestionDraft => ({
  ...storage.emptyDraft(), path: brief(), population: 'high school students', context: 'at my school', issue: 'x', question: 'How is it?',
  scores: { 'topic-specificity': 3, researchability: 2, 'question-clarity': 4 }, reflection: 'Rõ hơn.',
});

test('the worked example from the plan comes out word for word', () => {
  const q = plain(ask({ path: brief(), population: 'high school students', context: '' }, 'en', topics));
  assert.equal(q, 'How is time spent on social media before bedtime related to sleep quality among high school students?');
});

test('every starter topic has three levels below it, with real alternatives', () => {
  assert.equal(topics.length, 4);
  for (const topic of topics) {
    assert.ok(topic.areas.length >= 2);
    assert.equal(topic.asks.length, 4);
    for (const area of topic.areas) {
      assert.ok(area.factors.length >= 2 && area.outcomes.length >= 2, area.id);
      for (const list of [area.factors, area.outcomes]) assert.equal(new Set(list.map((x) => x.id)).size, list.length);
    }
  }
});

test('changing a branch keeps later choices only when they still fit', () => {
  const path = brief();
  const pick = (level: number, id: string) => choose(topics, path, level, optionsAt(topics, path, level).find((x) => x.id === id)!);
  assert.deepEqual(pick(2, 'notifications').map((c) => c!.id), ['social-media', 'sleep', 'notifications', 'sleep-quality'], 'the result still fits');
  assert.deepEqual(pick(1, 'friendships').map((c) => c!.id), ['social-media', 'friendships']);
  assert.deepEqual(pick(0, 'food-waste').map((c) => c!.id), ['food-waste']);
  const shared = walk('social-media', 'sleep', 'total-time', 'tired');
  assert.deepEqual(choose(topics, shared, 1, topics[0]!.areas[1]!).map((c) => c!.id), ['social-media', 'study-focus', 'total-time'], 'both areas offer total time');
  assert.equal(path.length, 4, 'the old path is not changed');
});

test('typed topics work at every level, in both languages', () => {
  let path: Path = [];
  ['chơi game', 'game và việc học', 'số giờ chơi mỗi tối', 'điểm môn Toán'].forEach((text, i) => { path = choose(topics, path, i, typed(`  ${text} `)); });
  assert.ok(isFull(path));
  assert.deepEqual(optionsAt(topics, path, 1), []);
  const focus = { path, population: 'học sinh lớp 11', context: 'học kỳ một' };
  assert.equal(plain(ask(focus, 'vi', topics)), 'Số giờ chơi mỗi tối liên quan thế nào đến điểm môn Toán của học sinh lớp 11 trong học kỳ một?');
  assert.equal(readyCount(classAsks(focus, topics)), 4);
});

test('the class gets ready one group at a time, and vague words do not count', () => {
  const n = (path: Path, population = '', context = '') => readyCount(classAsks({ path, population, context }, topics));
  assert.equal(n([]), 0);
  assert.equal(n(walk('social-media', 'sleep')), 0);
  assert.equal(n(walk('social-media', 'sleep', 'before-bed')), 1);
  assert.equal(n(brief()), 2);
  assert.equal(n(brief(), 'Students'), 2, 'students could be anyone');
  assert.equal(n(brief(), '   '), 2, 'spaces are not an answer');
  assert.equal(n(brief(), 'Grade 10 students', 'nowadays'), 3);
  assert.equal(n(brief(), 'Grade 10 students', 'in exam weeks'), 4);
});

test('notes on a finished question point at the right words', () => {
  const ids = (q: string) => hints(q).map((h) => h.id);
  assert.deepEqual(ids('How is time spent on social media before bedtime related to sleep quality among high school students?'), []);
  assert.deepEqual(ids('Is social media bad?'), ['vague', 'yes-no']);
  assert.deepEqual(ids('Mạng xã hội có xấu không?'), ['vague', 'yes-no']);
  assert.deepEqual(ids('Mạng xã hội ảnh hưởng đến giấc ngủ của học sinh lớp 10 như thế nào'), ['cause', 'no-mark']);
  assert.deepEqual(ids('Áp lực thi tốt nghiệp liên quan thế nào đến giấc ngủ?'), [], 'tốt nghiệp is not “tốt”');
  assert.deepEqual(ids('  '), []);
});

test('a draft comes back as it was, and older or broken ones do not crash', () => {
  storage.writeDraft('lesson', finished());
  assert.deepEqual(storage.readDraft('lesson'), { value: finished(), blocked: false });
  assert.deepEqual(storage.readDraft('exercise').value, storage.emptyDraft(), 'the exercise has its own draft');
  box.set('inquora:draft:question:lesson', JSON.stringify({ v: 1, data: { question: 'Cũ', path: [{ id: 1 }], scores: { researchability: 9 } } }));
  assert.deepEqual(storage.readDraft('lesson').value, { ...storage.emptyDraft(), lang: 'en', question: 'Cũ' });
  box.set('inquora:draft:question:lesson', '{broken');
  assert.deepEqual(storage.readDraft('lesson').value, storage.emptyDraft());
  assert.equal(box.get('inquora:damaged:draft:question:lesson'), '{broken', 'a copy is put aside');
});

test('one damaged saved record does not hide the others', () => {
  const record = toProfile(finished(), 'lesson', null);
  assert.deepEqual(storage.writeSaved(record), { ok: true });
  box.set('inquora:saved:bad', 'nonsense');
  box.set('inquora:saved:future', JSON.stringify({ v: 2, data: {} }));
  const list = storage.listSaved();
  assert.deepEqual(list.records, [record]);
  assert.equal(list.damaged, 2);
  assert.ok(box.has('inquora:saved:bad'), 'and it is kept');
  assert.deepEqual(storage.readSaved('none'), { ok: true, value: null });
});

test('a failed write says why', () => {
  fail = 'full';
  assert.deepEqual(storage.writeDraft('lesson', finished()), { ok: false, why: 'full' });
  fail = 'blocked';
  assert.deepEqual(storage.writeDraft('lesson', finished()), { ok: false, why: 'blocked' });
  assert.equal(storage.readDraft('lesson').blocked, true);
});

test('saving again edits the same record', () => {
  const first = toProfile(finished(), 'lesson', null);
  const second = toProfile({ ...finished(), question: 'New?' }, 'lesson', first);
  assert.equal(second.id, first.id);
  assert.equal(second.createdAt, first.createdAt);
  assert.ok(isSaved(finished(), first));
  assert.ok(!isSaved(finished(), second));
});

test('the lesson asks for scores and a reflection, the exercise does not', () => {
  const draft = { ...finished(), scores: {}, reflection: ' ' };
  assert.deepEqual(missing(draft, 'lesson'), ['scores', 'reflection']);
  assert.deepEqual(missing(draft, 'exercise'), []);
  assert.deepEqual(missing(storage.emptyDraft(), 'exercise'), ['path', 'population', 'context', 'issue', 'question']);
});

test('the copied texts hold the latest work and the whole rubric', () => {
  const prompt = aiPrompt(finished());
  for (const part of ['time on social media before bedtime', 'high school students', 'at my school', 'How is it?', 'Độ cụ thể của chủ đề', 'Khả năng nghiên cứu', 'Độ rõ ràng của câu hỏi']) assert.ok(prompt.includes(part), part);
  assert.equal(prompt.match(/ {2}[1-4] (Needs Improvement|Developing|Proficient|Excellent): ./g)?.length, 12);
  assert.ok(profileText(toProfile(finished(), 'lesson', null)).includes('Độ cụ thể của chủ đề: 3/4'));
});
