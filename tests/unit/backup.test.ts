import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { beforeEach, test } from 'node:test';
import { loadBackup, makeBackup, readBackup } from '../../src/lib/backup.ts';
import { mayBeElses } from '../../src/lib/account.ts';
import * as storage from '../../src/lib/storage.ts';
import { code, merge } from '../../src/lib/sync.ts';

const box = new Map<string, string>();
let room = Infinity; // characters the browser still takes
Object.defineProperty(globalThis, 'localStorage', {
  value: new Proxy(
    {
      getItem: (k: string) => box.get(k) ?? null,
      setItem: (k: string, v: string) => {
        const used = [...box].reduce((n, [key, x]) => n + (key === k ? 0 : x.length), 0);
        if (used + v.length > room) throw new DOMException('no', 'QuotaExceededError');
        box.set(k, v);
      },
      removeItem: (k: string) => { box.delete(k); },
    },
    { ownKeys: () => [...box.keys()], getOwnPropertyDescriptor: () => ({ enumerable: true, configurable: true }) },
  ),
});
Object.defineProperty(globalThis, 'sessionStorage', { value: localStorage }); // one box is enough here, lib/keep.ts has its own test
// Work as it was really kept on 2026-12-27. Never made again from today's code: it is here to notice when old work stops opening.
const old = JSON.parse(readFileSync(new URL('../fixtures/records.json', import.meta.url), 'utf8')) as Record<string, unknown>;
const fill = () => Object.entries(old).forEach(([k, v]) => box.set(k, JSON.stringify(v)));
const contents = () => Object.fromEntries([...box].map(([k, v]) => [k, JSON.parse(v)]));
const change = (key: string, field: string, value: unknown) => {
  const item = JSON.parse(box.get(key)!);
  item.data[field] = value;
  box.set(key, JSON.stringify(item));
};
/** When this work was made every lesson had a video step, and lesson 2 had eight steps. It is written back with the steps of now, and loses nothing else. */
const now = Object.fromEntries(Object.entries(old).map(([key, item]) => {
  const { data } = item as { data: { read?: string[] } };
  if (key.endsWith('lesson:source-detective')) return [key, { v: 1, data: { ...data, step: 'look-back', read: ['read'] } }];
  return [key, data.read?.includes('video') ? { v: 1, data: { ...data, read: data.read.filter((step) => step !== 'video') } } : item];
}));
beforeEach(() => { box.clear(); room = Infinity; });

test('old saved work of every kind still opens', () => {
  fill();
  const { records, damaged } = storage.listSaved();
  assert.equal(damaged, 0);
  assert.deepEqual(new Set(records.map((r) => r.kind)), new Set(['inquiry-profile', 'source-sheet', 'evidence-argument', 'citation-record', 'knowledge-brief', 'research-project']));
});

test('a file opened in an empty browser brings everything back', () => {
  fill();
  const file = makeBackup()!;
  box.clear();
  const plan = readBackup(file)!;
  assert.equal(plan.added.length, 6);
  assert.equal(plan.unread, 0);
  assert.deepEqual(plan.kept, []);
  assert.deepEqual(loadBackup(plan), { ok: true });
  assert.deepEqual(contents(), now);
});

test('opening the same file twice changes nothing', () => {
  fill();
  const file = makeBackup()!;
  const plan = readBackup(file)!;
  assert.equal(plan.same, 6);
  assert.equal(plan.items.size, 0);
});

test('work changed since is kept, and the one in the file becomes one second copy', () => {
  fill();
  const file = makeBackup()!;
  change('inquora:saved:old-profile', 'question', 'Newer?');
  change('inquora:draft:question:lesson', 'question', 'Newer draft?');
  const plan = readBackup(file)!;
  assert.equal(plan.copies.length, 1);
  assert.deepEqual(plan.kept, ['inquiry-profile']);
  loadBackup(plan);
  assert.equal(storage.listSaved().records.length, 7);
  const mine = storage.readSaved('old-profile');
  assert.ok(mine.ok && mine.value?.kind === 'inquiry-profile' && mine.value.question === 'Newer?');
  assert.equal(storage.readDraft('lesson').value.question, 'Newer draft?');
  const again = readBackup(file)!;
  assert.equal(again.copies.length + again.added.length, 0);
});

test('feedback about work that is on both sides is joined', () => {
  fill();
  const file = makeBackup()!;
  box.set('inquora:feedback:old-evidence-argument', JSON.stringify({ v: 1, data: [{ from: 'Lan', at: '2026-12-22T00:00:00.000Z', scores: {}, good: 'a', ask: 'b' }] }));
  loadBackup(readBackup(file)!);
  assert.deepEqual(storage.readFeedback('old-evidence-argument').map((f) => f.from), ['Lan', 'Minh']);
});

test('when the browser is full, nothing of the file stays behind', () => {
  fill();
  const file = makeBackup()!;
  box.clear();
  storage.writeDraft('lesson', { ...storage.emptyDraft(), question: 'Mine?' });
  const before = contents();
  room = 9000;
  assert.deepEqual(loadBackup(readBackup(file)!), { ok: false, why: 'full' });
  assert.deepEqual(contents(), before);
});

test('files that are broken, not ours or tampered with', () => {
  for (const text of ['', '{oops', '[]', '{"app":"other","format":1,"items":{}}', '{"app":"inquora","format":2,"items":{}}']) assert.equal(readBackup(text), null);
  const items = { ...Object.fromEntries(Object.entries(old).map(([k, v]) => [k.slice(8), v])), 'saved:x': { v: 1, data: { id: 'y' } }, theme: 'dark', 'draft:question:elsewhere': { v: 1, data: {} }, 'progress:lesson:nothing': { v: 1, data: {} } };
  const plan = readBackup(JSON.stringify({ app: 'inquora', format: 1, items }))!;
  assert.equal(plan.unread, 4);
  assert.equal(plan.added.length, 6);
});

test('coloured sentences travel too, and those of both sides are joined', () => {
  const one = { block: 'Claim:text', lang: 'vi' as const, quote: 'Một.', nth: 0 };
  const two = { ...one, quote: 'Hai.' };
  storage.writeHighlights('evidence-challenge', [one]);
  const file = makeBackup()!;
  storage.writeHighlights('evidence-challenge', [two]);
  const plan = readBackup(file)!;
  assert.deepEqual(loadBackup(plan), { ok: true });
  assert.deepEqual(storage.readHighlights('evidence-challenge'), [two, one]);
  assert.equal(readBackup(file)!.items.size, 0);
});

test('an unfinished mission and the student’s own name travel too, and never replace what is here', () => {
  box.clear();
  const draft = { ...storage.emptyWork(), picks: { '@stage': 'inspect', about: 'sleep' } };
  storage.writeWork('paper-detective', 'exercise', draft);
  storage.writeExercise('paper-detective', { savedId: null, finishedAt: '2026-12-27T00:00:00.000Z' });
  storage.writeMe({ name: 'Mèo', hair: 'an', shirt: 'sky' });
  const file = makeBackup()!;
  box.clear();
  const plan = readBackup(file)!;
  assert.deepEqual([plan.drafts, plan.unread], [1, 0]);
  assert.ok(loadBackup(plan).ok);
  assert.deepEqual(storage.readWork('paper-detective', 'exercise').value.picks, draft.picks);
  assert.equal(storage.readExercise('paper-detective').finishedAt, '2026-12-27T00:00:00.000Z');
  assert.equal(storage.readMe().name, 'Mèo');
  storage.writeMe({ name: 'Cú', hair: 'short', shirt: 'mint' });
  storage.writeWork('paper-detective', 'exercise', { ...draft, picks: { about: 'income' } });
  const again = readBackup(file)!;
  assert.deepEqual(again.kept, ['paper-detective']);
  loadBackup(again);
  assert.equal(storage.readMe().name, 'Cú');
  assert.equal(storage.readWork('paper-detective', 'exercise').value.picks.about, 'income');
});

test('deleting everything leaves only the look of the site', () => {
  fill();
  box.set('inquora:theme', 'dark');
  box.set('somebody-else', 'x');
  assert.ok(storage.eraseAll().ok);
  assert.deepEqual([...box.keys()].sort(), ['inquora:theme', 'somebody-else']);
  assert.deepEqual(storage.readMe(), storage.nobody());
});

test('the first answers travel too, never replace those given here, and are only taken when they are real answers', () => {
  storage.writeStart({ level: 'new', work: 'school', start: 'sources' });
  const file = makeBackup()!;
  box.clear();
  loadBackup(readBackup(file)!);
  assert.deepEqual(storage.readStart(), { level: 'new', work: 'school', start: 'sources' });
  storage.writeStart({ level: 'some', work: 'own', start: 'project' });
  loadBackup(readBackup(file)!);
  assert.equal(storage.readStart()!.start, 'project');
  box.set('inquora:start', JSON.stringify({ v: 1, data: { level: 'new', work: '<b>', start: 5 } }));
  assert.deepEqual(storage.readStart(), { level: 'new' });
});

test('unfinished work counts only when there is something in it', () => {
  storage.writeDraft('lesson', storage.emptyDraft());
  storage.writeWork('data-lab', 'exercise', storage.emptyWork());
  assert.equal(storage.countDrafts(), 0);
  storage.writeWork('data-lab', 'exercise', { ...storage.emptyWork(), reflection: 'x' });
  assert.equal(storage.countDrafts(), 1);
});

test('an item cut off in the middle does not count as taken away', () => {
  const key = 'draft:question:lesson';
  fill();
  const there = storage.allItems()!;
  box.set(`inquora:${key}`, box.get(`inquora:${key}`)!.slice(0, 30));
  assert.equal(key in storage.allItems()!, false); // not in a file to keep
  const here = storage.allItems(true)!;
  assert.equal(here[key], null);
  const plan = merge(here, there, Object.fromEntries(Object.entries(there).map(([k, item]) => [k, code(item)])));
  assert.equal(code(plan.there), code(there));
  assert.ok(plan.here.get(key));
});

test('before work goes into an account, it asks whose it is', () => {
  const link = (uid: string) => storage.writeLink({ uid, signedIn: false, agreed: 'self 2026-12-28', at: null, base: {} });
  assert.equal(mayBeElses('a'), false); // nothing here
  storage.writeMe({ ...storage.readMe(), name: 'Mây' });
  assert.equal(mayBeElses('a'), false); // the first account of this browser, and only a nickname
  link('a');
  assert.equal(mayBeElses('a'), false);
  assert.equal(mayBeElses('b'), true); // a nickname, the first answers and coloured sentences are somebody's too
  box.clear();
  link('a');
  assert.equal(mayBeElses('b'), false);
  box.clear();
  fill();
  assert.equal(mayBeElses('a'), true);
});
