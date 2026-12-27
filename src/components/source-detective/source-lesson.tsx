'use client';

import { AiGuide } from '@/components/lesson/ai-guide';
import { LessonShell, useLesson } from '@/components/lesson/lesson-shell';
import { SaveBox } from '@/components/lesson/save-box';
import { SelfCheck } from '@/components/lesson/self-check';
import { useDraft } from '@/components/lesson/use-draft';
import { Video } from '@/components/lesson/video';
import { MissionLink } from '@/components/mission/mission-link';
import { SaveProblem } from '@/components/ui/save-problem';
import { rubric, video } from '#content/source-detective/lesson';
import { sources } from '#content/source-detective/sources';
import { t } from '#words';
import { aiSourcePrompt } from '@/lib/ai-prompt';
import { doneSourceSteps, stepOf } from '@/lib/lesson';
import { sheets } from '@/lib/save';
import { emptySources } from '@/lib/storage';
import { EvaluationTable } from './evaluation-table';
import { SourceCase, SourceConcepts, SourceIntro, theory } from './reading';
import { SourceReflection } from './source-reflection';

export function SourceLesson() {
  const { draft, update, replace, problem, retry } = useDraft(sheets, 'lesson');
  const lesson = useLesson('source-detective', 'The Source Detective', t.sourceTitles);
  const { step, go, progress, note } = lesson;
  const props = { draft, update };
  const chosen = draft.chosen && sources[draft.chosen].title;
  const c = t.sourceCheck;

  return (
    <>
      <LessonShell lesson={lesson} tone="green" done={doneSourceSteps(progress, draft)} theory={theory}>
        {step === 'intro' && <SourceIntro {...props} />}
        {step === 'video' && <Video video={video} />}
        {step === 'concepts' && <SourceConcepts />}
        {step === 'case-study' && <SourceCase />}
        {step === 'simulation' && <EvaluationTable {...props} />}
        {step === 'self-assessment' && (
          <>
            <p className="max-w-[66ch]">{c.lead}</p>
            {chosen ? (
              <div className="panel cut tone-ink my-8">
                <h2 className="font-body text-base font-normal">{c.yours}</h2>
                <p className="voice-3 mt-1 font-head text-[clamp(1.8rem,1.3rem+2vw,2.9rem)] leading-[1.14]">{chosen}</p>
                {draft.why.trim() && <p className="mt-4 max-w-[66ch] wrap-anywhere">{draft.why}</p>}
              </div>
            ) : (
              <div className="my-8">
                <p>{c.none}</p>
                <button type="button" className="link" onClick={() => go('simulation')}>
                  {c.go}
                </button>
              </div>
            )}
            <SelfCheck rubric={rubric} scores={draft.scores} onChange={(scores) => update({ scores })} />
            <AiGuide prompt={aiSourcePrompt(draft)} />
          </>
        )}
        {step === 'reflection' && <SourceReflection {...props} />}
        {step === 'save' && (
          <>
            <p className="mb-8 max-w-[66ch]">{t.works['source-sheet'].lead}</p>
            <SaveBox
              work={sheets}
              draft={draft}
              label={chosen ?? ''}
              tone="green"
              madeIn="lesson"
              savedId={progress.savedId}
              onSaved={(record) => note({ savedId: record.id, completedAt: progress.completedAt ?? record.updatedAt })}
              onFix={(gap) => go(stepOf(gap), gap)}
              onNew={() => {
                replace(emptySources());
                note({ savedId: null });
                go('intro');
              }}
            />
            <MissionLink id="paper-detective" />
          </>
        )}
      </LessonShell>
      <SaveProblem why={problem} onRetry={retry} />
    </>
  );
}
