import { missing, type Missing } from './profile.ts';
import { donePath } from './project.ts';
import { works } from './save.ts';
import { sheetGaps, type SheetGap } from './sheet.ts';
import { readDraft, readExercise, readSources, readWork, STEPS } from './storage.ts';
import type { LessonProgress, LessonStep, MilestoneSlug, QuestionDraft, SourceDraft, StepId, LessonWork, WorkDraft } from './types.ts';

/** Where to go to fix a missing part. */
export const stepOf = (part: Missing | SheetGap | (string & {})): LessonStep => (part === 'scores' ? 'self-assessment' : part === 'reflection' ? 'reflection' : 'simulation');

/** Reading steps are done once the student moves on. Working steps are done when the work is there. */
function done(progress: LessonProgress, gaps: string[]): StepId[] {
  const open = new Set(gaps.map(stepOf));
  return STEPS.filter((step) => {
    if (step === 'save') return progress.completedAt !== null;
    if (step === 'simulation' || step === 'self-assessment' || step === 'reflection') return !open.has(step);
    return progress.read.includes(step);
  });
}
export const doneSteps = (progress: LessonProgress, draft: QuestionDraft) => done(progress, missing(draft, 'lesson'));
export const doneSourceSteps = (progress: LessonProgress, draft: SourceDraft) => done(progress, sheetGaps(draft, 'lesson'));
export const doneWorkSteps = (kind: LessonWork, progress: LessonProgress, draft: WorkDraft) => done(progress, works[kind].gaps(draft, 'lesson'));

/** How far a student's kept work has got in each lesson and pathway. */
export function keptSteps(slug: MilestoneSlug, progress: LessonProgress): StepId[] {
  if (slug === 'question-builder') return doneSteps(progress, readDraft('lesson').value);
  if (slug === 'source-detective') return doneSourceSteps(progress, readSources('lesson').value);
  if (slug === 'research-report' || slug === 'research-poster')
    return donePath(slug, progress, readWork('research-project', 'exercise').value, readExercise('research-project').savedId !== null);
  const kind = ({ 'evidence-challenge': 'evidence-argument', 'citation-clinic': 'citation-record', 'knowledge-brief': 'knowledge-brief' } as const)[slug];
  return doneWorkSteps(kind, progress, readWork(kind, 'lesson').value);
}
