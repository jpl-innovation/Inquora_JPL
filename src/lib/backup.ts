import { isMission, MISSIONS } from './missions/ids.ts';
import { newId } from './profile.ts';
import { works, profiles, sheets } from './save.ts';
import { allItems, emptyDraft, emptySources, emptyWork, readItem, writeAll } from './storage.ts';
import type { ExerciseProgress, LessonProgress, SavedOutput, WriteResult } from './types.ts';

// A student's work as one file, to keep or to open in another browser. Nothing here is ever replaced by what is in a file:
// the same piece of work with other words in it becomes a second copy, and an unfinished lesson that is already under way stays.

const APP = 'inquora';
const FORMAT = 1;
export const MOST = 20_000_000; // characters: a browser keeps about 5 million

type Items = Record<string, unknown>;
export type Loading = {
  added: SavedOutput[];
  copies: SavedOutput[]; // changed here since, so both are kept
  same: number;
  drafts: number;
  kept: SavedOutput['kind'][]; // unfinished in both places: the one here stays
  unread: number;
  items: Map<string, unknown>; // what will be written
};

const isObject = (x: unknown): x is Items => typeof x === 'object' && x !== null && !Array.isArray(x);
/** The same whatever order the fields are in. */
export const flat = (x: unknown): string => JSON.stringify(x, (_, v) => (isObject(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : 1))) : v));
export const both = <T>(here: T[], there: T[]): T[] => {
  const known = new Set(here.map(flat));
  return [...here, ...there.filter((x) => !known.has(flat(x)))];
};

/** The file, or null when there is nothing to keep or the browser does not let us read. */
export function makeBackup(): string | null {
  const items = allItems();
  return items && Object.keys(items).length ? JSON.stringify({ app: APP, format: FORMAT, at: new Date().toISOString(), items }) : null;
}

/** What is in a file and what opening it would add. Null when it is not a file of ours. */
export function readBackup(text: string): Loading | null {
  let file: unknown;
  try {
    file = text.length > MOST ? null : JSON.parse(text);
  } catch {
    return null;
  }
  const now = allItems();
  if (!now || !isObject(file) || file.app !== APP || file.format !== FORMAT || !isObject(file.items)) return null;

  const there = new Map<string, unknown>();
  const plan: Loading = { added: [], copies: [], same: 0, drafts: 0, kept: [], unread: 0, items: new Map() };
  for (const [key, raw] of Object.entries(file.items)) {
    const item = readItem(key, raw);
    if (item) there.set(key, item);
    else plan.unread += 1;
  }
  const from = <T>(key: string) => (there.get(key) ?? null) as T | null;
  const here = <T>(key: string) => (key in now ? (readItem(key, now[key]) as T | null) : null);

  // Finished work, with what friends wrote about it and how it read before.
  const ids = new Map<string, string>(); // the name in the file, the name here
  for (const [key, item] of there) {
    if (!key.startsWith('saved:')) continue;
    const record = item as SavedOutput;
    const mine = here<SavedOutput>(key);
    const same = mine !== null && flat(mine) === flat(record);
    // A second copy that was brought in before is found by what is in it.
    const twin = same ? record.id : Object.keys(now).filter((k) => k.startsWith('saved:')).map((k) => here<SavedOutput>(k)).find((r) => r && flat({ ...r, id: '' }) === flat({ ...record, id: '' }))?.id;
    const id = twin ?? (key in now ? newId() : record.id);
    ids.set(record.id, id);
    if (twin) plan.same += 1;
    else {
      const next = { ...record, id };
      plan.items.set(`saved:${id}`, next);
      (id === record.id ? plan.added : plan.copies).push(next);
    }
    for (const list of ['feedback', 'versions']) {
      const theirs = from<unknown[]>(`${list}:${record.id}`);
      const ours = here<unknown[]>(`${list}:${id}`) ?? [];
      const all = both(ours, theirs ?? []);
      if (all.length > ours.length) plan.items.set(`${list}:${id}`, all);
    }
  }

  // A name and a character, and the answers of the first visit, for a browser that has none yet.
  for (const key of ['me', 'start']) if (there.has(key) && !(key in now)) plan.items.set(key, there.get(key));

  // Sentences coloured in either place.
  for (const [key, item] of there) {
    if (!key.startsWith('highlights:')) continue;
    const ours = here<unknown[]>(key) ?? [];
    const all = both(ours, item as unknown[]);
    if (all.length > ours.length) plan.items.set(key, all);
  }

  // Unfinished work: a draft goes where nothing is yet. How far a lesson got is joined together.
  const named = (id: string | null) => (id === null ? null : (ids.get(id) ?? null));
  const empties = { 'inquiry-profile': emptyDraft(), 'source-sheet': emptySources() };
  const drafts = [
    ['question', profiles], ['sources', sheets],
    ...(['evidence-argument', 'citation-record', 'knowledge-brief', 'research-project', ...MISSIONS] as const).map((kind) => [kind, works[kind]] as const),
  ] as const;
  for (const [name, { kind, lesson, exercise }] of drafts) {
    const empty = flat(kind in empties ? empties[kind as keyof typeof empties] : emptyWork());
    for (const slot of ['lesson', 'exercise'] as const) {
      const key = `draft:${name}:${slot}`;
      const theirs = from<object>(key);
      const ours = here<object>(key);
      const free = !(key in now) || (ours !== null && flat(ours) === empty);
      const filled = theirs !== null && flat(theirs) !== empty;
      const taken = filled && free;
      if (taken) {
        plan.items.set(key, theirs);
        plan.drafts += 1;
      } else if (filled && (ours === null || flat(theirs) !== flat(ours))) plan.kept.push(kind);

      const lessons = name === 'research-project' ? (slot === 'exercise' ? ['research-report', 'research-poster'] : []) : slot === 'lesson' && !isMission(kind) ? [lesson] : [];
      for (const slug of lessons) {
        const place = `progress:lesson:${slug}`;
        const a = here<LessonProgress>(place);
        const b = from<LessonProgress>(place);
        if (!b || (place in now && !a)) continue;
        const next: LessonProgress = {
          step: taken || !a ? b.step : a.step,
          read: both(a?.read ?? [], b.read),
          seconds: Math.max(a?.seconds ?? 0, b.seconds),
          savedId: taken || !a ? named(b.savedId) : a.savedId,
          completedAt: a?.completedAt ?? b.completedAt,
        };
        if (flat(next) !== flat(a)) plan.items.set(place, next);
      }
      if (slot === 'exercise') {
        const place = `progress:exercise:${exercise}`;
        const a = here<ExerciseProgress>(place);
        const b = from<ExerciseProgress>(place);
        if (!b || (place in now && !a)) continue;
        const next: ExerciseProgress = { savedId: taken || !a ? named(b.savedId) : a.savedId, finishedAt: a?.finishedAt ?? b.finishedAt };
        if (flat(next) !== flat(a)) plan.items.set(place, next);
      }
    }
  }
  plan.kept = [...new Set(plan.kept)];
  return plan;
}

/** All of it goes in, or none of it. */
export const loadBackup = (plan: Loading): WriteResult => writeAll(plan.items);
