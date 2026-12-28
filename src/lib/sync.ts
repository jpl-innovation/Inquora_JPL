import { both, flat } from './backup.ts';
import { newId } from './profile.ts';
import { isBlank, readItem } from './storage.ts';
import type { ExerciseProgress, LessonProgress, Me, SavedOutput, Start } from './types.ts';

// One account on two devices. Every item is compared with how it was when both sides last agreed. Changed on one side: that
// one counts. Changed on both: progress and lists are joined, saved work is kept twice, and a draft waits until the student
// has chosen. Nothing that somebody wrote is ever replaced without asking.

/** Items as they are kept: { v, data } by name (lib/storage.ts). */
export type Items = Record<string, unknown>;
/** How every item was when both sides last agreed, as a short code. */
export type Base = Record<string, string>;
export type Merge = {
  here: Map<string, unknown>; // to be written on this device. undefined: to be taken away
  there: Items; // what the account should hold
  waiting: string[]; // drafts that were changed on both sides
};

/** Two different texts practically never get the same code. Not for secrets. */
export function code(x: unknown): string {
  let [a, b] = [0xdeadbeef, 0x41c6ce57];
  for (const c of flat(x)) {
    const n = c.codePointAt(0)!;
    a = Math.imul(a ^ n, 2654435761);
    b = Math.imul(b ^ n, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return ((b >>> 0) * 0x200000 + (a >>> 11)).toString(36);
}

const wrap = (data: unknown) => ({ v: 1, data });
export const isNewer = (item: unknown) => ((item as { v?: unknown } | undefined)?.v ?? 1) !== 1;

/** What two devices know about one lesson or exercise, together. Null when it is not such an item. */
function join(key: string, a: unknown, b: unknown, isFirst: boolean): unknown {
  if (/^(feedback|versions|highlights):/.test(key)) return both(a as unknown[], b as unknown[]);
  if (key.startsWith('progress:lesson:')) {
    const [here, there] = [a as LessonProgress, b as LessonProgress];
    return { step: here.step, read: both(here.read, there.read), seconds: Math.max(here.seconds, there.seconds), savedId: here.savedId ?? there.savedId, completedAt: here.completedAt ?? there.completedAt };
  }
  if (key.startsWith('progress:exercise:')) {
    const [here, there] = [a as ExerciseProgress, b as ExerciseProgress];
    return { savedId: here.savedId ?? there.savedId, finishedAt: here.finishedAt ?? there.finishedAt };
  }
  if (key === 'start') return { ...(b as Start), ...(a as Start) }; // a question that was skipped here takes no answer away
  if (key === 'me') return isFirst && (b as Me).name ? b : { ...(a as Me), name: (a as Me).name || (b as Me).name }; // before the first login here, somebody else may have chosen this name
  return null;
}

export function merge(here: Items, there: Items, base: Base): Merge {
  const plan: Merge = { here: new Map(), there: {}, waiting: [] };
  for (const key of new Set([...Object.keys(here), ...Object.keys(there)])) {
    const [a, b] = [here[key], there[key]];
    const theirs = b === undefined ? undefined : readItem(key, b);
    const ours = a === undefined ? undefined : readItem(key, a);
    const [mine, other] = [a === undefined ? '' : code(a), b === undefined ? '' : code(b)];
    const before = base[key] ?? '';
    const take = () => {
      plan.here.set(key, theirs);
      plan.there[key] = b;
    };
    if (isNewer(a) || isNewer(b) || theirs === null) {
      // made by a newer INQUORA, which this one cannot read: it stays as it is. Damaged: a good copy goes over it
      const good = theirs === null && ours && !isNewer(b) ? a : b;
      if (good !== undefined) plan.there[key] = good;
    } else if (ours === null) {
      if (b !== undefined) take(); // damaged here: it never goes out, and never counts as taken away
    } else if (mine === other) plan.there[key] = b;
    else if (a === undefined) {
      if (before !== other) take(); // new or changed there. Otherwise it was taken away here
    } else if (b === undefined) {
      if (before === mine) plan.here.set(key, undefined); // taken away there
      else plan.there[key] = a;
    } else if (before === mine) take();
    else if (before === other) plan.there[key] = a;
    else {
      const joined = join(key, ours, theirs, !before);
      if (joined !== null) {
        plan.there[key] = wrap(joined);
        if (code(wrap(joined)) !== mine) plan.here.set(key, joined);
      } else if (isBlank(theirs)) plan.there[key] = a;
      else if (isBlank(ours)) take();
      else if (key.startsWith('saved:')) {
        // Two versions of one piece: both stay, the other one as a piece of its own with what friends wrote about it.
        const id = newId();
        const copy = { ...(theirs as SavedOutput), id };
        plan.there[key] = a;
        plan.there[`saved:${id}`] = wrap(copy);
        plan.here.set(`saved:${id}`, copy);
        for (const list of ['feedback', 'versions']) {
          const from = there[`${list}:${(theirs as SavedOutput).id}`];
          const all = from === undefined ? null : readItem(`${list}:${id}`, from);
          if (!all) continue;
          plan.there[`${list}:${id}`] = wrap(all);
          plan.here.set(`${list}:${id}`, all);
        }
      } else {
        plan.there[key] = b;
        plan.waiting.push(key);
      }
    }
  }
  return plan;
}

/**
 * How both sides agree, when `there` is what the account really holds now: what it held before, or plan.there once that has
 * arrived. An item that waits, or that this device has not taken yet, keeps its old code, so that it is looked at again.
 */
export function agree(plan: Merge, there: Items, taken: boolean, old: Base): Base {
  const base: Base = {};
  for (const key of new Set([...Object.keys(there), ...plan.here.keys()])) {
    if (plan.waiting.includes(key) || (!taken && plan.here.has(key))) {
      if (key in old) base[key] = old[key]!;
    } else if (key in there) base[key] = code(there[key]);
  }
  return base;
}

/** The longest words that only one of two versions has, to tell them apart. */
export function differ(a: unknown, b: unknown): [string, string] {
  const words = (x: unknown): string[] => (typeof x === 'string' ? [x.trim()] : x && typeof x === 'object' ? Object.values(x).flatMap(words) : []);
  const [mine, other] = [words(a), words(b)];
  const longest = (from: string[], without: string[]) => from.filter((x) => x && !without.includes(x)).sort((x, y) => y.length - x.length)[0] ?? '';
  return [longest(mine, other), longest(other, mine)];
}
