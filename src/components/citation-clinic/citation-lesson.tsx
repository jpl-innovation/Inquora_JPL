'use client';

import { useState } from 'react';
import { Judge } from '@/components/worksheet/judge';
import { RefLine } from '@/components/worksheet/ref-line';
import { WorkExercise, WorkLesson } from '@/components/worksheet/work-lesson';
import { cases, caseSource, caseSourceVi, compare, judgements, lesson, sourcesVi } from '#content/citation-clinic/lesson';
import { t } from '#words';
import { named } from '@/lib/named';
import { CitationBuilder } from './citation-builder';

const c = t.citation;

/** One sentence of a source, quoted, paraphrased, and paraphrased the wrong way. */
const Compare = (
  <section aria-labelledby="compare" className="reading-part">
    <h2 id="compare" className="section-title">
      {c.compareTitle}
    </h2>
    <p className="mt-3 max-w-[66ch]">{c.compareLead}</p>
    <div className="cornell">
      <div className="worked">
        <figure>
          <figcaption>{c.compareSource}</figcaption>
          <blockquote lang="en" className="mt-1 max-w-[60ch] text-xl font-semibold">
            {compare.source}
          </blockquote>
          {compare.sourceVi && <p className="mt-1 text-soft">{compare.sourceVi}</p>}
        </figure>
        <table className="versus">
          <thead>
            <tr>
              {c.compareHead.map((name) => (
                <th key={name} scope="col">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {compare.rows.map(({ term, vi, text, textVi, why }) => (
              <tr key={term}>
                <th scope="row">
                  {named(term, vi)[0]}
                  <span className="block text-base font-normal text-soft">{named(term, vi)[1]}</span>
                </th>
                <td>
                  <span lang="en">{text}</span>
                  {textVi && <span className="mt-1.5 block text-base text-soft">{textVi}</span>}
                </td>
                <td>{why}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </section>
);

/** The same three ways once more, with a sentence of a real paper, for the student to tell apart. */
function CitationCase() {
  const [picked, setPicked] = useState<Record<string, string>>({});
  const all = cases.every(({ id }) => picked[id]);
  return (
    <>
      <p className="max-w-[66ch]">{c.caseLead}</p>
      <figure className="panel cut tone-ink mt-6">
        <figcaption className="text-base">{c.caseSource}</figcaption>
        <blockquote lang="en" className="voice-1 mt-2 font-head text-[clamp(1.5rem,1.2rem+1.4vw,2.4rem)] leading-tight">
          {caseSource}
        </blockquote>
        {caseSourceVi && <p className="mt-2 text-lg">{caseSourceVi}</p>}
        <div lang="en" className="mt-4 text-base wrap-anywhere">
          <RefLine item={sourcesVi.quiz} />
        </div>
      </figure>
      <h3 className="mt-10 text-2xl">{c.caseAsk}</h3>
      <Judge id="cases" label={c.caseAsk} items={cases} kinds={judgements} picked={(id) => picked[id]} onPick={(id, kind) => setPicked((now) => ({ ...now, [id]: kind }))} lang="en" one />
      <div role="status">{all && <p className="panel cut tone-yellow swap mt-8 text-xl">{c.caseTurn}</p>}</div>
    </>
  );
}

const it = { kind: 'citation-record', tone: 'sky', content: lesson, Tool: CitationBuilder, extra: Compare } as const;
export const CitationLesson = () => <WorkLesson {...it} slug="citation-clinic" name="The Citation Clinic" Case={CitationCase} />;
export const CitationExercise = () => <WorkExercise {...it} start="paraphrase" />;
