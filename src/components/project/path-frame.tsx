'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type ReactNode } from 'react';
import type { Tone } from '@/components/art/cover';
import { AiGuide } from '@/components/lesson/ai-guide';
import { LessonShell, useLesson } from '@/components/lesson/lesson-shell';
import { SaveBox } from '@/components/lesson/save-box';
import { SelfCheck } from '@/components/lesson/self-check';
import { useDraft, type DraftOf } from '@/components/lesson/use-draft';
import { Readable } from '@/components/ui/readable';
import { SaveProblem } from '@/components/ui/save-problem';
import { StillAsking } from '@/components/ui/still-asking';
import { TextArea } from '@/components/ui/text-area';
import type { Theory } from '@/components/ui/theory-book';
import { guide, words } from '#content/stage-two/guide';
import { pathRubric } from '#content/stage-two/rubric';
import { poster, report } from '#content/stage-two/sample';
import { t } from '#words';
import { aiWorkPrompt } from '@/lib/ai-prompt';
import type { MissionId } from '@/lib/missions/ids';
import { donePath, projectTitle } from '@/lib/project';
import { works } from '@/lib/save';
import { emptyWork, readExercise, stepsOf, writeExercise } from '@/lib/storage';
import type { ExerciseProgress, PathSlug, PosterStep, ReportStep, StepId, WorkDraft } from '@/lib/types';

export type ToolProps = DraftOf<WorkDraft>;
type WorkingStep = ReportStep | PosterStep;
type Props = { slug: PathSlug; name: string; tone: Tone; tools: Partial<Record<WorkingStep, (props: ToolProps) => ReactNode>> };

const work = works['research-project'];
const titles: Partial<Record<StepId, string>> = {
  ...(Object.fromEntries(Object.entries(guide).map(([step, { title }]) => [step, title])) as Partial<Record<StepId, string>>),
  finish: t.project.finishTitle,
};
/** The mission that practises each step on the real study. Writing and design are done on the student's own work. */
const practise: Partial<Record<WorkingStep, MissionId>> = {
  'read-report': 'report-explorer', ask: 'question-lab', literature: 'literature-studio', method: 'method-designer', data: 'data-lab',
  'read-poster': 'poster-explorer', findings: 'findings-selector', chart: 'chart-studio',
};
const elsewhere: WorkingStep[] = ['read-report', 'read-poster', 'ask']; // steps that do not need the question above them

/** What a step teaches, line by line. */
const Learn = ({ step }: { step: WorkingStep }) => (
  <ul className="mt-2 list-disc pl-5 marker:text-ink">
    {guide[step].learn.map((line, i) => (
      <li key={line} className="mt-1">
        <Readable at={`${step}:${i}`} />
      </li>
    ))}
  </ul>
);
function theoryOf(slug: PathSlug): Theory {
  const steps = stepsOf(slug).filter((id): id is WorkingStep => id !== 'finish');
  const parts = slug === 'research-report' ? report.parts : poster.areas;
  const named = (id: string, lines: string[]) => lines.map((line, i) => [`${id}:${i}`, line]);
  return {
    texts: Object.fromEntries([...steps.flatMap((id) => named(id, guide[id].learn)), ...parts.flatMap(({ id, text }) => named(`part:${id}`, text))]),
    words: words[slug],
    body: steps.map((id) => (
      <section key={id} className="mb-7">
        <h3 className="text-2xl">{guide[id].title}</h3>
        <Learn step={id} />
      </section>
    )),
  };
}
export const theories: Record<PathSlug, Theory> = { 'research-report': theoryOf('research-report'), 'research-poster': theoryOf('research-poster') };

/** Both pathways of Stage 2 are ways through one project: what is made in one step is there in the next, and in the other pathway. */
export function PathFrame({ slug, name, tone, tools }: Props) {
  const p = t.project;
  const router = useRouter();
  const { draft, update, replace, problem, retry } = useDraft(work, 'exercise');
  const [kept, setKept] = useState(() => readExercise(work.exercise));
  const lesson = useLesson(slug, name, titles);
  const { step, go, progress, note } = lesson;
  const question = projectTitle(draft);
  const done = donePath(slug, progress, draft, kept.savedId !== null);
  const other: PathSlug = slug === 'research-report' ? 'research-poster' : 'research-report';
  const keep = (next: ExerciseProgress) => (setKept(next), writeExercise(work.exercise, next));

  if (step === 'finish')
    return (
      <>
        <LessonShell lesson={lesson} tone={tone} done={done} theory={theories[slug]}>
          <p className="max-w-[66ch]">{p.finishLead}</p>
          <p className="mt-3 font-semibold">{p.parts(done.filter((id) => id !== 'finish').length, stepsOf(slug).length - 1)}</p>
          <div className="my-8 grid max-w-[46rem] grid-cols-1 gap-7">
            <TextArea id="reflection" {...p.reflect} value={draft.reflection} onChange={(reflection) => update({ reflection })} />
            <TextArea id="helpUsed" {...t.reflection.helpUsed} value={draft.helpUsed} onChange={(helpUsed) => update({ helpUsed })} />
          </div>
          <SaveBox
            work={work}
            draft={draft}
            label={question}
            tone={tone}
            madeIn="exercise"
            savedId={kept.savedId}
            onSaved={(record) => {
              keep({ savedId: record.id, finishedAt: kept.finishedAt ?? record.updatedAt });
              note({ savedId: record.id, completedAt: progress.completedAt ?? record.updatedAt });
            }}
            onFix={() => (slug === 'research-report' ? go('ask', 'question') : router.push('/milestones/research-report/?step=ask'))}
            onNew={() => {
              replace(emptyWork());
              keep({ savedId: null, finishedAt: null });
              note({ savedId: null, completedAt: null });
              go(stepsOf(slug)[0]!);
            }}
          />
          <Link href={`/milestones/${other}/`} className="link mt-10">
            {slug === 'research-report' ? p.toPoster : p.toReport}
          </Link>
          <AiGuide prompt={aiWorkPrompt('research-project', draft)} />
        </LessonShell>
        <SaveProblem why={problem} onRetry={retry} />
      </>
    );

  const now = step as WorkingStep;
  const { milestone, lead, criterion } = guide[now];
  const Tool = tools[now]!;
  return (
    <>
      <LessonShell lesson={lesson} tone={tone} done={done} theory={theories[slug]}>
        <div className="no-print grid grid-cols-1 items-start gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_26rem]">
          <div>
            <p lang="en" className="font-semibold">
              {milestone}
            </p>
            <p className="mt-1 text-xl">{lead}</p>
            {practise[now] && (
              <Link href={`/simulation/${practise[now]}/`} className="link mt-3">
                {t.mission.practiseFirst(t.works[practise[now]].name)}
              </Link>
            )}
            {!elsewhere.includes(now) &&
              (question ? (
                <div className="mt-6">
                  <p className="text-base text-soft">Research question</p>
                  <p className="voice-3 font-head text-[clamp(1.4rem,1.15rem+1vw,2rem)] leading-[1.18] wrap-anywhere">{question}</p>
                </div>
              ) : (
                <p className="mt-6 flex flex-wrap items-center gap-x-3">
                  <StillAsking />
                  {p.noQuestion}
                  {slug === 'research-report' ? (
                    <button type="button" className="link" onClick={() => go('ask', 'question')}>
                      {p.goAsk}
                    </button>
                  ) : (
                    <Link href="/milestones/research-report/?step=ask" className="link">
                      {p.goAsk}
                    </Link>
                  )}
                </p>
              ))}
          </div>
          <div className="panel cut tone-mint">
            <h2 className="voice-3 text-2xl">{p.learn}</h2>
            <Learn step={now} />
          </div>
        </div>
        <div className="mt-12">
          <Tool draft={draft} update={update} />
        </div>
        {criterion && (
          <section aria-labelledby="self-check" className="no-print mt-16">
            <h2 id="self-check" className="section-title mb-6">
              {p.check}
            </h2>
            <SelfCheck rubric={{ [criterion]: (pathRubric as Record<string, (typeof pathRubric)['question']>)[criterion]! }} scores={draft.scores} onChange={(scores) => update({ scores: { ...draft.scores, ...scores } })} />
          </section>
        )}
      </LessonShell>
      <SaveProblem why={problem} onRetry={retry} />
    </>
  );
}
