// The only file that touches the student's work in the browser (the look is in theme.ts, and keep.ts says which box it goes in). Swap this one for a database later.
import { t } from '#words';
import { box as place, tellAnswer } from './keep.ts';
import { MISSIONS } from './missions/ids.ts';
import { forgetReport } from './report.ts';
import type {
  Choice, ExerciseId, ExerciseProgress, Feedback, Fields, Hair, Highlight, InquiryProfile, LessonProgress, LessonStep, Me, MilestoneSlug, Path, PathSlug, QuestionDraft, Ratings, ReadResult, SavedOutput, Score, Shirt,
  ShortStep, Slot, SourceDraft, SourceId, SourceSheet, Start, StepId, Version, WorkDraft, WorkKind, Worksheet, WriteResult,
} from './types.ts';

const VERSION = 1;
const PREFIX = 'inquora:';
const SAVED = 'saved:';

export const STEPS: LessonStep[] = ['intro', 'concepts', 'simulation', 'self-assessment', 'reflection', 'save'];
/** The lessons that are already one reading, one practice and a look back. */
export const SHORT: MilestoneSlug[] = ['source-detective'];
const SHORT_STEPS: ShortStep[] = ['read', 'practise', 'look-back'];
/** Where a student who was in the middle of the old steps goes on. A video step was there until 2026-12-29. */
const NOW: Record<string, ShortStep> = { intro: 'read', video: 'read', concepts: 'read', 'case-study': 'read', simulation: 'practise', 'self-assessment': 'look-back', reflection: 'look-back', save: 'look-back' };
export const PATHS: Record<PathSlug, StepId[]> = {
  'research-report': ['lessons', 'read-report', 'ask', 'literature', 'method', 'data', 'write', 'finish'],
  'research-poster': ['lessons', 'read-poster', 'findings', 'chart', 'design', 'present', 'finish'],
};
export const SLUGS: MilestoneSlug[] = ['question-builder', 'source-detective', 'evidence-challenge', 'citation-clinic', 'knowledge-brief', 'research-report', 'research-poster'];
const EXERCISES: ExerciseId[] = ['topic-tree', 'evaluation-table', 'evidence-workspace', 'citation-builder', 'brief-editor', 'research-project', ...MISSIONS];
export const isPath = (slug: MilestoneSlug): slug is PathSlug => slug in PATHS;
export const stepsOf = (slug: MilestoneSlug): StepId[] => (isPath(slug) ? PATHS[slug] : SHORT.includes(slug) ? SHORT_STEPS : STEPS);

export const emptyDraft = (): QuestionDraft => ({
  lang: t.lang, firstQuestion: '', path: [], population: '', context: '', issue: '', question: '', reviewAgain: false,
  checks: { specific: false, clear: false, researchable: false }, scores: {}, reflection: '', usefulTo: '', helpUsed: '',
});
export const emptySources = (): SourceDraft => ({
  firstStop: '', picked: [], ratings: {}, chosen: null, why: '', doubt: '', tradeOff: '', compared: false, scores: {}, reflection: '', helpUsed: '',
});
export const emptyWork = (): WorkDraft => ({ texts: {}, picks: {}, list: [], scores: {}, reflection: '', helpUsed: '' });
export const emptyLesson = (steps: StepId[] = STEPS): LessonProgress => ({ step: steps[0]!, read: [], seconds: 0, savedId: null, completedAt: null });
const emptyExercise = (): ExerciseProgress => ({ savedId: null, finishedAt: null });

// ---- raw access ----

function read<T>(key: string, parse: (data: unknown) => T | null): ReadResult<T> {
  let raw: string | null;
  try {
    raw = place().getItem(PREFIX + key);
  } catch {
    return { ok: false, why: 'blocked' };
  }
  if (raw === null) return { ok: true, value: null };
  try {
    const box = JSON.parse(raw);
    const value = box?.v === VERSION ? parse(box.data) : null;
    if (value) return { ok: true, value };
  } catch {
    // fall through: not JSON
  }
  return { ok: false, why: 'unreadable' };
}

let told: ((key: string) => void) | undefined;
/** Hears the name of every item that was written or taken away (lib/account.ts). */
export const whenWritten = (hear: (key: string) => void) => void (told = hear);

function write(key: string, data: unknown): WriteResult {
  try {
    place().setItem(PREFIX + key, JSON.stringify({ v: VERSION, data }));
    told?.(key);
    return { ok: true };
  } catch (e) {
    return { ok: false, why: e instanceof DOMException && /quota/i.test(e.name) ? 'full' : 'blocked' };
  }
}

/** Reads work in progress. If it is damaged, puts a copy aside before new work can replace it. */
function readOr<T>(key: string, parse: (data: unknown) => T | null, empty: () => T): { value: T; blocked: boolean } {
  const got = read(key, parse);
  if (got.ok) return { value: got.value ?? empty(), blocked: false };
  if (got.why === 'unreadable') {
    try {
      place().setItem(`${PREFIX}damaged:${key}`, place().getItem(PREFIX + key)!);
    } catch {
      // no room for a copy; starting fresh is all that is left
    }
  }
  return { value: empty(), blocked: got.why === 'blocked' };
}

// ---- checking what comes back ----

type Raw = Record<string, unknown>;
const isObject = (x: unknown): x is Raw => typeof x === 'object' && x !== null && !Array.isArray(x);
const isText = (x: unknown): x is string => typeof x === 'string';
const isWords = (x: unknown) => isObject(x) && isText(x.en) && isText(x.vi);
const isChoice = (x: unknown): x is Choice => isObject(x) && (x.id === null || isText(x.id)) && isWords(x.name) && isWords(x.phrase);
const isScore = (x: unknown): x is Score => x === 1 || x === 2 || x === 3 || x === 4;

/** Fills missing or wrong fields with empty ones, so older drafts still open. */
function toDraft(data: unknown): QuestionDraft | null {
  if (!isObject(data)) return null;
  const draft = emptyDraft();
  for (const key of ['firstQuestion', 'population', 'context', 'issue', 'question', 'reflection', 'usefulTo', 'helpUsed'] as const) {
    if (isText(data[key])) draft[key] = data[key];
  }
  draft.lang = data.lang === 'vi' ? 'vi' : 'en'; // the first saved questions had no language, and were English
  draft.reviewAgain = data.reviewAgain === true;
  if (Array.isArray(data.path)) {
    const broken = data.path.findIndex((x) => !isChoice(x));
    draft.path = data.path.slice(0, broken < 0 ? 4 : Math.min(broken, 4)) as Path;
  }
  if (isObject(data.checks)) for (const key of ['specific', 'clear', 'researchable'] as const) draft.checks[key] = data.checks[key] === true;
  if (isObject(data.scores)) {
    for (const key of ['topic-specificity', 'researchability', 'question-clarity'] as const) {
      const score = data.scores[key];
      if (isScore(score)) draft.scores[key] = score;
    }
  }
  return draft;
}

const SOURCES: SourceId[] = ['journal', 'report', 'website', 'book', 'news'];
const isSource = (x: unknown): x is SourceId => SOURCES.includes(x as SourceId);

function toSources(data: unknown): SourceDraft | null {
  if (!isObject(data)) return null;
  const draft = emptySources();
  for (const key of ['firstStop', 'why', 'doubt', 'tradeOff', 'reflection', 'helpUsed'] as const) if (isText(data[key])) draft[key] = data[key];
  if (Array.isArray(data.picked)) draft.picked = [...new Set(data.picked.filter(isSource))].slice(0, 2);
  if (isObject(data.ratings)) {
    for (const id of SOURCES) {
      const from = data.ratings[id];
      if (!isObject(from)) continue;
      const ratings: Ratings = {};
      for (const key of ['currency', 'relevance', 'authority', 'accuracy', 'purpose'] as const) {
        const score = from[key];
        if (isScore(score)) ratings[key] = score;
      }
      draft.ratings[id] = ratings;
    }
  }
  if (isSource(data.chosen) && draft.picked.includes(data.chosen)) draft.chosen = data.chosen;
  draft.compared = data.compared === true;
  if (isObject(data.scores)) {
    for (const key of ['inspection', 'use-of-evidence', 'justified-choice'] as const) {
      const score = data.scores[key];
      if (isScore(score)) draft.scores[key] = score;
    }
  }
  return draft;
}

const only = <T>(x: unknown, is: (v: unknown) => v is T): Record<string, T> =>
  isObject(x) ? Object.fromEntries(Object.entries(x).filter((e): e is [string, T] => is(e[1]))) : {};
const toFields = (x: unknown): Fields => only(x, isText);

function toWork(data: unknown): WorkDraft | null {
  if (!isObject(data)) return null;
  return {
    texts: toFields(data.texts), picks: toFields(data.picks), list: Array.isArray(data.list) ? data.list.filter(isObject).map(toFields) : [],
    scores: only(data.scores, isScore), reflection: isText(data.reflection) ? data.reflection : '', helpUsed: isText(data.helpUsed) ? data.helpUsed : '',
  };
}
const WORKS: WorkKind[] = ['evidence-argument', 'citation-record', 'knowledge-brief', 'research-project', ...MISSIONS];
export const isWorkKind = (x: unknown): x is WorkKind => WORKS.includes(x as WorkKind);
function toWorksheet(data: Raw): Worksheet | null {
  const work = toWork(data);
  if (!work || !isWorkKind(data.kind) || !isText(data.id) || !isText(data.createdAt) || !isText(data.updatedAt)) return null;
  return { ...work, id: data.id, kind: data.kind, createdAt: data.createdAt, updatedAt: data.updatedAt, madeIn: data.madeIn === 'exercise' ? 'exercise' : 'lesson' };
}

export function toFeedback(x: unknown): Feedback | null {
  if (!isObject(x) || !isText(x.good) || !isText(x.ask)) return null;
  return { from: isText(x.from) ? x.from : '', at: isText(x.at) && !Number.isNaN(Date.parse(x.at)) ? x.at : new Date().toISOString(), scores: only(x.scores, isScore), good: x.good, ask: x.ask };
}
const toVersion = (x: unknown): Version | null => (isObject(x) && isText(x.at) && isText(x.text) ? { at: x.at, text: x.text } : null);
const toHighlight = (x: unknown): Highlight | null =>
  isObject(x) && isText(x.block) && isText(x.quote) && x.quote !== '' && typeof x.nth === 'number' ? { block: x.block, lang: x.lang === 'en' ? 'en' : 'vi', quote: x.quote, nth: x.nth } : null;
const listOf = <T>(parse: (x: unknown) => T | null) => (data: unknown) => (Array.isArray(data) ? data.map(parse).filter((x) => x !== null) : null);

function toSaved(data: unknown): SavedOutput | null {
  if (!isObject(data)) return null;
  if (isWorkKind(data.kind)) return toWorksheet(data);
  return data.kind === 'inquiry-profile' ? toProfile(data) : data.kind === 'source-sheet' ? toSheet(data) : null;
}

function toSheet(data: Raw): SourceSheet | null {
  if (!isText(data.id) || !isText(data.createdAt) || !isText(data.updatedAt)) return null;
  const draft = toSources(data);
  if (!draft || draft.picked.length !== 2 || !draft.chosen) return null;
  return {
    ...draft, id: data.id, kind: 'source-sheet', createdAt: data.createdAt, updatedAt: data.updatedAt,
    madeIn: data.madeIn === 'exercise' ? 'exercise' : 'lesson', exercise: 'evaluation-table',
    picked: draft.picked as SourceSheet['picked'], chosen: draft.chosen,
  };
}

function toProfile(data: Raw): InquiryProfile | null {
  if (!isText(data.id) || !isText(data.createdAt) || !isText(data.updatedAt)) return null;
  const draft = toDraft(data);
  if (!draft || draft.path.length !== 4 || !draft.question) return null;
  const { path, lang, firstQuestion, population, context, issue, question, checks, scores, reflection, usefulTo, helpUsed } = draft;
  return {
    id: data.id, kind: 'inquiry-profile', createdAt: data.createdAt, updatedAt: data.updatedAt,
    madeIn: data.madeIn === 'exercise' ? 'exercise' : 'lesson', path: path as InquiryProfile['path'],
    lang, firstQuestion, population, context, issue, question, checks, scores, reflection, usefulTo, helpUsed,
  };
}

function toLesson(data: unknown, steps: StepId[]): LessonProgress | null {
  if (!isObject(data)) return null;
  const isStep = (x: unknown): x is StepId => steps.includes(x as StepId);
  const old = steps.includes('read') ? NOW[data.step as string] : data.step === 'video' || data.step === 'case-study' ? 'concepts' : undefined; // the quiz of the case study moved into the concepts
  const read = Array.isArray(data.read) ? data.read : [];
  return {
    step: isStep(data.step) ? data.step : isStep(old) ? old : steps[0]!,
    read: isStep('read') && !read.includes('read') && read.includes('case-study') ? ['read'] : read.filter(isStep),
    seconds: typeof data.seconds === 'number' && data.seconds >= 0 ? data.seconds : 0,
    savedId: isText(data.savedId) ? data.savedId : null,
    completedAt: isText(data.completedAt) ? data.completedAt : null,
  };
}

export const HAIRS: Hair[] = ['short', 'linh', 'khoi', 'an'];
export const SHIRTS: Shirt[] = ['coral', 'sky', 'yellow', 'green', 'mint'];
export const nobody = (): Me => ({ name: '', hair: 'short', shirt: 'coral' });
const toMe = (data: unknown): Me | null =>
  isObject(data) ? { name: isText(data.name) ? data.name.slice(0, 40) : '', hair: HAIRS.find((x) => x === data.hair) ?? 'short', shirt: SHIRTS.find((x) => x === data.shirt) ?? 'coral' } : null;

const STARTS = { level: ['new', 'first', 'some'], work: ['learn', 'school', 'contest', 'own'], start: ['question', 'sources', 'evidence', 'writing', 'project', 'unsure'] } satisfies { [K in keyof Start]-?: NonNullable<Start[K]>[] };
const toStart = (data: unknown): Start | null =>
  isObject(data) ? Object.fromEntries(Object.entries(STARTS).filter(([key, all]) => (all as unknown[]).includes(data[key])).map(([key]) => [key, data[key]])) : null;

const toExercise = (data: unknown): ExerciseProgress | null =>
  isObject(data) ? { savedId: isText(data.savedId) ? data.savedId : null, finishedAt: isText(data.finishedAt) ? data.finishedAt : null } : null;

/** Nothing is written or chosen in it yet. The language of a question does not count. */
export const isBlank = (x: unknown): boolean =>
  x === null || x === '' || x === false || (typeof x === 'object' && Object.entries(x).every(([key, value]) => key === 'lang' || isBlank(value)));

// ---- what the app uses ----

export const readDraft = (slot: Slot) => readOr(`draft:question:${slot}`, toDraft, emptyDraft);
export const writeDraft = (slot: Slot, draft: QuestionDraft) => write(`draft:question:${slot}`, draft);

/** Lesson 2 no longer holds the table, so a table that was begun there and never saved goes on in the exercise. */
export function readSources(slot: Slot) {
  const own = readOr(`draft:sources:${slot}`, toSources, emptySources);
  const begun = slot === 'exercise' && !own.blocked && isBlank(own.value) && place().getItem(`${PREFIX}draft:sources:exercise`) === null && readLesson('source-detective').savedId === null;
  return begun ? readOr('draft:sources:lesson', toSources, emptySources) : own;
}
export const writeSources = (slot: Slot, draft: SourceDraft) => write(`draft:sources:${slot}`, draft);

export const readWork = (kind: WorkKind, slot: Slot) => readOr(`draft:${kind}:${slot}`, toWork, emptyWork);
export const writeWork = (kind: WorkKind, slot: Slot, draft: WorkDraft) => write(`draft:${kind}:${slot}`, draft);

export const readFeedback = (id: string) => readOr(`feedback:${id}`, listOf(toFeedback), () => []).value;
export const writeFeedback = (id: string, all: Feedback[]) => write(`feedback:${id}`, all);
export const readVersions = (id: string) => readOr(`versions:${id}`, listOf(toVersion), () => []).value;
/** Newest first. shortcut: ten versions are kept, raise it if students ask for older ones. */
export const keepVersion = (id: string, version: Version) => write(`versions:${id}`, [version, ...readVersions(id)].slice(0, 10));

export const readHighlights = (page: MilestoneSlug) => readOr(`highlights:${page}`, listOf(toHighlight), () => []).value;
export const writeHighlights = (page: MilestoneSlug, all: Highlight[]) => write(`highlights:${page}`, all);
/** As it is kept, so that a page can tell whether it changed. */
export function rawHighlights(page: MilestoneSlug): string {
  try {
    return place().getItem(`${PREFIX}highlights:${page}`) ?? '';
  } catch {
    return '';
  }
}
export function toHighlights(raw: string): Highlight[] {
  try {
    return listOf(toHighlight)(JSON.parse(raw).data) ?? [];
  } catch {
    return []; // nothing yet, or damaged: readHighlights puts that aside before anything is written over it
  }
}

export const readLesson = (slug: MilestoneSlug) => readOr(`progress:lesson:${slug}`, (data) => toLesson(data, stepsOf(slug)), () => emptyLesson(stepsOf(slug))).value;
export const writeLesson = (slug: MilestoneSlug, progress: LessonProgress) => write(`progress:lesson:${slug}`, progress);

export const readExercise = (id: ExerciseId) => readOr(`progress:exercise:${id}`, toExercise, emptyExercise).value;
export const writeExercise = (id: ExerciseId, progress: ExerciseProgress) => write(`progress:exercise:${id}`, progress);

export const readMe = () => readOr('me', toMe, nobody).value;
export const writeMe = (me: Me) => write('me', me);
/** Null when the student was never asked. */
export function readStart(): Start | null {
  const got = read('start', toStart);
  return got.ok ? got.value : null;
}
export function writeStart(start: Start): WriteResult {
  const result = write('start', start);
  tellAnswer(); // Home may be open under the questions
  return result;
}
/** As it is kept, so that a page can tell whether it changed. */
export function rawStart(): string {
  try {
    return place().getItem(`${PREFIX}start`) ?? '';
  } catch {
    return '';
  }
}
/** Takes everything of the student out of this browser, also what Google's login keeps here. The look of the site stays. */
export function eraseAll(): WriteResult {
  try {
    for (const place of [localStorage, sessionStorage]) for (const key of Object.keys(place)) if (/^(inquora|firebase):/.test(key) && key !== `${PREFIX}theme`) place.removeItem(key);
    forgetReport();
    tellAnswer(); // the answer went too, so the question is asked again
    return { ok: true };
  } catch {
    return { ok: false, why: 'blocked' };
  }
}

export const readSaved = (id: string) => read(SAVED + id, toSaved);
export const writeSaved = (record: SavedOutput) => write(SAVED + record.id, record);
export function deleteSaved(id: string): WriteResult {
  try {
    for (const key of [SAVED, 'feedback:', 'versions:']) place().removeItem(PREFIX + key + id);
    told?.(SAVED + id);
    return { ok: true };
  } catch {
    return { ok: false, why: 'blocked' };
  }
}

/** Every saved record, newest first. Each is stored on its own, so a damaged one cannot take the rest with it. */
export function listSaved(): { records: SavedOutput[]; damaged: number; blocked: boolean } {
  try {
    const ids = Object.keys(place()).filter((k) => k.startsWith(PREFIX + SAVED)).map((k) => k.slice((PREFIX + SAVED).length));
    const all = ids.map(readSaved);
    const records = all.flatMap((r) => (r.ok && r.value ? [r.value] : []));
    records.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    return { records, damaged: ids.length - records.length, blocked: false };
  } catch {
    return { records: [], damaged: 0, blocked: true };
  }
}

// ---- carrying work to another browser (backup.ts decides what goes in) ----

/** Which reader understands an item, by its name. Null for anything that is not a student's work. */
function readerOf(key: string): ((data: unknown) => unknown) | null {
  if (key === 'me') return toMe;
  if (key === 'start') return toStart;
  const [kind = '', a = '', b = '', ...rest] = key.split(':');
  if (rest.length || !/^[\w-]{1,80}$/.test(b || a)) return null;
  const isSlot = b === 'lesson' || b === 'exercise';
  if (kind === 'draft' && isSlot) return a === 'question' ? toDraft : a === 'sources' ? toSources : isWorkKind(a) ? toWork : null;
  if (kind === 'progress' && a === 'lesson') return SLUGS.includes(b as MilestoneSlug) ? (data) => toLesson(data, stepsOf(b as MilestoneSlug)) : null;
  if (kind === 'progress' && a === 'exercise') return EXERCISES.includes(b as ExerciseId) ? toExercise : null;
  if (b) return null;
  if (kind === 'saved') return (data) => (isObject(data) && data.id === a ? toSaved(data) : null);
  if (kind === 'highlights') return SLUGS.includes(a as MilestoneSlug) ? listOf(toHighlight) : null;
  return kind === 'feedback' ? listOf(toFeedback) : kind === 'versions' ? listOf(toVersion) : null;
}

/** One item of a file, checked the same way as an item of this browser. */
export function readItem(key: string, raw: unknown): unknown {
  const reader = readerOf(key);
  return reader && isObject(raw) && raw.v === VERSION ? reader(raw.data) : null;
}

/** Everything the student has here, as it is kept. Copies of damaged work and settings stay behind. What is damaged itself is left out, or null. */
export function allItems(withDamaged = false): Record<string, unknown> | null {
  try {
    const all: Record<string, unknown> = {};
    for (const name of Object.keys(place())) {
      const key = name.startsWith(PREFIX) ? name.slice(PREFIX.length) : '';
      if (!readerOf(key)) continue;
      try {
        all[key] = JSON.parse(place().getItem(name)!);
      } catch {
        if (withDamaged) all[key] = null; // another browser could not read it either
      }
    }
    return all;
  } catch {
    return null;
  }
}

/** How many pieces are begun and hold something. */
export const countDrafts = () => Object.entries(allItems() ?? {}).filter(([key, item]) => key.startsWith('draft:') && !isBlank(readItem(key, item))).length;

/** Writes all of it, or none of it: when there is no room left, everything goes back to how it was. An item that is undefined is taken away. */
export function writeAll(items: Map<string, unknown>): WriteResult {
  const before = new Map<string, string | null>();
  let here: Storage | undefined; // one box from start to end, whatever is in it on the way
  for (const [key, data] of items) {
    let result: WriteResult;
    try {
      here ??= place();
      before.set(key, here.getItem(PREFIX + key));
      if (data === undefined) here.removeItem(PREFIX + key);
      result = data === undefined ? { ok: true } : write(key, data);
    } catch {
      result = { ok: false, why: 'blocked' };
    }
    if (result.ok) continue;
    try {
      for (const name of before.keys()) here?.removeItem(PREFIX + name); // first make room again
      for (const [name, raw] of before) if (raw !== null) here?.setItem(PREFIX + name, raw);
    } catch {
      // blocked: nothing was written either
    }
    return result;
  }
  return { ok: true };
}

let brought = 0;
/** How often work came in from the account, so that an open page reads again. */
export const timesBrought = () => brought;
export function bring(items: Map<string, unknown>): WriteResult {
  const result = writeAll(items);
  if (result.ok) brought += 1;
  tellAnswer();
  return result;
}

/** Which account this browser was last matched with, who agreed to that (lib/account-state.ts), and how every item was then (lib/sync.ts). */
export type Link = { uid: string; signedIn: boolean; agreed: string; at: string | null; base: Record<string, string> };
const toLink = (data: unknown): Link | null =>
  isObject(data) && isText(data.uid) && isText(data.agreed) ? { uid: data.uid, signedIn: data.signedIn === true, agreed: data.agreed, at: isText(data.at) ? data.at : null, base: only(data.base, isText) } : null;
export function readLink(): Link | null {
  const got = read('account', toLink);
  return got.ok ? got.value : null;
}
export function writeLink(link: Link | null) {
  try {
    if (link) place().setItem(`${PREFIX}account`, JSON.stringify({ v: VERSION, data: link }));
    else place().removeItem(`${PREFIX}account`);
  } catch {
    // no room: next time everything is compared again, and nothing is lost by that
  }
}
