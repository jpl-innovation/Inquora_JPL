import { missing, type Missing } from './profile.ts';
import { donePath } from './project.ts';
import { works } from './save.ts';
import { readDraft, readExercise, readWork, STEPS } from './storage.ts';
import type { LessonProgress, LessonStep, MilestoneSlug, QuestionDraft, StepId, LessonWork, WorkDraft } from './types.ts';

/** Where to go to fix a missing part. */
export const stepOf = (part: Missing | (string & {})): LessonStep => (part === 'scores' ? 'self-assessment' : part === 'reflection' ? 'reflection' : 'simulation');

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
/** Read once the student moved on, practised once nothing in the practice is open, looked back once it is saved. */
export function doneSourceSteps(progress: LessonProgress): StepId[] {
  const practice = works['paper-detective'];
  const steps: [StepId, boolean][] = [
    ['read', progress.read.includes('read')],
    ['practise', practice.gaps(practice.read('exercise').value, 'exercise').length === 0],
    ['look-back', progress.completedAt !== null],
  ];
  return steps.flatMap(([step, is]) => (is ? [step] : []));
}
export const doneWorkSteps = (kind: LessonWork, progress: LessonProgress, draft: WorkDraft) => done(progress, works[kind].gaps(draft, 'lesson'));

/** How far a student's kept work has got in each lesson and pathway. */
export function keptSteps(slug: MilestoneSlug, progress: LessonProgress): StepId[] {
  if (slug === 'question-builder') return doneSteps(progress, readDraft('lesson').value);
  if (slug === 'source-detective') return doneSourceSteps(progress);
  if (slug === 'research-report' || slug === 'research-poster')
    return donePath(slug, progress, readWork('research-project', 'exercise').value, readExercise('research-project').savedId !== null);
  const kind = ({ 'evidence-challenge': 'evidence-argument', 'citation-clinic': 'citation-record', 'knowledge-brief': 'knowledge-brief' } as const)[slug];
  return doneWorkSteps(kind, progress, readWork(kind, 'lesson').value);
}
