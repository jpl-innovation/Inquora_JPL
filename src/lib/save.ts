import { isSaved, missing, toDraftAgain, toProfile, type Missing } from './profile.ts';
import { textOf } from './record.ts';
import { isSheetSaved, sheetGaps, toSheet, toSourcesAgain, type SheetGap } from './sheet.ts';
import * as storage from './storage.ts';
import type { ExerciseId, InquiryProfile, MilestoneSlug, QuestionDraft, SavedOutput, Slot, SourceDraft, SourceSheet, WorkDraft, WorkKind, Worksheet, WriteProblem, WriteResult } from './types.ts';
import { missions } from './missions/index.ts';
import { MISSIONS, type MissionId } from './missions/ids.ts';
import { isWorkSaved, toWorkAgain, toWorksheet, workGaps } from './worksheet.ts';

/** What one lesson makes: how its draft is kept, what it still needs, and how it becomes a saved record. */
export type Work<D, R extends SavedOutput, Gap extends string> = {
  kind: R['kind'];
  lesson: MilestoneSlug;
  exercise: ExerciseId;
  read: (slot: Slot) => { value: D; blocked: boolean };
  write: (slot: Slot, draft: D) => WriteResult;
  gaps: (draft: D, madeIn: Slot) => Gap[];
  toRecord: (draft: D, madeIn: Slot, before: R | null) => R;
  toDraft: (record: R) => D;
  same: (draft: D, record: R) => boolean;
};

export const profiles: Work<QuestionDraft, InquiryProfile, Missing> = {
  kind: 'inquiry-profile', lesson: 'question-builder', exercise: 'topic-tree',
  read: storage.readDraft, write: storage.writeDraft, gaps: missing, toRecord: toProfile, toDraft: toDraftAgain, same: isSaved,
};
export const sheets: Work<SourceDraft, SourceSheet, SheetGap> = {
  kind: 'source-sheet', lesson: 'source-detective', exercise: 'evaluation-table',
  read: storage.readSources, write: storage.writeSources, gaps: sheetGaps, toRecord: toSheet, toDraft: toSourcesAgain, same: isSheetSaved,
};

const worksheet = (kind: WorkKind, lesson: MilestoneSlug, exercise: ExerciseId): Work<WorkDraft, Worksheet, string> => ({
  kind, lesson, exercise,
  read: (slot) => storage.readWork(kind, slot), write: (slot, draft) => storage.writeWork(kind, slot, draft),
  gaps: workGaps(kind), toRecord: toWorksheet(kind), toDraft: toWorkAgain, same: isWorkSaved,
});
export const works = {
  'evidence-argument': worksheet('evidence-argument', 'evidence-challenge', 'evidence-workspace'),
  'citation-record': worksheet('citation-record', 'citation-clinic', 'citation-builder'),
  'knowledge-brief': worksheet('knowledge-brief', 'knowledge-brief', 'brief-editor'),
  'research-project': worksheet('research-project', 'research-report', 'research-project'), // always in the `exercise` slot: both pathways share it
  ...(Object.fromEntries(MISSIONS.map((id) => [id, worksheet(id, missions[id].lesson, id)])) as Record<MissionId, Work<WorkDraft, Worksheet, string>>),
};

type Outcome<R> = { ok: true; record: R } | { ok: false; why: WriteProblem };

export function findSaved<D, R extends SavedOutput, G extends string>(work: Work<D, R, G>, id: string | null): R | null {
  const got = id === null ? null : storage.readSaved(id);
  return got?.ok && got.value?.kind === work.kind ? (got.value as R) : null;
}

/** Saves a draft. Saving again edits the same record, unless that record was deleted. */
export function save<D, R extends SavedOutput, G extends string>(work: Work<D, R, G>, draft: D, madeIn: Slot, savedId: string | null): Outcome<R> {
  const before = findSaved(work, savedId);
  const record = work.toRecord(draft, madeIn, before);
  const result = storage.writeSaved(record);
  if (!result.ok) return result;
  if (before) {
    if (!work.same(draft, before)) storage.keepVersion(record.id, { at: before.updatedAt, text: textOf(before) });
    keepDraftsInStep(work, before, record);
  }
  return { ok: true, record };
}
export const saveProfile = (draft: QuestionDraft, madeIn: Slot, savedId: string | null) => save(profiles, draft, madeIn, savedId);

/** An edit in My Research must not be undone later by an older draft that points at the same record. */
function keepDraftsInStep<D, R extends SavedOutput, G extends string>(work: Work<D, R, G>, before: R, after: R) {
  const lesson = storage.readLesson(work.lesson);
  const exercise = storage.readExercise(work.exercise);
  if (lesson.savedId === after.id && !follow(work, 'lesson', before, after)) storage.writeLesson(work.lesson, { ...lesson, savedId: null });
  if (exercise.savedId === after.id && !follow(work, 'exercise', before, after)) storage.writeExercise(work.exercise, { ...exercise, savedId: null });
}

function follow<D, R extends SavedOutput, G extends string>(work: Work<D, R, G>, slot: Slot, before: R, after: R): boolean {
  const draft = work.read(slot).value;
  if (work.same(draft, after)) return true;
  if (!work.same(draft, before)) return false; // it holds newer work of its own, so it becomes a separate record
  work.write(slot, work.toDraft(after));
  return true;
}

/** Puts a saved project or mission back on the desk. False when that would lose newer work that is not saved yet. */
export function openAgain(record: Worksheet, anyway = false): boolean {
  const work = works[record.kind];
  const { savedId } = storage.readExercise(work.exercise);
  const draft = work.read('exercise').value;
  const now = findSaved(work, savedId);
  const safe = isWorkSaved(draft, now ?? storage.emptyWork());
  if (savedId === record.id) return true; // it is already there, with anything newer in it
  if (!safe && !anyway) return false;
  work.write('exercise', work.toDraft(record));
  storage.writeExercise(work.exercise, { savedId: record.id, finishedAt: record.updatedAt });
  return true;
}
