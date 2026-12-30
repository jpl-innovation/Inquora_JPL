'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { LessonShell, useLesson } from '@/components/lesson/lesson-shell';
import { Recall } from '@/components/lesson/recall';
import { SaveBox } from '@/components/lesson/save-box';
import { useDraft } from '@/components/lesson/use-draft';
import { SaveProblem } from '@/components/ui/save-problem';
import { TextArea } from '@/components/ui/text-area';
import { recall } from '#content/source-detective/reading';
import { t } from '#words';
import { doneSourceSteps } from '@/lib/lesson';
import { blockNames, missionTitle, missions } from '@/lib/missions';
import { findSaved, works } from '@/lib/save';
import { emptyWork, readExercise, writeExercise } from '@/lib/storage';
import { SourceReading, theory } from './reading';

const PRACTICE = 'paper-detective';

/** Lesson 2 in three steps: one long reading, one practice on a real paper, and a look back. What the student writes here is kept with the practice. */
export function SourceLesson() {
  const work = works[PRACTICE];
  const mission = missions[PRACTICE];
  const { draft, update, replace, problem, retry } = useDraft(work, 'exercise');
  const [kept, setKept] = useState(() => readExercise(PRACTICE));
  const lesson = useLesson('source-detective', 'The Source Detective', t.sourceTitles);
  const { step, go, progress, note } = lesson;
  const done = doneSourceSteps(progress);
  const practised = done.includes('practise');
  const answer = missionTitle(PRACTICE, draft);
  const { practise: p, save: s } = t.short;
  const r = t.sourceReflection;
  const first = draft.texts.first?.trim();
  // Saved in the simulation before this lesson had three steps: there is nothing left to save here, so arriving is enough.
  const record = findSaved(work, kept.savedId);
  const settled = step === 'look-back' && progress.completedAt === null && record !== null && work.same(draft, record);
  useEffect(() => {
    if (settled) note({ completedAt: new Date().toISOString() });
  }, [settled, note]);
  function keep(next: typeof kept) {
    setKept(next);
    writeExercise(PRACTICE, next);
  }

  return (
    <>
      <LessonShell lesson={lesson} tone="green" done={done} theory={theory}>
        {step === 'read' && <SourceReading draft={draft} update={update} />}
        {step === 'practise' && (
          <>
            <p className="max-w-[66ch] text-xl">{p.lead}</p>
            <section aria-labelledby="tables" className="panel cut tone-mint mt-8">
              <h2 id="tables" className="section-title">
                {t.short.tables.title}
              </h2>
              <p className="mt-2 max-w-[66ch]">{t.short.tables.text}</p>
              <Link href="/simulation/evaluation-table/" className="btn btn-quiet mt-5 max-sm:w-full">
                {t.short.tables.go}
              </Link>
            </section>
            <section aria-labelledby="practice" className="panel cut tone-sky mt-6">
              <h2 id="practice" className="section-title">
                {t.short.paper}
              </h2>
              <p className="mt-2">{p.time(mission.minutes)}</p>
              <ol className="mt-4 list-decimal pl-6 text-lg">
                {mission.stages.map(({ id, title }) => (
                  <li key={id}>{title}</li>
                ))}
              </ol>
              <Link href={`/simulation/${PRACTICE}/`} className={`btn mt-6 max-sm:w-full ${practised ? 'btn-quiet' : ''}`}>
                {practised ? p.again : p.start}
              </Link>
            </section>
            {practised && (
              <section aria-labelledby="yours" className="panel cut tone-yellow mt-6">
                <h2 id="yours" className="font-body text-base font-normal">
                  {p.yours}
                </h2>
                <p className="mt-2 max-w-[60ch] text-xl font-semibold whitespace-pre-line wrap-anywhere">{answer}</p>
              </section>
            )}
          </>
        )}
        {step === 'look-back' && (
          <>
            <Recall all={recall} onRead={(at) => go('read', `part-${at}`)} />
            <section aria-labelledby="next-time" className="mt-14">
              <h2 id="next-time" className="section-title">
                {t.sourceTitles.reflection}
              </h2>
              <p className="mt-3 max-w-[66ch]">
                {first ? (
                  <>
                    {r.first}: <span className="font-semibold wrap-anywhere">{first}</span>
                  </>
                ) : (
                  r.noFirst
                )}
              </p>
              <div className="mt-6 grid max-w-[46rem] grid-cols-1 gap-7">
                <TextArea id="reflection" {...r.next} value={draft.reflection} onChange={(reflection) => update({ reflection })} />
                <TextArea id="helpUsed" {...t.reflection.helpUsed} value={draft.helpUsed} onChange={(helpUsed) => update({ helpUsed })} />
              </div>
            </section>
            <section aria-labelledby="save" className="mt-14">
              <h2 id="save" className="section-title">
                {s.title}
              </h2>
              <p className="mt-3 mb-8 max-w-[66ch]">{s.lead}</p>
              <SaveBox
                work={work}
                draft={draft}
                label={answer}
                tone={mission.tone}
                madeIn="exercise"
                savedId={kept.savedId}
                words={blockNames(mission)}
                missing={t.short.missing}
                onSaved={(record) => {
                  keep({ savedId: record.id, finishedAt: kept.finishedAt ?? record.updatedAt });
                  note({ completedAt: progress.completedAt ?? record.updatedAt });
                }}
                onFix={() => go('practise')}
                onNew={() => {
                  replace(emptyWork());
                  keep({ ...kept, savedId: null });
                  go('read');
                }}
              />
            </section>
          </>
        )}
      </LessonShell>
      <SaveProblem why={problem} onRetry={retry} />
    </>
  );
}
