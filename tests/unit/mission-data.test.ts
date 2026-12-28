import assert from 'node:assert/strict';
import { test } from 'node:test';
import chartStudio from '../../src/content/missions/chart-studio.ts';
import dataLab from '../../src/content/missions/data-lab.ts';
import { chartLogic, drawing, rightPicks, type ChartBlock } from '../../src/lib/missions/chart.ts';
import { calculate, cellRight, read, sheetLogic, type SheetBlock } from '../../src/lib/missions/sheet.ts';
import { checkNow } from '../../src/lib/missions/state.ts';
import type { Mission } from '../../src/lib/missions/type.ts';
import { emptyWork } from '../../src/lib/storage.ts';

const rows = [['a', 10, 0], ['b', 20, 2], ['c', 60, 5]];
const value = (s: string) => {
  const got = calculate(s, rows);
  assert.ok('value' in got, `${s}: ${JSON.stringify(got)}`);
  return got.value;
};
const error = (s: string) => {
  const got = calculate(s, rows);
  return 'error' in got ? got.error : `value ${got.value}`;
};

test('formulas: the functions, both separators, any case, spaces, arithmetic', () => {
  assert.equal(value('=SUM(B2:B4)'), 90);
  assert.equal(value('= average ( b2 : b4 )'), 30);
  assert.equal(value('=MEDIAN(B4:B2)'), 20);
  assert.equal(value('=MAX(B2:C4)-MIN(B2:B4)'), 50);
  assert.equal(value('=COUNT(A2:C4)'), 6);
  for (const s of ['=COUNTIF(C2:C4;"<=2")', '=countif(C2:C4,<=2)', '=COUNTIF(C2:C4; “<=2”)']) assert.equal(value(s), 2, s);
  assert.equal(value('=COUNTIF(C2:C4,5)'), 1);
  for (const s of ['=COUNTIF(B2:B4;">=20,5")', '=COUNTIF(B2:B4;">=20.5")']) assert.equal(value(s), 1, s);
  assert.equal(value('=COUNTIF(C2:C4;"<=2")/COUNT(C2:C4)*100'), (2 / 3) * 100);
  assert.equal(value('=SUM(B2;B3,1+1)'), 32);
  assert.equal(value('=-(B2+2)*2'), -24);
  assert.equal(value('sum(B2:B3)'), 30);
});

test('formulas: wrong and nasty input gives a reason, and nothing is run as code', () => {
  assert.equal(error('=ROUND(B2)'), 'name');
  assert.equal(error('=constructor(B2)'), 'name');
  assert.equal(error('=alert(1)'), 'name');
  assert.equal(error('=B2;alert(1)'), 'syntax');
  assert.equal(error('=SUM(B2:B4'), 'syntax');
  assert.equal(error('=1+'), 'syntax');
  assert.equal(error(''), 'syntax');
  assert.equal(error('=COUNTIF(C2:C4;"abc")'), 'syntax');
  for (const s of ['=B1', '=B5', '=D2', '=AA2', '=SUM(B2:B999999999)']) assert.equal(error(s), 'outside', s);
  assert.equal(error('=A2+1'), 'text');
  assert.equal(error('=B2/0'), 'div0');
  assert.equal(error('=B2/C2'), 'div0');
  assert.equal(error('=AVERAGE(A2:A4)'), 'div0');
  assert.equal(error(`=${'('.repeat(100000)}1`), 'long');
  assert.equal(error(`=${'('.repeat(98)}1`), 'syntax');
});

const blockOf = <T,>(m: Mission, type: string) => m.stages.flatMap((s) => s.blocks).find((b) => b.type === type) as unknown as T;

test('sheet: every answer of the mission can be worked out, and its slips are not the answer', () => {
  const sheet = blockOf<SheetBlock>(dataLab, 'sheet');
  const formulas: Record<string, string> = {
    'avg-low': '=AVERAGE(C2:C7)', 'avg-high': '=AVERAGE(C8:C13)', 'count-high': '=COUNTIF(C8:C13;"<=2")',
    'pct-high': '=COUNTIF(C8:C13;"<=2")/COUNT(C8:C13)*100', 'pct-low': '=COUNTIF(C2:C7;"<=2")/6*100', median: '=MEDIAN(B2:B13)',
  };
  for (const cell of sheet.cells) {
    assert.ok(cellRight(cell, formulas[cell.id]!, sheet.rows), cell.id);
    for (const [slip] of cell.slips ?? []) assert.ok(Math.abs(slip - cell.answer) > 0.05, `${cell.id}: ${slip}`);
  }
  assert.deepEqual(read('16,7', sheet.rows), { value: 16.7, refs: false });
});

test('sheet: done once every cell was checked, right or not; the first try is what counts', () => {
  const sheet = blockOf<SheetBlock>(dataLab, 'sheet');
  let draft = emptyWork();
  assert.equal(sheetLogic.done(draft, sheet), false);
  for (const c of sheet.cells) {
    const key = `${sheet.id}:${c.id}`;
    draft = { ...draft, ...checkNow(draft, key, '=1') };
    draft = { ...draft, ...checkNow(draft, key, String(c.answer)), texts: { ...draft.texts, [key]: String(c.answer) } };
  }
  assert.ok(sheetLogic.done(draft, sheet));
  assert.ok(sheetLogic.units(draft, sheet).every((u) => u.now && !u.first));
  assert.equal(sheetLogic.text(draft, sheet).split('\n').length, sheet.cells.length);
});

test('chart: nothing, then a reason, then the drawing, also a bad one', () => {
  for (const m of [dataLab, chartStudio]) {
    const block = blockOf<ChartBlock>(m, 'chart');
    for (const f of block.fields) assert.equal(f.options.filter((o) => o.right).length, 1, `${block.id}/${f.id}`);
    const right = rightPicks(block);
    assert.equal(drawing(block, {}), null);
    assert.equal(typeof drawing(block, { ...right, type: 'scatter' }), 'string');
    for (const f of block.fields) for (const o of f.options) if (o.none) assert.equal(drawing(block, { ...right, [f.id]: o.id }), o.none);
    const good = drawing(block, right);
    assert.ok(good && typeof good === 'object' && good.kind === 'bar' && good.base === 0 && good.labels.length === good.values.length);
    const bad = drawing(block, { ...right, base: block.fields.find((f) => f.id === 'base')!.options.find((o) => !o.right)!.id });
    assert.ok(bad && typeof bad === 'object' && bad.base > 0);
    const pie = drawing(block, { ...right, type: 'pie' });
    assert.ok(pie && typeof pie === 'object' && pie.base === 0);
    const draft = { ...emptyWork(), picks: Object.fromEntries(Object.entries(right).map(([k, v]) => [`${block.id}:${k}`, v])) };
    const done = { ...draft, ...checkNow(draft, block.id, block.fields.map((f) => right[f.id]).join(',')) };
    assert.ok(chartLogic.done(done, block) && chartLogic.units(done, block).every((u) => u.first && u.now));
  }
});
