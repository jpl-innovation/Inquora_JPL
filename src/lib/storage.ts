// The only file that touches localStorage. Swap this one for a database later.
import type {
  Choice, ExerciseId, ExerciseProgress, Feedback, Fields, InquiryProfile, LessonProgress, LessonStep, MilestoneSlug, Path, PathSlug, QuestionDraft, Ratings, ReadResult, SavedOutput, Score,
  Slot, SourceDraft, SourceId, SourceSheet, StepId, Version, WorkDraft, WorkKind, Worksheet, WriteResult,
} from './types.ts';

const VERSION = 1;
const PREFIX = 'inquora:';
const SAVED = 'saved:';

export const STEPS: LessonStep[] = ['intro', 'video', 'concepts', 'case-study', 'simulation', 'self-assessment', 'reflection', 'save'];
const PATHS: Record<PathSlug, StepId[]> = {
  'research-report': ['read-report', 'ask', 'literature', 'method', 'data', 'write', 'finish'],
  'research-poster': ['read-poster', 'findings', 'chart', 'design', 'present', 'finish'],
};
export const stepsOf = (slug: MilestoneSlug): StepId[] => (slug in PATHS ? PATHS[slug as PathSlug] : STEPS);

export const emptyDraft = (): QuestionDraft => ({
  lang: 'en', firstQuestion: '', path: [], population: '', context: '', issue: '', question: '', reviewAgain: false,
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
    raw = localStorage.getItem(PREFIX + key);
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

function write(key: string, data: unknown): WriteResult {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify({ v: VERSION, data }));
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
      localStorage.setItem(`${PREFIX}damaged:${key}`, localStorage.getItem(PREFIX + key)!);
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
  if (data.lang === 'vi') draft.lang = 'vi';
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
const WORKS: WorkKind[] = ['evidence-argument', 'citation-record', 'knowledge-brief', 'research-project'];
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
  return {
    step: isStep(data.step) ? data.step : steps[0]!,
    read: Array.isArray(data.read) ? data.read.filter(isStep) : [],
    seconds: typeof data.seconds === 'number' && data.seconds >= 0 ? data.seconds : 0,
    savedId: isText(data.savedId) ? data.savedId : null,
    completedAt: isText(data.completedAt) ? data.completedAt : null,
  };
}

const toExercise = (data: unknown): ExerciseProgress | null =>
  isObject(data) ? { savedId: isText(data.savedId) ? data.savedId : null, finishedAt: isText(data.finishedAt) ? data.finishedAt : null } : null;

// ---- what the app uses ----

export const readDraft = (slot: Slot) => readOr(`draft:question:${slot}`, toDraft, emptyDraft);
export const writeDraft = (slot: Slot, draft: QuestionDraft) => write(`draft:question:${slot}`, draft);

export const readSources = (slot: Slot) => readOr(`draft:sources:${slot}`, toSources, emptySources);
export const writeSources = (slot: Slot, draft: SourceDraft) => write(`draft:sources:${slot}`, draft);

export const readWork = (kind: WorkKind, slot: Slot) => readOr(`draft:${kind}:${slot}`, toWork, emptyWork);
export const writeWork = (kind: WorkKind, slot: Slot, draft: WorkDraft) => write(`draft:${kind}:${slot}`, draft);

export const readFeedback = (id: string) => readOr(`feedback:${id}`, listOf(toFeedback), () => []).value;
export const writeFeedback = (id: string, all: Feedback[]) => write(`feedback:${id}`, all);
export const readVersions = (id: string) => readOr(`versions:${id}`, listOf(toVersion), () => []).value;
/** Newest first. shortcut: ten versions are kept, raise it if students ask for older ones. */
export const keepVersion = (id: string, version: Version) => write(`versions:${id}`, [version, ...readVersions(id)].slice(0, 10));

export const readLesson = (slug: MilestoneSlug) => readOr(`progress:lesson:${slug}`, (data) => toLesson(data, stepsOf(slug)), () => emptyLesson(stepsOf(slug))).value;
export const writeLesson = (slug: MilestoneSlug, progress: LessonProgress) => write(`progress:lesson:${slug}`, progress);

export const readExercise = (id: ExerciseId) => readOr(`progress:exercise:${id}`, toExercise, emptyExercise).value;
export const writeExercise = (id: ExerciseId, progress: ExerciseProgress) => write(`progress:exercise:${id}`, progress);

export const readSaved = (id: string) => read(SAVED + id, toSaved);
export const writeSaved = (record: SavedOutput) => write(SAVED + record.id, record);
export function deleteSaved(id: string): WriteResult {
  try {
    for (const key of [SAVED, 'feedback:', 'versions:']) localStorage.removeItem(PREFIX + key + id);
    return { ok: true };
  } catch {
    return { ok: false, why: 'blocked' };
  }
}

/** Every saved record, newest first. Each is stored on its own, so a damaged one cannot take the rest with it. */
export function listSaved(): { records: SavedOutput[]; damaged: number; blocked: boolean } {
  try {
    const ids = Object.keys(localStorage).filter((k) => k.startsWith(PREFIX + SAVED)).map((k) => k.slice((PREFIX + SAVED).length));
    const all = ids.map(readSaved);
    const records = all.flatMap((r) => (r.ok && r.value ? [r.value] : []));
    records.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    return { records, damaged: ids.length - records.length, blocked: false };
  } catch {
    return { records: [], damaged: 0, blocked: true };
  }
}
