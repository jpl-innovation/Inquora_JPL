'use client';

import { useState } from 'react';
import { Judge } from '@/components/worksheet/judge';
import { WorkExercise, WorkLesson } from '@/components/worksheet/work-lesson';
import { cases, caseSource, judgements, lesson } from '@/content/citation-clinic/lesson';
import { t } from '@/i18n/vi';
import { CitationBuilder } from './citation-builder';

/** One sentence of a source, used in three ways. */
function CitationCase() {
  const c = t.citation;
  const [picked, setPicked] = useState<Record<string, string>>({});
  const all = cases.every(({ id }) => picked[id]);
  return (
    <>
      <p className="max-w-[66ch] text-xl">{c.caseLead}</p>
      <figure className="panel cut tone-ink mt-8">
        <figcaption className="text-base">{c.caseSource}</figcaption>
        <blockquote lang="en" className="voice-1 mt-2 font-head text-[clamp(1.5rem,1.2rem+1.4vw,2.4rem)] leading-tight">
          {caseSource}
        </blockquote>
      </figure>
      <h2 className="section-title mt-12">{c.caseAsk}</h2>
      <Judge id="cases" label={c.caseAsk} items={cases} kinds={judgements} picked={(id) => picked[id]} onPick={(id, kind) => setPicked((now) => ({ ...now, [id]: kind }))} lang="en" one />
      <div role="status">{all && <p className="panel cut tone-yellow swap mt-8 text-xl">{c.caseTurn}</p>}</div>
    </>
  );
}

const it = { kind: 'citation-record', tone: 'sky', content: lesson, Tool: CitationBuilder } as const;
export const CitationLesson = () => <WorkLesson {...it} slug="citation-clinic" name="The Citation Clinic" Case={CitationCase} />;
export const CitationExercise = () => <WorkExercise {...it} start="source-form" />;
