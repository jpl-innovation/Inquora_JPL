'use client';

import { useState } from 'react';
import { Judge } from '@/components/worksheet/judge';
import { WorkExercise, WorkLesson } from '@/components/worksheet/work-lesson';
import { joined, lesson, roles, three } from '#content/knowledge-brief/lesson';
import { t } from '#words';
import { BriefEditor } from './brief-editor';

/** Three summaries side by side, then the same three joined into one paragraph. */
function BriefCase() {
  const b = t.brief;
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [together, setTogether] = useState(false);
  return (
    <>
      <p className="max-w-[66ch]">{b.caseLead}</p>
      <h3 className="mt-8 text-2xl">{b.caseAsk}</h3>
      <Judge id="cases" label={b.caseAsk} items={three} kinds={roles} picked={(id) => picked[id]} onPick={(id, kind) => setPicked((now) => ({ ...now, [id]: kind }))} one />
      <button type="button" className="btn mt-8 max-sm:w-full" aria-expanded={together} onClick={() => setTogether(!together)}>
        {together ? b.caseBack : b.caseDo}
      </button>
      <div role="status">
        {together && (
          <div className="swap">
            <div className="panel cut tone-yellow mt-8 text-xl leading-normal">
              {joined.map((text, i) => (
                <p key={text} className={i ? 'mt-3' : ''}>
                  {text}
                </p>
              ))}
            </div>
            <p className="mt-6 max-w-[66ch] text-lg">{b.caseTurn}</p>
          </div>
        )}
      </div>
    </>
  );
}

const it = { kind: 'knowledge-brief', tone: 'ink', content: lesson, Tool: BriefEditor } as const;
export const BriefLesson = () => <WorkLesson {...it} slug="knowledge-brief" name="The Knowledge Brief" Case={BriefCase} />;
export const BriefExercise = () => <WorkExercise {...it} start="sources" />;
