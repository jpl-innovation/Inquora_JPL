'use client';

import type { ReactNode } from 'react';
import type { Tone } from '@/components/art/cover';
import { AiGuide } from '@/components/lesson/ai-guide';
import { ExercisePage } from '@/components/lesson/exercise-page';
import { LessonShell, useLesson } from '@/components/lesson/lesson-shell';
import { Quiz } from '@/components/lesson/quiz';
import { SaveBox } from '@/components/lesson/save-box';
import { SelfCheck } from '@/components/lesson/self-check';
import { SelfCheckOverview } from '@/components/lesson/self-check-overview';
import { useDraft, type DraftOf } from '@/components/lesson/use-draft';
import { MissionLink } from '@/components/mission/mission-link';
import { SaveProblem } from '@/components/ui/save-problem';
import type { LessonContent } from '@/content/lesson-type';
import { t } from '#words';
import { aiWorkPrompt } from '@/lib/ai-prompt';
import { doneWorkSteps, stepOf } from '@/lib/lesson';
import { missionsOf } from '@/lib/missions';
import { works } from '@/lib/save';
import { emptyWork } from '@/lib/storage';
import type { MilestoneSlug, LessonWork, WorkDraft } from '@/lib/types';
import { workTitle } from '@/lib/worksheet';
import { theoryOf, WorkConcepts, WorkIntro, WorkReflection } from './reading';

type Tool = (props: DraftOf<WorkDraft>) => ReactNode;
type Props = { slug: MilestoneSlug; kind: LessonWork; name: string; tone: Tone; content: LessonContent; Case: () => ReactNode; Tool: Tool; extra?: ReactNode };

/** Lessons 3 to 5: the same six steps, with a quiz under the reading and a practice tool of their own. */
export function WorkLesson({ slug, kind, name, tone, content, Case, Tool, extra }: Props) {
  const work = works[kind];
  const { draft, update, replace, problem, retry } = useDraft(work, 'lesson');
  const lesson = useLesson(slug, name, content.titles);
  const { step, go, progress, note } = lesson;
  const props = { draft, update };
  const made = workTitle(kind, draft);
  const c = t.workCheck;

  return (
    <>
      <LessonShell lesson={lesson} tone={tone} done={doneWorkSteps(kind, progress, draft)} theory={theoryOf(content, extra)}>
        {step === 'intro' && <WorkIntro {...props} lesson={content} />}
        {step === 'concepts' && (
          <>
            <WorkConcepts opening={content.opening} concepts={content.concepts} extra={extra} />
            <Quiz title={content.tryIt}>
              <Case />
            </Quiz>
          </>
        )}
        {step === 'simulation' && <Tool {...props} />}
        {step === 'self-assessment' && (
          <>
            <p className="max-w-[66ch]">{made ? c.lead : c.none}</p>
            {!made && (
              <button type="button" className="btn btn-quiet mt-4 mb-8 max-sm:w-full" onClick={() => go('simulation')}>
                {t.selfCheck.goWrite}
              </button>
            )}
            {made && (
              <div className="panel cut tone-ink my-8">
                <h2 className="font-body text-base font-normal">{t.works[kind].name}</h2>
                <p className="voice-3 mt-1 line-clamp-6 font-head text-[clamp(1.6rem,1.2rem+1.6vw,2.5rem)] leading-[1.18] wrap-anywhere">{made}</p>
              </div>
            )}
            <SelfCheck rubric={content.rubric} scores={draft.scores} onChange={(scores) => update({ scores })} />
            <SelfCheckOverview rubric={content.rubric} scores={draft.scores} onAgain={() => go('simulation')} onNext={() => go('reflection')} />
            <AiGuide prompt={aiWorkPrompt(kind, draft)} />
          </>
        )}
        {step === 'reflection' && <WorkReflection {...props} ask={content.reflection} now={made} />}
        {step === 'save' && (
          <>
            <p className="mb-8 max-w-[66ch]">{t.works[kind].lead}</p>
            <SaveBox
              work={work}
              draft={draft}
              label={made}
              tone={tone}
              madeIn="lesson"
              savedId={progress.savedId}
              onSaved={(record) => note({ savedId: record.id, completedAt: progress.completedAt ?? record.updatedAt })}
              onFix={(gap) => go(stepOf(gap), gap)}
              onNew={() => {
                replace(emptyWork());
                note({ savedId: null });
                go('intro');
              }}
            />
            <MissionLink id={missionsOf(slug)[0]!} />
          </>
        )}
      </LessonShell>
      <SaveProblem why={problem} onRetry={retry} />
    </>
  );
}

/** The tool of a lesson on its own, with a self-check that can be skipped. */
export function WorkExercise({ kind, tone, start, content, Tool, extra }: Pick<Props, 'kind' | 'tone' | 'content' | 'Tool' | 'extra'> & { start: string }) {
  return (
    <ExercisePage work={works[kind]} title={content.titles.simulation} tone={tone} theory={theoryOf(content, extra)} label={(draft) => workTitle(kind, draft)} fresh={emptyWork} start={start}>
      {(props) => (
        <>
          <Tool {...props} />
          <section aria-labelledby="self-check" className="mt-16">
            <h2 id="self-check" className="section-title">
              {t.workCheck.exercise}
            </h2>
            <p className="mt-3 mb-8 max-w-[66ch]">{t.workCheck.exerciseLead}</p>
            <SelfCheck rubric={content.rubric} scores={props.draft.scores} onChange={(scores) => props.update({ scores })} />
            <SelfCheckOverview rubric={content.rubric} scores={props.draft.scores} />
          </section>
        </>
      )}
    </ExercisePage>
  );
}
