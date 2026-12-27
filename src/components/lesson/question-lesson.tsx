'use client';

import { QuestionBuilder } from '@/components/question-builder/question-builder';
import { Reflection } from '@/components/question-builder/reflection';
import { SaveProblem } from '@/components/ui/save-problem';
import { rubric, video } from '#content/question-builder/lesson';
import { topics } from '#content/question-builder/topics';
import { t } from '#words';
import { aiPrompt } from '@/lib/ai-prompt';
import { classAsks } from '@/lib/class';
import { doneSteps, stepOf } from '@/lib/lesson';
import { profiles } from '@/lib/save';
import { emptyDraft } from '@/lib/storage';
import type { LessonStep } from '@/lib/types';
import { AiGuide } from './ai-guide';
import { LessonShell, useLesson } from './lesson-shell';
import { CaseStudy, Concepts, Intro, theory } from './reading';
import { MissionLink } from '@/components/mission/mission-link';
import { SaveBox } from './save-box';
import { SelfCheck } from './self-check';
import { useDraft } from './use-draft';
import { Video } from './video';

const titles: Record<LessonStep, string> = {
  intro: t.intro.title,
  video: t.video.title,
  concepts: t.concepts.title,
  'case-study': t.caseStudy.title,
  simulation: t.simulation.title,
  'self-assessment': t.selfCheck.title,
  reflection: t.reflection.title,
  save: t.works['inquiry-profile'].title,
};

export function QuestionLesson() {
  const { draft, update, replace, problem, retry } = useDraft(profiles, 'lesson');
  const lesson = useLesson('question-builder', 'The Question Builder', titles);
  const { step, go, progress, note } = lesson;
  const props = { draft, update };
  const open = classAsks(draft, topics).filter((x) => x !== null);

  return (
    <>
      <LessonShell lesson={lesson} tone="yellow" done={doneSteps(progress, draft)} theory={theory}>
        {step === 'intro' && <Intro {...props} />}
        {step === 'video' && <Video video={video} />}
        {step === 'concepts' && <Concepts />}
        {step === 'case-study' && <CaseStudy />}
        {step === 'simulation' && <QuestionBuilder {...props} />}
        {step === 'self-assessment' && (
          <>
            <p className="max-w-[66ch]">{t.selfCheck.lead}</p>
            {draft.question.trim() ? (
              <div className="panel cut tone-ink my-8">
                <h2 className="font-body text-base font-normal">{t.selfCheck.yours}</h2>
                <p lang={draft.lang} className="voice-3 mt-1 font-head text-[clamp(1.8rem,1.3rem+2vw,2.9rem)] leading-[1.14]">
                  {draft.question}
                </p>
                {open.length > 0 && <p className="mt-4 max-w-[66ch] text-base">{t.selfCheck.classNote(open.join(' '))}</p>}
              </div>
            ) : (
              <div className="my-8">
                <p>{t.selfCheck.noQuestion}</p>
                <button type="button" className="link" onClick={() => go('simulation')}>
                  {t.selfCheck.goWrite}
                </button>
              </div>
            )}
            <SelfCheck rubric={rubric} scores={draft.scores} onChange={(scores) => update({ scores })} />
            <AiGuide prompt={aiPrompt(draft)} />
          </>
        )}
        {step === 'reflection' && <Reflection {...props} />}
        {step === 'save' && (
          <>
            <p className="mb-8 max-w-[66ch]">{t.works['inquiry-profile'].lead}</p>
            <SaveBox
              work={profiles}
              draft={draft}
              label={draft.question}
              tone="yellow"
              madeIn="lesson"
              savedId={progress.savedId}
              onSaved={(record) => note({ savedId: record.id, completedAt: progress.completedAt ?? record.updatedAt })}
              onFix={(gap) => go(stepOf(gap), gap)}
              onNew={() => {
                replace({ ...emptyDraft(), lang: draft.lang });
                note({ savedId: null });
                go('intro');
              }}
            />
            <MissionLink id="question-mission" />
          </>
        )}
      </LessonShell>
      <SaveProblem why={problem} onRetry={retry} />
    </>
  );
}
