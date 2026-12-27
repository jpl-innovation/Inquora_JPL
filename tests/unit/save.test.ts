import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { topics } from '../../src/content/question-builder/topics.ts';
import { classAsks, classes, nextHint, readyCount } from '../../src/lib/class.ts';
import { doneSteps, stepOf } from '../../src/lib/lesson.ts';
import { choose, optionsAt, typed } from '../../src/lib/path.ts';
import { toDraftAgain } from '../../src/lib/profile.ts';
import { profiles, findSaved, openAgain, save as saveAny, saveProfile, works } from '../../src/lib/save.ts';
import * as storage from '../../src/lib/storage.ts';
import type { InquiryProfile, Path, QuestionDraft, WorkDraft, Worksheet } from '../../src/lib/types.ts';
import { finished as samples, record } from '../samples.ts';

const box = new Map<string, string>();
let full = false;
Object.defineProperty(globalThis, 'localStorage', {
  value: new Proxy(
    {
      getItem: (k: string) => box.get(k) ?? null,
      setItem: (k: string, v: string) => { if (full) throw new DOMException('no', 'QuotaExceededError'); box.set(k, v); },
      removeItem: (k: string) => { box.delete(k); },
    },
    { ownKeys: () => [...box.keys()], getOwnPropertyDescriptor: () => ({ enumerable: true, configurable: true }) },
  ),
});
Object.defineProperty(globalThis, 'sessionStorage', { value: localStorage }); // one box is enough here, lib/keep.ts has its own test
beforeEach(() => { box.clear(); full = false; });

const path = [0, 1, 2, 3].reduce<Path>((p, level) => choose(topics, p, level, optionsAt(topics, p, level)[0]!), []);
const finished: QuestionDraft = {
  ...storage.emptyDraft(), path, population: 'Grade 10 students', context: 'at my school', issue: 'x', question: 'How is it?',
  scores: { 'topic-specificity': 3, researchability: 2, 'question-clarity': 4 }, reflection: 'Rõ hơn.',
};
const save = (draft: QuestionDraft, id: string | null): InquiryProfile => {
  const got = saveProfile(draft, 'lesson', id);
  assert.ok(got.ok);
  return got.record;
};

test('saving again edits the same record', () => {
  const first = save(finished, null);
  const second = save({ ...finished, question: 'How is that?' }, first.id);
  assert.equal(second.id, first.id);
  assert.equal(second.createdAt, first.createdAt);
  assert.equal(storage.listSaved().records.length, 1);
});

test('saving after the record was deleted makes a new one', () => {
  const first = save(finished, null);
  storage.deleteSaved(first.id);
  assert.notEqual(save(finished, first.id).id, first.id);
});

test('a failed save says why and leaves the old record alone', () => {
  const first = save(finished, null);
  full = true;
  assert.deepEqual(saveProfile({ ...finished, question: 'New?' }, 'lesson', first.id), { ok: false, why: 'full' });
  assert.equal(findSaved(profiles, first.id)?.question, 'How is it?');
});

test('an edit in My Research carries over to a lesson that has nothing newer', () => {
  const record = save(finished, null);
  storage.writeDraft('lesson', finished);
  storage.writeLesson('question-builder', { ...storage.emptyLesson(), savedId: record.id });
  save({ ...toDraftAgain(record), question: 'Edited?' }, record.id);
  assert.equal(storage.readDraft('lesson').value.question, 'Edited?');
  assert.equal(storage.readLesson('question-builder').savedId, record.id);
});

test('an edit in My Research never replaces newer work in the lesson', () => {
  const record = save(finished, null);
  storage.writeDraft('lesson', { ...finished, question: 'Something newer?' });
  storage.writeLesson('question-builder', { ...storage.emptyLesson(), savedId: record.id });
  save({ ...toDraftAgain(record), question: 'Edited?' }, record.id);
  assert.equal(storage.readDraft('lesson').value.question, 'Something newer?');
  assert.equal(storage.readLesson('question-builder').savedId, null, 'the two are separate questions now');
});

test('a step counts as done when its work is there', () => {
  const lesson = { ...storage.emptyLesson(), read: ['intro' as const] };
  assert.deepEqual(doneSteps(lesson, storage.emptyDraft()), ['intro']);
  assert.deepEqual(doneSteps(lesson, finished), ['intro', 'simulation', 'self-assessment', 'reflection']);
  assert.ok(doneSteps({ ...lesson, completedAt: '2026-12-23' }, finished).includes('save'));
  assert.equal(stepOf('scores'), 'self-assessment');
  assert.equal(stepOf('issue'), 'simulation');
});

test('the hint always names the next thing to do', () => {
  const hints: string[] = [];
  for (let n = 0; n <= 4; n++) {
    const focus = { path: path.slice(0, n) as Path, population: '', context: '' };
    hints.push(nextHint(focus, classAsks(focus, topics)));
  }
  assert.equal(new Set(hints).size, 5, hints.join(' | '));
  const vague = { path: [typed('games'), typed('school'), typed('bad things'), typed('grades')] as Path, population: 'people', context: 'x' };
  assert.ok(readyCount(classAsks(vague, topics)) < 4);
  assert.ok(nextHint(vague, classAsks(vague, topics)));
});

test('the made-up classes have 40 answers each and disagree with one another', () => {
  assert.equal(classes.length, 3);
  for (const { points } of classes) {
    assert.equal(points.length, 40);
    for (const [x, y] of points) assert.ok(x >= 0 && x <= 1 && y >= 0 && y <= 1);
  }
  assert.equal(new Set(classes.map((c) => Math.sign(c.slope))).size, 3);
});

test('a saved project goes back on the desk, but never over unsaved work', () => {
  const work = works['research-project'];
  const first = record('research-project', 'one');
  storage.writeSaved(first);
  assert.equal(openAgain(first), true);
  assert.equal(storage.readExercise('research-project').savedId, 'one');
  assert.equal(work.read('exercise').value.texts.question, first.texts.question);

  work.write('exercise', { ...work.toDraft(first), reflection: 'mới viết' });
  assert.equal(openAgain(first), true); // the same project: what is newer stays
  assert.equal(work.read('exercise').value.reflection, 'mới viết');

  const second = { ...record('research-project', 'two'), reflection: 'hai' };
  assert.equal(openAgain(second), false);
  assert.equal(work.read('exercise').value.reflection, 'mới viết');
  assert.equal(openAgain(second, true), true);
  assert.equal(work.read('exercise').value.reflection, 'hai');
});

test('saving again keeps how the work read before, ten times at most', () => {
  const work = works['evidence-argument'];
  let id: string | null = null;
  for (let i = 0; i < 13; i++) {
    const got: ReturnType<typeof saveAny<WorkDraft, Worksheet, string>> = saveAny(work, { ...samples['evidence-argument'], texts: { ...samples['evidence-argument'].texts, claim: `Claim ${i}` } }, 'lesson', id);
    assert.ok(got.ok);
    id = got.record.id;
  }
  const kept = storage.readVersions(id!);
  assert.equal(kept.length, 10);
  assert.match(kept[0]!.text, /Claim 11/);
});
