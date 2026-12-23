import { isSaved, toDraftAgain, toProfile } from './profile.ts';
import * as storage from './storage.ts';
import type { InquiryProfile, QuestionDraft, Slot, WriteProblem } from './types.ts';

type Outcome = { ok: true; record: InquiryProfile } | { ok: false; why: WriteProblem };

export function findSaved(id: string | null): InquiryProfile | null {
  const got = id === null ? null : storage.readSaved(id);
  return got?.ok ? got.value : null;
}

/** Saves a draft. Saving again edits the same record, unless that record was deleted. */
export function saveProfile(draft: QuestionDraft, madeIn: Slot, savedId: string | null): Outcome {
  const before = findSaved(savedId);
  const record = toProfile(draft, madeIn, before);
  const result = storage.writeSaved(record);
  if (!result.ok) return result;
  if (before) keepDraftsInStep(before, record);
  return { ok: true, record };
}

/** An edit in My Research must not be undone later by an older draft that points at the same record. */
function keepDraftsInStep(before: InquiryProfile, after: InquiryProfile) {
  const lesson = storage.readLesson('question-builder');
  const exercise = storage.readExercise();
  if (lesson.savedId === after.id && !follow('lesson', before, after)) storage.writeLesson('question-builder', { ...lesson, savedId: null });
  if (exercise.savedId === after.id && !follow('exercise', before, after)) storage.writeExercise({ ...exercise, savedId: null });
}

function follow(slot: Slot, before: InquiryProfile, after: InquiryProfile): boolean {
  const draft = storage.readDraft(slot).value;
  if (isSaved(draft, after)) return true;
  if (!isSaved(draft, before)) return false; // it holds newer work of its own, so it becomes a separate question
  storage.writeDraft(slot, toDraftAgain(after));
  return true;
}
