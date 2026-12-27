'use client';

import { useState } from 'react';
import { t } from '#words';
import type { Suggestion } from '@/content/lesson-type';
import type { Rubric } from '@/lib/types';

/** A good answer to compare with, once the student has written their own. What the student wrote is never changed. */
export function SuggestedAnswer({ answer, criteria, tried }: { answer: Suggestion; criteria: Rubric<string>; tried: boolean }) {
  const s = t.suggested;
  const [open, setOpen] = useState(false);
  if (!tried) return <p className="mt-8 max-w-[62ch]">{s.first}</p>;
  return (
    <div className="mt-8">
      <button type="button" className="btn btn-quiet max-sm:w-full" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? s.hide : s.show}
      </button>
      {open && (
        <section aria-label={s.title} className="panel cut tone-mint swap mt-5">
          <h3 className="voice-3 text-3xl">{s.title}</h3>
          <p className="mt-1">{s.one}</p>
          <dl className="mt-5 grid max-w-[76ch] gap-4">
            {answer.parts.map(({ term, text }) => (
              <div key={term}>
                <dt lang="en" className="font-semibold">
                  {term}
                </dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          <h4 className="mt-6 text-xl">{s.why}</h4>
          <ul className="mt-1 max-w-[76ch] list-disc pl-5">
            {answer.why.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <h4 className="mt-6 text-xl">{s.criteria}</h4>
          <ul className="mt-1 max-w-[76ch] list-disc pl-5">
            {Object.values(criteria).map(({ name, levels }) => (
              <li key={name}>
                <span lang="en" className="font-semibold">
                  {name}
                </span>
                : {levels[4]}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
