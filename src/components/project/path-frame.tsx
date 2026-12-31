'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type MouseEvent, type ReactNode } from 'react';
import type { Tone } from '@/components/art/cover';
import { AiGuide } from '@/components/lesson/ai-guide';
import { LessonShell, opensElsewhere, useLesson } from '@/components/lesson/lesson-shell';
import { SaveBox } from '@/components/lesson/save-box';
import { SelfCheck } from '@/components/lesson/self-check';
import { useDraft, type DraftOf } from '@/components/lesson/use-draft';
import { SaveProblem } from '@/components/ui/save-problem';
import { StillAsking } from '@/components/ui/still-asking';
import { TextArea } from '@/components/ui/text-area';
import type { Theory } from '@/components/ui/theory-book';
import { words } from '#content/stage-two/guide';
import { lectures } from '#content/stage-two/lectures';
import { pathRubric } from '#content/stage-two/rubric';
import { poster, report } from '#content/stage-two/sample';
import { t } from '#words';
import { aiWorkPrompt } from '@/lib/ai-prompt';
import { goToPart } from '@/lib/focus';
import type { MissionId } from '@/lib/missions/ids';
import { donePath, projectTitle } from '@/lib/project';
import { works } from '@/lib/save';
import { emptyWork, readExercise, stepsOf, writeExercise } from '@/lib/storage';
import type { ExerciseProgress, PathSlug, PosterStep, ReportStep, StepId, WorkDraft } from '@/lib/types';
import { numbered } from '@/content/lesson-type';
import { LectureParts, lectureTexts, Takeaways } from './lecture';

export type ToolProps = DraftOf<WorkDraft>;
type WorkingStep = ReportStep | PosterStep;
type Props = { slug: PathSlug; name: string; tone: Tone; tools: Partial<Record<WorkingStep, (props: ToolProps) => ReactNode>> };

const work = works['research-project'];
const lessonsOf = (slug: PathSlug) => stepsOf(slug).filter((id): id is WorkingStep => id !== 'lessons' && id !== 'finish');
const titlesOf = (slug: PathSlug, name: string): Partial<Record<StepId, string>> => ({
  lessons: name, finish: t.project.finishTitle, ...Object.fromEntries(lessonsOf(slug).map((id) => [id, t.lecture.name(lectures[id].code, lectures[id].title)])),
});
const titles: Record<PathSlug, Partial<Record<StepId, string>>> = { 'research-report': titlesOf('research-report', 'Research Report'), 'research-poster': titlesOf('research-poster', 'Research Poster') };
/** The mission that practises each step on the real study. Writing and design are done on the student's own work. */
const practise: Partial<Record<WorkingStep, MissionId>> = {
  'read-report': 'report-explorer', ask: 'question-lab', literature: 'literature-studio', method: 'method-designer', data: 'data-lab',
  'read-poster': 'poster-explorer', findings: 'findings-selector', chart: 'chart-studio',
};
const elsewhere: WorkingStep[] = ['read-report', 'read-poster', 'ask']; // steps that do not need the question above them
/** What the student scores after each step. */
const criteria: Partial<Record<WorkingStep, keyof typeof pathRubric>> = {
  ask: 'question', literature: 'literature', method: 'method', data: 'data', write: 'report', findings: 'findings', chart: 'chart', design: 'design', present: 'present',
};

/** **Words** between two stars on each side are bold. */
const strong = (text: string) => text.split('**').map((piece, i) => (i % 2 ? <strong key={i}>{piece}</strong> : piece));

function theoryOf(slug: PathSlug): Theory {
  const steps = lessonsOf(slug);
  const parts = slug === 'research-report' ? report.parts : poster.areas;
  return {
    texts: Object.assign({}, ...steps.map(lectureTexts), Object.fromEntries(parts.flatMap(({ id, text }) => text.map((line, i) => [`part:${id}:${i}`, line])))) as Theory['texts'],
    words: words[slug],
    body: steps.map((id) => (
      <details key={id} className="book-lesson">
        <summary>
          <h3 lang="en" className="voice-3 inline text-2xl leading-tight">
            {lectures[id].code} {lectures[id].title}
          </h3>
        </summary>
        <LectureParts step={id} inBook />
      </details>
    )),
  };
}
export const theories: Record<PathSlug, Theory> = { 'research-report': theoryOf('research-report'), 'research-poster': theoryOf('research-poster') };

/** Both pathways of Stage 2 are ways through one project: what is made in one step is there in the next, and in the other pathway. */
export function PathFrame({ slug, name, tone, tools }: Props) {
  const p = t.project;
  const l = t.lecture;
  const router = useRouter();
  const { draft, update, replace, problem, retry } = useDraft(work, 'exercise');
  const [kept, setKept] = useState(() => readExercise(work.exercise));
  const lesson = useLesson(slug, name, titles[slug]);
  const { step, go, progress, note } = lesson;
  const question = projectTitle(draft);
  const done = donePath(slug, progress, draft, kept.savedId !== null);
  const other: PathSlug = slug === 'research-report' ? 'research-poster' : 'research-report';
  const keep = (next: ExerciseProgress) => (setKept(next), writeExercise(work.exercise, next));

  if (step === 'lessons') {
    const all = lessonsOf(slug);
    const next = all.find((id) => id === progress.step && !done.includes(id)) ?? all.find((id) => !done.includes(id));
    const open = (event: MouseEvent, to: StepId) => {
      if (opensElsewhere(event)) return;
      event.preventDefault();
      go(to);
    };
    return (
      <LessonShell lesson={lesson} tone={tone} done={done} theory={theories[slug]}>
        <p className="max-w-[62ch] text-xl">{l.lead[slug]}</p>
        <ol className="lesson-list">
          {all.map((id) => {
            const { code, title, vi, practice } = lectures[id];
            return (
              <li key={id}>
                <span aria-hidden="true" className={`lesson-code tone-${tone}`}>
                  {code}
                </span>
                <div>
                  <h2 lang="en" className="voice-3 text-[clamp(1.6rem,1.35rem+1vw,2.2rem)] leading-[1.1]">
                    <span className="sr-only">Lesson {code}: </span>
                    {title}
                  </h2>
                  <p className="mt-1.5 text-lg">{vi}</p>
                  <p className="mt-1.5 text-base text-soft">
                    {l.makes}: {practice.product.at(-1)}
                  </p>
                </div>
                <p className="lesson-go">
                  <StillAsking done={done.includes(id)} />
                  <a href={`?step=${id}`} onClick={(e) => open(e, id)} className={id === next ? 'btn' : 'link'}>
                    <span className="tool-all" aria-hidden="true" />
                    {done.includes(id) ? l.again : l.open}
                    <span className="sr-only">: {title}</span>
                  </a>
                </p>
              </li>
            );
          })}
        </ol>
        <a href="?step=finish" onClick={(e) => open(e, 'finish')} className={next ? 'link mt-8' : 'btn mt-8'}>
          {l.save}
        </a>
      </LessonShell>
    );
  }

  if (step === 'finish')
    return (
      <>
        <LessonShell lesson={lesson} tone={tone} done={done} theory={theories[slug]}>
          <p className="max-w-[66ch]">{p.finishLead}</p>
          <p className="mt-3 font-semibold">{p.parts(done.filter((id) => id !== 'finish').length, lessonsOf(slug).length)}</p>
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
              go('lessons');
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
  const { vi, lead, sheet, goals, keep: points = [], parts, practice } = lectures[now];
  const criterion = criteria[now];
  const Tool = tools[now]!;
  const inside = [...parts.map(({ title }, i) => ({ id: `part-${i}`, title: numbered(i, title) })), { id: 'practice', title: l.practice }, { id: 'takeaways', title: l.takeaways }];
  return (
    <>
      <LessonShell lesson={lesson} tone={tone} done={done} theory={theories[slug]}>
        <div className="no-print">
          <div className="mb-14 grid grid-cols-1 items-start gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_28rem]">
            <div>
              {vi !== lectures[now].title && <p className="voice-3 font-head text-[clamp(1.5rem,1.2rem+1.3vw,2.3rem)] leading-[1.16]">{vi}</p>}
              {lead && <p className="mt-4 max-w-[60ch] text-lg">{lead}</p>}
              {practise[now] && (
                <div className="panel cut tone-yellow mt-6">
                  <p className="font-semibold">{l.should}</p>
                  <Link href={`/simulation/${practise[now]}/`} className="link mt-1 text-xl font-bold">
                    {t.mission.practiseFirst(t.works[practise[now]].name)}
                  </Link>
                </div>
              )}
              <nav aria-label={l.inside} className="mt-6">
                <h2 className="font-body text-base font-semibold">{l.inside}</h2>
                <ul>
                  {inside.map(({ id, title }) => (
                    <li key={id}>
                      <button type="button" className="link text-start" onClick={() => goToPart(id)}>
                        {title}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            <div className="grid gap-6">
              {([[l.goals, goals], [l.keep, points]] as const).map(([title, lines]) => lines.length > 0 && (
                <div key={title} className={`panel cut ${title === l.keep ? 'tone-green' : 'tone-mint'}`}>
                  <h2 className="voice-3 text-2xl">{title}</h2>
                  <ul className="mt-2 grid list-disc gap-1.5 pl-5 marker:text-current">
                    {lines.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <LectureParts step={now} />
          <section aria-labelledby="practice" className="max-w-[66ch]">
            <h2 id="practice" tabIndex={-1} className="section-title">
              {l.practice}
            </h2>
            {practice.lead && <p className="mt-4 text-lg">{strong(practice.lead)}</p>}
            <ol className="mt-3 grid list-decimal gap-1.5 pl-6 text-lg marker:text-current empty:hidden">
              {practice.steps.map((line) => (
                <li key={line}>{strong(line)}</li>
              ))}
            </ol>
            {practice.product.map((line) => (
              <p key={line} className="mt-4 text-lg">
                <strong className="font-semibold">{l.product}:</strong> {line}
              </p>
            ))}
            {!elsewhere.includes(now) &&
              (question ? (
                <div className="mt-6">
                  <p className="text-base text-soft">{p.rq}</p>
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
          </section>
        </div>
        <div className="mt-10">
          {sheet && <h2 className="no-print section-title mb-6">{sheet}</h2>}
          <Tool draft={draft} update={update} />
        </div>
        {criterion && (
          <section aria-labelledby="self-check" className="no-print mt-16">
            <h2 id="self-check" className="section-title mb-6">
              {p.check[criterion]}
            </h2>
            <SelfCheck rubric={{ [criterion]: pathRubric[criterion] }} scores={draft.scores} onChange={(scores) => update({ scores: { ...draft.scores, ...scores } })} />
          </section>
        )}
        <Takeaways step={now} />
      </LessonShell>
      <SaveProblem why={problem} onRetry={retry} />
    </>
  );
}
