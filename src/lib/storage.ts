// The only file that touches localStorage. Swap this one for a database later.
import type {
  Choice, ExerciseProgress, InquiryProfile, LessonProgress, MilestoneSlug, Path, QuestionDraft, ReadResult, SavedOutput, Score, Slot, StepId,
  WriteResult,
} from './types.ts';

const VERSION = 1;
const PREFIX = 'inquora:';
const SAVED = 'saved:';

export const STEPS: StepId[] = ['intro', 'video', 'concepts', 'case-study', 'simulation', 'self-assessment', 'reflection', 'save'];

export const emptyDraft = (): QuestionDraft => ({
  lang: 'en', firstQuestion: '', path: [], population: '', context: '', issue: '', question: '', reviewAgain: false,
  checks: { specific: false, clear: false, researchable: false }, scores: {}, reflection: '', usefulTo: '', helpUsed: '',
});
export const emptyLesson = (): LessonProgress => ({ step: 'intro', read: [], seconds: 0, savedId: null, completedAt: null });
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

function toSaved(data: unknown): SavedOutput | null {
  if (!isObject(data) || data.kind !== 'inquiry-profile' || !isText(data.id) || !isText(data.createdAt) || !isText(data.updatedAt)) return null;
  const draft = toDraft(data);
  if (!draft || draft.path.length !== 4 || !draft.question) return null;
  const { path, lang, firstQuestion, population, context, issue, question, checks, scores, reflection, usefulTo, helpUsed } = draft;
  return {
    id: data.id, kind: 'inquiry-profile', createdAt: data.createdAt, updatedAt: data.updatedAt,
    madeIn: data.madeIn === 'exercise' ? 'exercise' : 'lesson', path: path as InquiryProfile['path'],
    lang, firstQuestion, population, context, issue, question, checks, scores, reflection, usefulTo, helpUsed,
  };
}

function toLesson(data: unknown): LessonProgress | null {
  if (!isObject(data)) return null;
  const isStep = (x: unknown): x is StepId => STEPS.includes(x as StepId);
  return {
    step: isStep(data.step) ? data.step : 'intro',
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

export const readLesson = (slug: MilestoneSlug) => readOr(`progress:lesson:${slug}`, toLesson, emptyLesson).value;
export const writeLesson = (slug: MilestoneSlug, progress: LessonProgress) => write(`progress:lesson:${slug}`, progress);

export const readExercise = () => readOr('progress:exercise:topic-tree', toExercise, emptyExercise).value;
export const writeExercise = (progress: ExerciseProgress) => write('progress:exercise:topic-tree', progress);

export const readSaved = (id: string) => read(SAVED + id, toSaved);
export const writeSaved = (record: SavedOutput) => write(SAVED + record.id, record);
export function deleteSaved(id: string): WriteResult {
  try {
    localStorage.removeItem(PREFIX + SAVED + id);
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
