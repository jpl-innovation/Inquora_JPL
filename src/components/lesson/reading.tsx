'use client';

import { useState } from 'react';
import { AskTheClass } from '@/components/question-builder/ask-the-class';
import { caseQuestion, type CaseParts } from '@/content/question-builder/case-study';
import { concepts, example, goals, narrowing, video } from '@/content/question-builder/lesson';
import { t } from '@/i18n/vi';
import { readyCount } from '@/lib/class';
import { plain } from '@/lib/question';
import type { DraftProps } from '../question-builder/question-builder';

export function Intro({ draft, update }: DraftProps) {
  const i = t.intro;
  return (
    <div className="grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_24rem]">
      <div>
        <p>
          {i.topic} {i.question}
        </p>
        <h2 className="mt-8 text-2xl">{i.lead}</h2>
        <ul className="mt-2 list-disc pl-5 marker:text-ink">
          {goals.map((goal) => (
            <li key={goal}>{goal}</li>
          ))}
        </ul>
        <h2 className="mt-8 text-2xl">{i.exampleLabel}</h2>
        <p lang="en" className="voice-0 mt-1 font-head text-4xl leading-tight">
          {example.topic}
        </p>
        <p lang="en" className="voice-3 mt-2 font-head text-4xl leading-tight">
          <span className="mark">{example.question}</span>
        </p>
        <p className="mt-2 text-soft">{example.questionVi}</p>
      </div>
      <div>
        <label htmlFor="first" className="block font-head text-2xl leading-tight font-[640] [font-stretch:88%]">
          {i.firstLabel}
        </label>
        <p id="first-hint" className="mt-2 text-base text-soft">
          {i.firstHint}
        </p>
        <textarea id="first" aria-describedby="first-hint" className="field mt-3" rows={3} maxLength={300} placeholder={i.firstPlaceholder} value={draft.firstQuestion} onChange={(e) => update({ firstQuestion: e.target.value })} />
      </div>
    </div>
  );
}

export function Video() {
  const v = t.video;
  return (
    <div className="grid grid-cols-1 gap-x-14 gap-y-8 lg:grid-cols-[minmax(0,1fr)_22rem]">
      <div className="max-w-[66ch]">
        {video.recorded ? (
          <video controls className="w-full" src={video.recorded} />
        ) : (
          <p className="flex aspect-video max-h-56 w-full items-center justify-center rounded-md border-[1.5px] border-dashed border-edge p-6 text-center">{v.placeholder}</p>
        )}
        <h2 className="mt-8 text-2xl">{v.transcript}</h2>
        {video.transcript.map((line) => (
          <p key={line} className="mt-3">
            {line}
          </p>
        ))}
      </div>
      <div>
        <h2 className="text-2xl">{v.keyPoints}</h2>
        <ul className="mt-2 grid gap-3">
          {video.keyPoints.map((point) => (
            <li key={point} className="border-t-[1.5px] border-line pt-3">
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Concepts() {
  const c = t.concepts;
  const voices = ['voice-0 text-4xl', 'voice-1 text-3xl', 'voice-3 text-4xl'];
  return (
    <>
      <p className="max-w-[66ch]">{c.lead}</p>
      <ol className="mt-6">
        {concepts.map((x, i) => (
          <li key={x.term} className="grid gap-x-12 gap-y-3 border-t-[3px] border-ink py-6 lg:grid-cols-[20rem_minmax(0,1fr)]">
            <div>
              <h2 lang="en" className="text-2xl">
                {x.term}
              </h2>
              <p className="mt-1">{x.meaning}</p>
            </div>
            <div>
              <p lang={x.lang} className={`font-head leading-tight ${voices[i]}`}>
                {i === 2 ? <span className="mark">{x.example}</span> : x.example}
              </p>
              {i === 2 && <p className="mt-2 text-soft">{example.questionVi}</p>}
              <details className="mt-1">
                <summary className="link">
                  {c.more}
                  <span className="sr-only"> {x.term}</span>
                </summary>
                <p className="max-w-[60ch]">{x.more}</p>
              </details>
            </div>
          </li>
        ))}
      </ol>
      <h2 className="mt-6 text-2xl">{c.narrowingTitle}</h2>
      <dl className="mt-4 grid gap-x-8 gap-y-6 md:grid-cols-3">
        {narrowing.map((x) => (
          <div key={x.term} className="border-t-[1.5px] border-line pt-3">
            <dt>
              <span lang="en" className="font-head text-xl font-[640] [font-stretch:88%]">
                {x.term}
              </span>
              <span className="block text-base text-soft">{x.meaning}</span>
            </dt>
            <dd className="mt-2">{x.question}</dd>
            <dd className="text-base">{c.example(x.example)}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export function CaseStudy() {
  const c = t.caseStudy;
  const [parts, setParts] = useState<CaseParts>({ issue: false, population: false, context: false });
  const { en, vi, asks, axes } = caseQuestion(parts);
  return (
    <div className="frame">
      <p className="max-w-[66ch]">{c.lead}</p>
      <div className="stage">
        <AskTheClass pieces={en} lang="en" under={plain(vi)} asks={asks} axes={axes} hint={readyCount(asks) ? '' : c.opening} />
        <fieldset className="mt-4">
          <legend className="font-semibold">{c.group}</legend>
          <div className="mt-2 grid gap-x-7 md:grid-cols-3">
            {c.parts.map((part) => {
              const id = part.id as keyof CaseParts;
              return (
                <label key={id} className="flex min-h-11 gap-3 border-t-[1.5px] border-line py-3 leading-snug has-checked:border-t-[3px] has-checked:border-ink has-checked:pt-[10.5px]">
                  <input type="checkbox" checked={parts[id]} onChange={(e) => setParts({ ...parts, [id]: e.target.checked })} />
                  <span>
                    <span lang="en" className={`font-head text-xl font-[640] [font-stretch:88%] ${parts[id] ? 'mark' : ''}`}>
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
