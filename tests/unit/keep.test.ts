import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';
import { answer, box, setAnswer } from '../../src/lib/keep.ts';

const make = () => {
  const all = new Map<string, string>();
  let room = Infinity;
  const place = new Proxy(
    {
      getItem: (k: string) => all.get(k) ?? null,
      setItem: (k: string, v: string) => { if (!all.has(k) && all.size >= room) throw new DOMException('no', 'QuotaExceededError'); all.set(k, v); },
      removeItem: (k: string) => { all.delete(k); },
    },
    { ownKeys: () => [...all.keys()], getOwnPropertyDescriptor: () => ({ enumerable: true, configurable: true }) },
  );
  return { all, place, limit: (n: number) => { room = n; } };
};
const kept = make();
const tab = make();
Object.defineProperty(globalThis, 'localStorage', { value: kept.place });
Object.defineProperty(globalThis, 'sessionStorage', { value: tab.place });
beforeEach(() => { for (const x of [kept, tab]) { x.all.clear(); x.limit(Infinity); } });

test('before an answer nothing goes into the browser for good', () => {
  assert.equal(answer(), null);
  box().setItem('inquora:me', 'a');
  assert.equal(kept.all.size, 0);
  assert.equal(tab.all.get('inquora:me'), 'a');
});

test('work from before the question existed is still found', () => {
  kept.all.set('inquora:saved:1', 'old');
  assert.equal(box().getItem('inquora:saved:1'), 'old');
  kept.all.clear();
  kept.all.set('inquora:theme', 'dark'); // a setting alone is not work
  assert.equal(box(), sessionStorage);
});

test('yes moves everything over and no takes everything back', () => {
  tab.all.set('inquora:saved:1', 'x').set('other', 'theirs');
  assert.deepEqual(setAnswer('yes'), { ok: true });
  assert.deepEqual([...kept.all].sort(), [['inquora:keep', 'yes'], ['inquora:saved:1', 'x']]);
  assert.deepEqual([...tab.all], [['other', 'theirs']]);
  assert.equal(answer(), 'yes');
  assert.deepEqual(setAnswer('no'), { ok: true });
  assert.equal(kept.all.size, 0);
  assert.equal(tab.all.get('inquora:saved:1'), 'x');
  assert.equal(answer(), 'no');
});

test('when there is no room nothing is lost and the answer does not change', () => {
  tab.all.set('inquora:saved:1', 'x').set('inquora:saved:2', 'y');
  kept.limit(1);
  assert.deepEqual(setAnswer('yes'), { ok: false, why: 'full' });
  assert.equal(kept.all.size, 0);
  assert.equal(tab.all.size, 2);
  assert.equal(answer(), null);
});
