import { missing, type Missing } from './profile.ts';
import { STEPS } from './storage.ts';
import type { LessonProgress, QuestionDraft, StepId } from './types.ts';

export const isStep = (x: string | null): x is StepId => STEPS.includes(x as StepId);

/** Where to go to fix a missing part. */
export const stepOf = (part: Missing): StepId => (part === 'scores' ? 'self-assessment' : part === 'reflection' ? 'reflection' : 'simulation');

/** Reading steps are done once the student moves on. Working steps are done when the work is there. */
export function doneSteps(progress: LessonProgress, draft: QuestionDraft): StepId[] {
  const open = new Set(missing(draft, 'lesson').map(stepOf));
  return STEPS.filter((step) => {
    if (step === 'save') return progress.completedAt !== null;
    if (step === 'simulation' || step === 'self-assessment' || step === 'reflection') return !open.has(step);
    return progress.read.includes(step);
  });
}
