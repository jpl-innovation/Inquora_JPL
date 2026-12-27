import assert from 'node:assert/strict';
import { test } from 'node:test';
import { terms as enTerms } from '../../src/content/paper.en.ts';
import { terms as viTerms } from '../../src/content/paper.ts';
import { emptyWork } from '../../src/lib/storage.ts';
import { MISSIONS } from '../../src/lib/missions/ids.ts';
import { answerOf, askRight, missionGaps, missionRows, missionTitle, remarks, tally } from '../../src/lib/missions/index.ts';
import type { Block, Mission } from '../../src/lib/missions/type.ts';
import type { WorkDraft } from '../../src/lib/types.ts';

function* strings(x: unknown, key = ''): Generator<[string, string]> {
  if (typeof x === 'string') yield [key, x];
  else if (x && typeof x === 'object') for (const [k, v] of Object.entries(x)) yield* strings(v, /^\d+$/.test(k) ? key : k);
}
/** What is wrong in the words of a mission. Each one is something a student would run into. */
function* faults(m: Mission, terms: Record<string, unknown>): Generator<string> {
  const blocks = m.stages.flatMap((s) => s.blocks);
  const ids = [...m.stages.map((s) => s.id), ...blocks.map((b) => b.id)];
  for (const id of ids) if (!/^[a-z][a-z0-9-]*$/.test(id) || id === 'end' || id === 'main') yield `${id}: not a plain id`;
  if (new Set(blocks.map((b) => b.id)).size !== blocks.length) yield 'two blocks share an id';
  if (m.stages.length > 6) yield 'more than six stages';
  for (const [key, text] of strings(m)) {
    for (const [, mark] of text.matchAll(/\[\[([^\]]+)\]\]/g)) if (!terms[mark!.split('|').pop()!.toLowerCase()]) yield `no meaning for ${mark}`;
    if (key !== 're' && text.includes('[[') && ['title', 'question', 'label', 'short', 'name', 'hint', 'close', 'note', 'good', 'how'].includes(key)) yield `[[ ]] is not read in ${key}: ${text}`;
    if (/—/.test(text)) yield `em dash: ${text}`;
  }
  for (const [i, b] of blocks.entries()) {
    if (b.if) {
      const from = blocks.slice(0, i).find((x) => x.id === b.if!.of);
      if (from?.type !== 'ask' || b.if.is.some((x) => !from.options.some((o) => o.id === x))) yield `${b.id}: depends on something that is not asked before it`;
    }
    if (b.type === 'ask') {
      const right = b.options.filter((o) => o.right).length;
      if (!right || right === b.options.length || (!b.many && right !== 1)) yield `${b.id}: ${right} right answers`;
      if (b.options.some((o) => o.text.includes('[['))) yield `${b.id}: [[ ]] in an answer`;
      if (new Set(b.options.map((o) => o.text)).size !== b.options.length) yield `${b.id}: two answers read the same`;
    }
    if (b.type === 'sort') {
      for (const c of b.cards) if (!c.answer.length || c.answer.some((a) => !b.kinds.some((k) => k.id === a) && !(a === '' && b.kinds.some((k) => k.room)))) yield `${b.id}/${c.id}: its place does not exist`;
      for (const k of b.kinds) if (k.room !== undefined && b.cards.filter((c) => c.answer.includes(k.id)).length < k.room) yield `${b.id}/${k.id}: not enough right cards to fill it`;
    }
    if (b.type === 'order') {
      if ([...b.answer].sort().join() !== b.items.map((x) => x.id).sort().join()) yield `${b.id}: the right order has other items`;
      if (b.answer.join() === b.items.map((x) => x.id).join()) yield `${b.id}: already in the right order`;
    }
    if (b.type === 'write') {
      if (!b.tips?.length) yield `${b.id}: no tips`;
      if (b.sample) for (const say of remarks(b.rules, b.sample.text)) yield `${b.id}: the sample breaks its own rule: ${say}`;
      if (b.sample && b.max && b.sample.text.length > b.max) yield `${b.id}: the sample is longer than the box`;
      for (const x of b.insert ?? []) if (!blocks.some((y) => y.id === x.of.split('/')[0])) yield `${b.id}: nothing called ${x.of} to insert`;
    }
  }
  for (const of of [...m.piece.rows.flatMap((r) => r.of), ...('of' in m.piece.name ? [m.piece.name.of] : [])]) {
    const [id, part] = of.split('/');
    const b = blocks.find((x) => x.id === id);
    if (!b || (part && b.type === 'sort' && !b.kinds.some((k) => k.id === part))) yield `the piece wants ${of}, which is not there`;
  }
}

for (const id of MISSIONS) {
  for (const [lang, terms] of [['', viTerms], ['.en', enTerms]] as const) {
    test(`${id}${lang} holds together`, async () => {
      const m = ((await import(`../../src/content/missions/${id}${lang}.ts`)) as { default: Mission }).default;
      assert.ok(m.stages.length > 0, 'not written yet');
      assert.deepEqual([...new Set(faults(m, terms))], []);
    });
  }
}

test('an unopened mission is all gaps, and answers fill the piece', () => {
  const draft: WorkDraft = emptyWork();
  assert.ok(missionGaps('paper-detective')(draft).includes('about'));
  assert.equal(missionTitle('paper-detective', draft), '');
  const done: WorkDraft = {
    ...draft,
    texts: { reply: 'Một câu.\nMột câu nữa.' },
    picks: { '@stage': 'end', about: 'sleep', 'chk:about': 'sleep', '1st:about': 'income', missing: 'chosen', 'chk:missing': 'chosen', '1st:missing': 'chosen', supported: 'no', 'chk:supported': 'no', '1st:supported': 'no', verdict: 'proves', 'chk:verdict': 'proves', '1st:verdict': 'proves', 'chk:reply': 'x' },
  };
  assert.deepEqual(missionGaps('paper-detective')(done), []);
  assert.equal(missionTitle('paper-detective', done), 'Một câu.');
  assert.equal(missionRows('paper-detective', done).filter((r) => r.text).length, 5);
});

test('what is worth another look is what is wrong now, not what was wrong once', async () => {
  const m = ((await import('../../src/content/missions/paper-detective.ts')) as { default: Mission }).default;
  const draft: WorkDraft = { ...emptyWork(), picks: { about: 'sleep', 'chk:about': 'sleep', '1st:about': 'income', missing: 'apps', 'chk:missing': 'apps', '1st:missing': 'apps' } };
  const { first, all, again } = tally(m, draft);
  assert.deepEqual([first, all, again.map((x) => x.stage.id)], [0, 2, ['inspect']]);
  const about = m.stages[0]!.blocks.find((b: Block) => b.id === 'about')!;
  assert.ok(about.type === 'ask' && askRight(about, 'sleep') && !askRight(about, 'sleep,income'));
  assert.equal(answerOf(m, draft, 'nothing'), '');
});
