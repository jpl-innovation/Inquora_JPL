'use client';

import { useState } from 'react';
import { AskTheClass } from '@/components/question-builder/ask-the-class';
import { caseQuestion, type CaseParts } from '#content/question-builder/case-study';
import { concepts, example, goals, narrowing, opening, words } from '#content/question-builder/lesson';
import { Readable } from '@/components/ui/readable';
import type { Theory } from '@/components/ui/theory-book';
import { useTips } from '@/components/ui/tips';
import { t } from '#words';
import { opened } from '@/content/lesson-type';
import { readyCount } from '@/lib/class';
import { plain } from '@/lib/question';
import { LeadIn } from './lead-in';
import type { DraftProps } from '../question-builder/question-builder';

export function Intro({ draft, update }: DraftProps) {
  const i = t.intro;
  const help = useTips('first', i.firstTips, true);
  return (
    <div className="grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_24rem]">
      <div>
        <div className="grid gap-4 text-xl">
          <p>{i.topic}</p>
          <p>{i.question}</p>
        </div>
        <h2 className="mt-8 text-2xl">{i.lead}</h2>
        <ul className="mt-2 list-disc pl-5 marker:text-ink">
          {goals.map((goal) => (
            <li key={goal}>{goal}</li>
          ))}
        </ul>
        <h2 className="mt-8 text-2xl">{i.exampleLabel}</h2>
        <p lang="en" className="voice-0 mt-1 font-head text-5xl leading-tight">
          {example.topic}
        </p>
        <p lang="en" className="voice-3 mt-2 font-head text-4xl leading-tight">
          <span className="mark">{example.question}</span>
        </p>
        {t.lang === 'vi' && <p className="mt-2 text-soft">{example.questionVi}</p>}
      </div>
      <div className="panel cut tone-sky self-start">
        <h2 className="voice-3 text-3xl leading-tight">{i.firstTitle}</h2>
        <p className="mt-2">{i.firstText}</p>
        <label htmlFor="first" className="mt-5 block text-xl font-semibold">
          {i.firstLabel}
        </label>
        <p id="first-hint" className="mt-1 text-base">
          {i.firstHint}
        </p>
        <textarea id="first" {...help.box} className="field mt-3" rows={3} maxLength={300} placeholder={i.firstPlaceholder} value={draft.firstQuestion} onChange={(e) => update({ firstQuestion: e.target.value })} />
        {help.tips}
      </div>
    </div>
  );
}

export function Concepts() {
  const c = t.concepts;
  const steps = ['tone-mint voice-0 text-6xl', 'tone-sky voice-1 text-3xl', 'tone-yellow voice-3 text-[clamp(2rem,1.4rem+2.4vw,3.25rem)]'];
  return (
    <>
      <LeadIn {...opening} title={t.leadIn.title} />
      <p className="max-w-[66ch]">{c.lead}</p>
      <ol className="mt-6 grid gap-3">
        {concepts.map((x, i) => (
          <li key={x.term} className={`panel cut grid gap-x-12 gap-y-5 lg:grid-cols-[18rem_minmax(0,1fr)] ${steps[i]!.split(' ')[0]}`}>
            <div>
              <h2 lang="en" className="voice-3 text-3xl">
                {x.term}
              </h2>
              <p className="mt-1">
                <Readable at={`${x.term}:meaning`} />
              </p>
            </div>
            <div>
              <p lang={x.lang} className={`font-head leading-[1.12] ${steps[i]!.split(' ').slice(1).join(' ')}`}>
                {x.example}
              </p>
              {t.lang === 'vi' && i === 2 && <p className="mt-3">{example.questionVi}</p>}
              <details className="mt-1">
                <summary className="link">
                  {c.more}
                  <span className="sr-only"> {x.term}</span>
                </summary>
                <p className="max-w-[60ch]">
                  <Readable at={`${x.term}:more`} />
                </p>
              </details>
            </div>
          </li>
        ))}
      </ol>
      <h2 className="section-title mt-14">{c.narrowingTitle}</h2>
      <p className="mt-3 max-w-[66ch]">{c.narrowingLead}</p>
      <dl className="mt-6 grid gap-4 md:grid-cols-3">
        {narrowing.map((x) => (
          <div key={x.term} className="tile block p-5">
            <dt>
              <span lang="en" className="font-head text-xl font-[640] [font-stretch:88%]">
                {x.term}
              </span>
              <span className="block text-base text-soft">{x.meaning}</span>
            </dt>
            <dd className="mt-2">{x.text}</dd>
            <dd className="text-base">{c.example(x.example)}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export const theory: Theory = {
  texts: { ...opened(opening), ...Object.fromEntries(concepts.flatMap((x) => [[`${x.term}:meaning`, x.meaning], [`${x.term}:more`, x.more]])) },
  words,
  body: <Concepts />,
};

export function CaseStudy() {
  const c = t.caseStudy;
  const [parts, setParts] = useState<CaseParts>({ issue: false, population: false, context: false });
  const { en, vi, asks, axes } = caseQuestion(parts);
  return (
    <div className="frame">
      <p className="max-w-[66ch]">{c.lead}</p>
      <div className="stage">
        <AskTheClass pieces={en} lang="en" under={t.lang === 'vi' ? plain(vi) : undefined} asks={asks} axes={axes} hint={readyCount(asks) ? '' : c.opening} />
        <fieldset className="mt-4">
          <legend className="font-semibold">{c.group}</legend>
          <div className="mt-3 grid gap-4 md:grid-cols-3">
            {c.parts.map((part) => {
              const id = part.id as keyof CaseParts;
              return (
                <label key={id} className="tile">
                  <input type="checkbox" checked={parts[id]} onChange={(e) => setParts({ ...parts, [id]: e.target.checked })} />
                  <span>
                    <span lang="en" className="font-head text-xl font-[640] [font-stretch:88%]">
                      {part.name}
                    </span>
                    <span className="block text-base text-soft">{part.meaning}</span>
                    <span className="mt-1 block">{part.text}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>
    </div>
  );
}
