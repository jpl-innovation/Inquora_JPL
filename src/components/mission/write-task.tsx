'use client';

import { useState } from 'react';
import type { DraftOf } from '@/components/lesson/use-draft';
import { TextArea } from '@/components/ui/text-area';
import { Note } from '@/components/worksheet/note';
import { t } from '#words';
import { inOtherLanguage } from '@/lib/hints';
import { answerOf, remarks } from '@/lib/missions';
import { checkNow, lastChecked, wasChecked } from '@/lib/missions/state';
import type { Mission, WriteBlock } from '@/lib/missions/type';
import type { WorkDraft } from '@/lib/types';
import { Rich } from './rich';

/** The student's own words. Fixed rules point at places to look again; the team's example comes only after a try. */
export function WriteTask({ block, draft, update, mission }: DraftOf<WorkDraft> & { block: WriteBlock; mission: Mission }) {
  const m = t.mission;
  const { id, title, label, hint, tips, rows = 3, max = 1500, rules, good, sample, self, insert } = block;
  const [open, setOpen] = useState(false);
  const text = draft.texts[id] ?? '';
  const has = text.trim() !== '';
  const last = lastChecked(draft, id); // the words as they were when the student asked
  const foreign = inOtherLanguage(last, t.lang);
  const found = wasChecked(draft, id) ? remarks(rules, last, foreign) : null;
  const changed = last !== text;
  const ticked = (i: number) => draft.picks[`tick:${id}:${i}`] === 'yes';
  const ready = (insert ?? []).flatMap(({ name, of }) => {
    const words = answerOf(mission, draft, of);
    return words ? [{ name, words }] : [];
  });
  return (
    <div className="task">
      {title && <h2 className="voice-3 mb-3 text-[clamp(1.5rem,1.2rem+1.2vw,2.1rem)] leading-[1.14]">{title}</h2>}
      <TextArea id={id} label={label} hint={hint} tips={tips} rows={rows} max={max} className="max-w-[46rem]" value={text} onChange={(next) => update({ texts: { ...draft.texts, [id]: next } })} />
      {ready.length > 0 && (
        <div className="mt-3">
          <p className="text-base">{m.insert}</p>
          <div className="flex flex-wrap gap-x-6">
            {ready.map(({ name, words }) => (
              <button key={name} type="button" className="link" onClick={() => update({ texts: { ...draft.texts, [id]: `${text}${text && !/\s$/.test(text) ? ' ' : ''}${words}`.slice(0, max) } })}>
                {name}
              </button>
            ))}
          </div>
        </div>
      )}
      {rules && (
        <>
          {(found === null || changed) && (
            <button type="button" className="btn mt-4 max-sm:w-full" aria-disabled={!has} onClick={() => has && update(checkNow(draft, id, text))}>
              {found === null ? m.look : m.lookAgain}
            </button>
          )}
          <div role="status" className="mt-2 max-w-[70ch]">
            {found?.map((line) => (
              <Note key={line}>
                <Rich text={line} />
              </Note>
            ))}
            {found && foreign && <Note>{m.otherLanguage}</Note>}
            {found?.length === 0 && !foreign && <Note done>{good ?? m.nothingFound}</Note>}
          </div>
        </>
      )}
      {self && has && (
        <fieldset className="mt-5">
          <legend className="font-semibold">{m.self}</legend>
          {self.map((line, i) => (
            <label key={line} className="flex min-h-11 items-center gap-3">
              <input type="checkbox" checked={ticked(i)} onChange={() => update({ picks: { ...draft.picks, [`tick:${id}:${i}`]: ticked(i) ? '' : 'yes' } })} />
              <span>{line}</span>
            </label>
          ))}
        </fieldset>
      )}
      {sample &&
        (has && (!rules || found) ? (
          <div className="mt-3">
            <button type="button" className="link" aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? t.suggested.hide : t.suggested.show}
            </button>
            {open && (
              <div className="panel cut tone-mint swap mt-3 max-w-[46rem]">
                <p className="text-base">{t.suggested.one}</p>
                <p className="mt-2 text-lg whitespace-pre-line">{sample.text}</p>
                <p className="mt-3">
                  <Rich text={sample.why} />
                </p>
              </div>
            )}
          </div>
        ) : (
          <p className="mt-3 text-base text-soft">{t.suggested.first}</p>
        ))}
    </div>
  );
}
