'use client';

import { useState } from 'react';
import { WorkExercise, WorkLesson } from '@/components/worksheet/work-lesson';
import { joined, lesson, three } from '@/content/knowledge-brief/lesson';
import { t } from '@/i18n/vi';
import { BriefEditor } from './brief-editor';

const roles = ['Điểm chung', 'Điểm khác'];

/** Three summaries side by side, then the same three joined into one paragraph. */
function BriefCase() {
  const b = t.brief;
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [together, setTogether] = useState(false);
  return (
    <>
      <p className="max-w-[66ch] text-xl">{b.caseLead}</p>
      <h2 className="section-title mt-10">{b.caseAsk}</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {three.map(({ id, text, role }) => (
          <fieldset key={id} className="judge flex flex-col">
            <legend className="sr-only">{text}</legend>
            <p aria-hidden="true" className="mb-4 text-lg leading-snug font-semibold">
              {text}
            </p>
            <div className="choices mt-auto">
              {roles.map((name) => (
                <label key={name} className="choice">
                  <input type="radio" className="sr-only" name={`case-${id}`} checked={picked[id] === name} onChange={() => setPicked((now) => ({ ...now, [id]: name }))} />
                  <span className="font-semibold leading-tight">{name}</span>
                </label>
              ))}
            </div>
            <p role="status" className="mt-3 text-base empty:hidden">
              {picked[id] && (picked[id] === role ? t.judge.same : t.judge.other(role))}
            </p>
          </fieldset>
        ))}
      </div>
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
