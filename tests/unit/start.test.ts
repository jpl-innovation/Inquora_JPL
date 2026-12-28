import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { milestones, stageTwo } from '../../src/content/milestones.ts';
import { t } from '../../src/i18n/vi.ts';
import { isAnswered, missionFor, suggest } from '../../src/lib/start.ts';
import type { Start } from '../../src/lib/types.ts';

const asks = t.opening.asks;
const all = [...milestones, ...stageTwo].map(({ slug }) => slug);

test('every answer leads to a lesson and a mission that exist', () => {
  for (const start of Object.keys(asks.start.all) as NonNullable<Start['start']>[]) {
    const { lesson } = suggest({ start })!;
    assert.ok(all.includes(lesson), lesson);
    assert.ok(missionFor[lesson]);
    assert.ok(t.opening.why[start]);
  }
  assert.equal(suggest({ level: 'new', start: 'sources' })!.lesson, 'source-detective');
  assert.equal(suggest({ level: 'new', start: 'project' })!.lesson, 'research-report');
});

test('only somebody who has done research before may practise first', () => {
  assert.deepEqual((['new', 'first', 'some'] as const).map((level) => suggest({ level, start: 'evidence' })!.practiseFirst), [false, false, true]);
});

test('without the last answer there is no suggestion, and half an answer is never sent', () => {
  assert.equal(suggest({}), null);
  assert.equal(suggest({ level: 'new', work: 'own' }), null);
  assert.deepEqual([null, {}, { level: 'new', start: 'sources' }, { level: 'new', work: 'own', start: 'sources' }].map((x) => isAnswered(x as Start | null)), [false, false, false, true]);
});

test('the database takes every answer that can be given, and no other', () => {
  const rules = readFileSync(new URL('../../firebase/firestore.rules', import.meta.url), 'utf8');
  for (const field of ['level', 'work', 'start'] as const) {
    const taken = [...new RegExp(`data\\.${field} in \\[([^\\]]+)\\]`).exec(rules)![1]!.matchAll(/'([^']+)'/g)].map((m) => m[1]);
    assert.deepEqual(taken.sort(), Object.keys(asks[field].all).sort());
  }
  const kinds = [.../data\.kind in \[([^\]]+)\]/.exec(rules)![1]!.matchAll(/'([^']+)'/g)].map((m) => m[1]);
  assert.deepEqual(kinds.sort(), Object.keys(t.report.kinds).sort());
});
