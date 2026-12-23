import { isSaved, missing, toDraftAgain, toProfile, type Missing } from './profile.ts';
import { isSheetSaved, sheetGaps, toSheet, toSourcesAgain, type SheetGap } from './sheet.ts';
import * as storage from './storage.ts';
import type { ExerciseId, InquiryProfile, MilestoneSlug, QuestionDraft, SavedOutput, Slot, SourceDraft, SourceSheet, WriteProblem, WriteResult } from './types.ts';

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
  if (before) keepDraftsInStep(work, before, record);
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
