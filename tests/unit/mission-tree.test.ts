import assert from 'node:assert/strict';
import { test } from 'node:test';
import en from '../../src/content/missions/question-mission.en.ts';
import vi from '../../src/content/missions/question-mission.ts';
import { emptyWork } from '../../src/lib/storage.ts';
import { chooseLevel, chooseTopic, focusLine, focusName, review, stampOf, treeLogic, type TreeBlock } from '../../src/lib/missions/tree.ts';
import type { WorkDraft } from '../../src/lib/types.ts';

const blockOf = (id: string) => vi.stages.flatMap((s) => s.blocks).find((b) => b.id === id) as TreeBlock;
const tree = blockOf('topic');
const full: WorkDraft = {
  ...emptyWork(),
  picks: { topic: 'social-media', 'path:1': 'sleep', 'path:2': 'sleep-f0', 'path:3': 'sleep-i0', 'focus:who': 'high', 'focus:when': 'w0' },
};
const after = (d: WorkDraft, change: Partial<WorkDraft>): WorkDraft => ({ ...d, ...change });

test('both languages have the same branches in the same order', () => {
  const ids = (m: typeof vi) => JSON.stringify((m.stages[0]!.blocks[0] as TreeBlock).topics, (k, v) => (k === 'name' || k === 'about' ? undefined : k === 'when' ? v.length : v));
  assert.equal(ids(en), ids(vi));
});

test('going back up the tree clears what no longer belongs, and keeps the rest', () => {
  const changed = after(full, chooseLevel(full, 1, 'relationships'));
  assert.deepEqual(Object.keys(changed.picks).sort(), ['focus:who', 'path:1', 'topic']);
  assert.equal(after(full, chooseLevel(full, 2, 'sleep-f1')).picks['path:3'], 'sleep-i0');
  assert.deepEqual(after(full, chooseLevel(full, 1, 'sleep')).picks, full.picks);
  const narrowed = after(full, { picks: { ...full.picks, 'focus:what': 'sleep-i1' } });
  const other = after(narrowed, chooseLevel(narrowed, 3, 'sleep-i2'));
  assert.equal(focusName(other, tree, 'what'), 'thói quen trước khi ngủ');
  assert.deepEqual(Object.keys(after(full, chooseTopic(full, 'education')).picks).sort(), ['focus:who', 'topic']);
});

test('an own topic with own branches gets all the way to a focus', () => {
  const own: WorkDraft = {
    ...emptyWork(),
    picks: { topic: 'own', 'path:1': 'own', 'path:2': 'own', 'path:3': 'own', 'focus:who': 'high', 'focus:when': 'w1' },
    texts: { topic: 'Âm nhạc', 'path:1': 'Âm nhạc và việc học', 'path:2': 'nghe nhạc khi học', 'path:3': 'mức tập trung' },
  };
  for (const id of ['topic', 'path', 'focus']) assert.ok(treeLogic.done(own, blockOf(id)), id);
  assert.match(focusLine(own, tree), /nghe nhạc khi học và mức tập trung ở học sinh THPT/);
  assert.equal(treeLogic.text(own, blockOf('topic'), 'name'), 'Âm nhạc');
  assert.ok(!treeLogic.done(after(own, { texts: { ...own.texts, topic: ' ' } }), tree));
});

test('the question counts once it was read with the focus it has now', () => {
  const question = blockOf('question');
  const draft = after(full, { texts: { question: question.sample!.text } });
  assert.ok(!treeLogic.done(draft, question));
  const read = after(draft, { picks: { ...draft.picks, 'chk:question': stampOf(draft, question) } });
  assert.ok(treeLogic.done(read, question));
  assert.ok(!treeLogic.done(after(read, { picks: { ...read.picks, 'focus:who': 'university' } }), question));
});

test('the review sees only what is in the words', () => {
  const ids = (q: string) => review(q, full, tree).map((f) => f.id);
  assert.deepEqual(ids(blockOf('question').sample!.text), []);
  assert.deepEqual(ids('Việc dùng mạng xã hội trước khi ngủ liên hệ thế nào với chất lượng giấc ngủ?'), ['who-missing']);
  assert.ok(ids('Mạng xã hội có hại không?').includes('yes-no'));
  assert.ok(ids('Mạng xã hội có hại không?').includes('vague'));
  assert.ok(ids('Tại sao mạng xã hội làm học sinh THPT ngủ kém?').includes('cause'));
  assert.ok(ids('Mạng xã hội liên hệ thế nào với thanh thiếu niên?').includes('who-broad'));
});
