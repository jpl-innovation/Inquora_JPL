import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { agree, code, differ, merge, type Base, type Items } from '../../src/lib/sync.ts';
import { pack, unpack } from '../../src/lib/share.ts';
import { readItem } from '../../src/lib/storage.ts';

const old = JSON.parse(readFileSync(new URL('../fixtures/records.json', import.meta.url), 'utf8')) as Record<string, unknown>;
const start = Object.fromEntries(Object.entries(old).filter(([k]) => k.startsWith('inquora:')).map(([k, v]) => [k.slice(8), v]));
/** The old lesson progress as it is written back: with the steps of now (backup.test.ts says which). */
const now = Object.fromEntries(Object.entries(start).map(([k, item]) => [k, k.startsWith('progress:lesson:') ? { v: 1, data: readItem(k, item) } : item]));
const wrap = (data: unknown) => ({ v: 1, data });
const saved = Object.keys(start).find((k) => k.startsWith('saved:'))!;
const work = (text: string) => wrap({ texts: { a: text }, picks: {}, list: [], scores: {}, reflection: '', helpUsed: '' });
const edit = (items: Items, key: string, change: object): Items => ({ ...items, [key]: wrap({ ...(items[key] as { data: object }).data, ...change }) });

/** Two devices and one account. Each sync is what lib/account.ts does, without the network. */
function world() {
  let there: Items = {};
  const device = () => {
    let items: Items = {};
    let base: Base = {};
    return {
      get items() { return items; },
      set(change: Items) { items = { ...items, ...change }; },
      remove(key: string) { items = Object.fromEntries(Object.entries(items).filter(([k]) => k !== key)); },
      sync(take = true, arrives = true) {
        const plan = merge(items, there, base);
        const old = base;
        if (take) for (const [key, data] of plan.here) if (data === undefined) this.remove(key); else items = { ...items, [key]: wrap(data) };
        if (take) base = agree(plan, there, true, old);
        if (!arrives) return plan; // the connection broke before the account got it
        there = plan.there;
        base = agree(plan, there, take, old);
        return plan;
      },
      choose(key: string, which: 'here' | 'there') { base = { ...base, [key]: code(which === 'here' ? there[key] : items[key]) }; },
    };
  };
  return { a: device(), b: device(), there: () => there };
}
const same = (x: Items, y: Items) => assert.equal(code(x), code(y));

test('work made on one device is there on the other, and comes back changed', () => {
  const { a, b } = world();
  a.set(start);
  a.sync(); b.sync();
  b.sync(); a.sync(); // this old work has steps that are gone: b writes its place among those of now, and a takes that
  same(a.items, b.items);
  b.set({ 'draft:evidence-argument:lesson': work('from b') });
  b.sync(); a.sync();
  same(a.items, b.items);
  assert.deepEqual(a.items['draft:evidence-argument:lesson'], work('from b'));
});

test('what was changed on one side only wins, whichever device comes first', () => {
  const { a, b } = world();
  a.set({ x: 0, 'draft:question-lab:exercise': work('one'), me: wrap({ name: 'Mây', hair: 'an', shirt: 'sky' }) });
  a.remove('x');
  a.sync(); b.sync();
  a.set({ 'draft:question-lab:exercise': work('two') });
  b.set({ 'draft:data-lab:exercise': work('three') });
  b.sync(); a.sync(); b.sync();
  same(a.items, b.items);
  assert.deepEqual(b.items['draft:question-lab:exercise'], work('two'));
  assert.deepEqual(a.items['draft:data-lab:exercise'], work('three'));
});

test('questions skipped on a new device, or a name chosen there before the login, take nothing away from the account', () => {
  const { a, b } = world();
  const me = wrap({ name: 'Mây', hair: 'an', shirt: 'sky' });
  a.set({ me, start: wrap({ level: 'new', work: 'school', start: 'sources' }) });
  a.sync();
  b.set({ me: wrap({ name: 'Em của Mây', hair: 'linh', shirt: 'coral' }), start: wrap({ start: 'writing' }) });
  b.sync(); a.sync();
  same(a.items, b.items);
  assert.deepEqual(a.items, { me, start: wrap({ level: 'new', work: 'school', start: 'writing' }) });
  a.set({ me: wrap({ name: '', hair: 'linh', shirt: 'sky' }) });
  b.set({ me: wrap({ name: 'Mây Nhỏ', hair: 'an', shirt: 'sky' }) });
  b.sync(); a.sync();
  assert.deepEqual(a.items.me, wrap({ name: 'Mây Nhỏ', hair: 'linh', shirt: 'sky' }), 'later, the last choice counts, but no name is lost');
});

test('a draft changed on both sides waits, both versions stay, and the choice counts everywhere', () => {
  const key = 'draft:evidence-argument:lesson';
  for (const which of ['here', 'there'] as const) {
    const { a, b, there } = world();
    a.set({ [key]: work('start') });
    a.sync(); b.sync();
    a.set({ [key]: work('A') });
    b.set({ [key]: work('B') });
    b.sync();
    assert.deepEqual(a.sync().waiting, [key]);
    assert.deepEqual(a.items[key], work('A'));
    assert.deepEqual(there()[key], work('B'));
    assert.deepEqual(a.sync().waiting, [key]); // still, until it is chosen
    a.choose(key, which);
    assert.deepEqual(a.sync().waiting, []);
    b.sync();
    const text = work(which === 'here' ? 'A' : 'B');
    assert.deepEqual([a.items[key], b.items[key], there()[key]], [text, text, text]);
  }
});

test('saved work changed on both sides is kept twice, with what friends wrote', () => {
  const { a, b } = world();
  const id = saved.slice(6);
  a.set({ ...start, [`feedback:${id}`]: wrap([{ from: 'An', at: '2026-12-01T00:00:00.000Z', scores: {}, good: 'Rõ', ask: 'Vì sao?' }]) });
  a.sync(); b.sync();
  const letters = Object.keys(a.items).filter((k) => k.startsWith('feedback:')).length;
  a.set(edit(a.items, saved, { reflection: 'A' }));
  b.set(edit(b.items, saved, { reflection: 'B' }));
  b.sync(); a.sync(); b.sync();
  same(a.items, b.items);
  const all = Object.entries(a.items).filter(([k]) => k.startsWith('saved:'));
  assert.equal(all.length, Object.keys(start).filter((k) => k.startsWith('saved:')).length + 1);
  const texts = all.map(([, v]) => (v as { data: { reflection: string } }).data.reflection);
  assert.ok(texts.includes('A') && texts.includes('B'));
  for (const [key, value] of all) assert.equal(key, `saved:${(value as { data: { id: string } }).data.id}`);
  assert.equal(Object.keys(a.items).filter((k) => k.startsWith('feedback:')).length, letters + 1);
});

test('progress is joined, and never goes backwards', () => {
  const { a, b } = world();
  const key = 'progress:lesson:question-builder';
  const lesson = (change: object) => wrap({ step: 'intro', read: [], seconds: 0, savedId: null, completedAt: null, ...change });
  a.set({ [key]: lesson({ step: 'case-study', read: ['case-study'], seconds: 60 }) });
  b.set({ [key]: lesson({ step: 'concepts', read: ['concepts'], seconds: 90, completedAt: '2026-12-01T00:00:00.000Z' }) });
  a.sync(); b.sync(); a.sync();
  const got = (a.items[key] as { data: { read: string[]; seconds: number; completedAt: string } }).data;
  assert.deepEqual([...got.read].sort(), ['case-study', 'concepts']);
  assert.equal(got.seconds, 90);
  assert.ok(got.completedAt);
});

test('deleted work goes everywhere, unless the other device has changed it since', () => {
  const { a, b } = world();
  a.set(start);
  a.sync(); b.sync();
  a.remove(saved);
  a.sync(); b.sync();
  assert.ok(!(saved in b.items));
  const other = Object.keys(b.items).find((k) => k.startsWith('saved:'))!;
  a.remove(other);
  b.set(edit(b.items, other, { reflection: 'new' }));
  a.sync(); b.sync(); a.sync();
  assert.ok(other in a.items && other in b.items);
});

test('an empty browser takes everything and removes nothing', () => {
  const { a, b, there } = world();
  a.set(start);
  a.sync();
  b.sync();
  same(there(), start);
  same(b.items, now);
});

test('what this device has not taken yet is offered again, and is not sent back as a deletion', () => {
  const { a, b, there } = world();
  a.set({ 'draft:question-lab:exercise': work('one') });
  a.sync(); b.sync();
  a.set({ 'draft:question-lab:exercise': work('two'), 'draft:data-lab:exercise': work('new') });
  a.sync();
  b.set({ 'draft:chart-studio:exercise': work('b') });
  b.sync(false); // the student is typing: nothing may change under their hands
  assert.deepEqual(b.items['draft:question-lab:exercise'], work('one'));
  assert.deepEqual(there()['draft:question-lab:exercise'], work('two'));
  assert.deepEqual(there()['draft:chart-studio:exercise'], work('b'));
  b.sync(); a.sync();
  same(a.items, b.items);
  assert.deepEqual(b.items['draft:question-lab:exercise'], work('two'));
});

test('items of a newer INQUORA stay in the account as they are', () => {
  const { a, there } = world();
  a.set({ 'draft:question-lab:exercise': work('one') });
  a.sync();
  there()['later:thing'] = { v: 9, data: 'x' };
  there()['draft:data-lab:exercise'] = { v: 2, data: 'x' };
  a.set({ 'draft:data-lab:exercise': work('older') });
  a.set({ 'draft:question-lab:exercise': work('two') });
  a.sync();
  assert.deepEqual(there()['later:thing'], { v: 9, data: 'x' });
  assert.ok(!('later:thing' in a.items));
  assert.deepEqual([a.items['draft:data-lab:exercise'], there()['draft:data-lab:exercise']], [work('older'), { v: 2, data: 'x' }]);
});

test('nothing that was written is lost, whatever the order and however often the connection breaks', () => {
  let seed = 20261228;
  const dice = (n: number) => (seed = (seed * 48271) % 2147483647) % n;
  const drafts = ['question-lab', 'data-lab', 'chart-studio'].map((id) => `draft:${id}:exercise`);
  const few = Object.fromEntries(Object.entries(start).slice(0, 2)); // each step compares everything, so little is enough
  for (let round = 0; round < 60; round++) {
    const { a, b, there } = world();
    a.set(few);
    a.sync(); b.sync();
    const last = new Map<string, string>(); // the newest words of each device in each draft
    for (let step = 0; step < 40; step++) {
      const [name, device] = dice(2) ? (['a', a] as const) : (['b', b] as const);
      const key = drafts[dice(drafts.length)]!;
      const what = dice(10);
      if (what < 5) {
        const text = `${name}${step}`;
        device.set({ [key]: work(text) });
        last.set(`${name} ${key}`, text);
      } else {
        const before = device.items[key];
        device.sync(what < 8, what !== 9);
        // taking the other's words over means that this device had nothing newer of its own
        if (code(before ?? null) !== code(device.items[key] ?? null)) last.delete(`${name} ${key}`);
      }
    }
    a.sync(); b.sync(); a.sync(); b.sync();
    const all = flatten([a.items, b.items, there()]);
    for (const [at, text] of last) {
      const other = last.get(at.startsWith('a') ? at.replace('a', 'b') : at.replace('b', 'a'));
      assert.ok(all.includes(text) || other, `round ${round}: ${at} "${text}" is gone`);
    }
    for (const key of Object.keys(few)) assert.ok(key in a.items && key in b.items, key);
  }
});
const flatten = (x: unknown): string[] => (typeof x === 'string' ? [x] : x && typeof x === 'object' ? Object.values(x).flatMap(flatten) : []);

test('an empty draft never stands against one with words', () => {
  const key = 'draft:question-lab:exercise';
  const empty = wrap({ texts: {}, picks: {}, list: [], scores: {}, reflection: '', helpUsed: '' });
  for (const [mine, other] of [[empty, work('x')], [work('x'), empty]]) {
    const { a, b } = world();
    a.set({ [key]: other });
    b.set({ [key]: mine });
    a.sync();
    assert.deepEqual(b.sync().waiting, []);
    a.sync();
    assert.deepEqual([a.items[key], b.items[key]], [work('x'), work('x')]);
  }
});

test('a damaged item never leaves this device, and a good copy mends it', () => {
  const key = 'draft:question-lab:exercise';
  const broken = { v: 1, data: 'x' };
  const { a, b, there } = world();
  a.set({ [key]: broken });
  a.sync();
  assert.deepEqual(there(), {});
  assert.deepEqual(a.items[key], broken); // still there, for the page to put aside
  b.set({ [key]: work('good') });
  b.sync(); a.sync();
  assert.deepEqual([a.items[key], there()[key]], [work('good'), work('good')]);
  a.set({ [key]: broken });
  a.sync();
  assert.deepEqual([a.items[key], there()[key]], [work('good'), work('good')]);
  there()[key] = broken; // and the other way round
  a.sync(); b.sync();
  assert.deepEqual([a.items[key], b.items[key], there()[key]], [work('good'), work('good'), work('good')]);
});

test('two versions are told apart by the longest words that only one has', () => {
  assert.deepEqual(differ(work('Một hai ba'), work('Một hai')), ['Một hai ba', 'Một hai']);
  assert.deepEqual(differ(work('x'), work('x')), ['', '']);
});

test('everything a student has fits through the packing', async () => {
  const text = await pack(start);
  assert.equal(code(await unpack(text, 20_000_000)), code(start));
  assert.equal(await unpack(text.slice(0, -20), 20_000_000), null);
});
