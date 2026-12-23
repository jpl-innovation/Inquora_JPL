import { missing, type Missing } from './profile.ts';
import { sheetGaps, type SheetGap } from './sheet.ts';
import { readDraft, readSources, STEPS } from './storage.ts';
import type { LessonProgress, MilestoneSlug, QuestionDraft, SourceDraft, StepId } from './types.ts';

export const isStep = (x: string | null): x is StepId => STEPS.includes(x as StepId);

/** Where to go to fix a missing part. */
export const stepOf = (part: Missing | SheetGap): StepId => (part === 'scores' ? 'self-assessment' : part === 'reflection' ? 'reflection' : 'simulation');

/** Reading steps are done once the student moves on. Working steps are done when the work is there. */
function done(progress: LessonProgress, gaps: (Missing | SheetGap)[]): StepId[] {
  const open = new Set(gaps.map(stepOf));
  return STEPS.filter((step) => {
    if (step === 'save') return progress.completedAt !== null;
    if (step === 'simulation' || step === 'self-assessment' || step === 'reflection') return !open.has(step);
    return progress.read.includes(step);
  });
}
export const doneSteps = (progress: LessonProgress, draft: QuestionDraft) => done(progress, missing(draft, 'lesson'));
export const doneSourceSteps = (progress: LessonProgress, draft: SourceDraft) => done(progress, sheetGaps(draft, 'lesson'));

/** The lessons that can be opened, and how far a student's kept work has got in each. */
const lessons = {
  'question-builder': (progress: LessonProgress) => doneSteps(progress, readDraft('lesson').value),
  'source-detective': (progress: LessonProgress) => doneSourceSteps(progress, readSources('lesson').value),
};
export type LessonSlug = keyof typeof lessons;
export const hasLesson = (slug: MilestoneSlug): slug is LessonSlug => slug in lessons;
export const keptSteps = (slug: LessonSlug, progress: LessonProgress) => lessons[slug](progress);
