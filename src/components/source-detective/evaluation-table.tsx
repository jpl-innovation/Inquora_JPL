'use client';

import { useEffect, useRef, useState } from 'react';
import type { DraftOf } from '@/components/lesson/use-draft';
import { Gaps } from '@/components/ui/gaps';
import { TextArea } from '@/components/ui/text-area';
import { question, sources } from '#content/source-detective/sources';
import { t } from '#words';
import { goToPart } from '@/lib/focus';
import { sheetGaps, type Reading } from '@/lib/sheet';
import type { Craap, Score, SourceDraft, SourceId } from '@/lib/types';
import { Balance } from './balance';
import { Inspect } from './inspect';
import { OurReading } from './our-reading';
import { Pick } from './pick';

/** The whole exercise: take two sources, find and rate the clues, weigh them, choose one and compare notes. */
export function EvaluationTable({ draft, update }: DraftOf<SourceDraft>) {
  const s = t.sources;
  const [again, setAgain] = useState<(Reading & { turn: number }) | null>(null); // a line INQUORA asked to look at again
  const [tried, setTried] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const gaps = sheetGaps(draft, 'exercise');
  const { picked, ratings, chosen, compared } = draft;

  useEffect(() => {
    if (again) goToPart(`line-${again.id}-${again.criterion}`);
  }, [again]);
  useEffect(() => {
    if (tried) list.current?.focus();
  }, [tried]);

  function rate(id: SourceId, criterion: Craap, score: Score) {
    update({ ratings: { ...ratings, [id]: { ...ratings[id], [criterion]: score } } });
  }
  function check() {
    if (!gaps.length) return update({ compared: true });
    setTried(true);
    list.current?.focus();
  }

  return (
    <>
      <div className="board mb-12">
        <h2 className="font-body text-base font-normal">{s.board}</h2>
        <p lang="en" className="voice-3 mt-1 font-head text-[clamp(1.6rem,1.2rem+1.8vw,2.7rem)] leading-[1.14] text-balance">
          {question.en}
        </p>
        {t.lang === 'vi' && <p className="mt-2 max-w-[70ch]">{question.vi}</p>}
      </div>
      <Pick draft={draft} update={update} />
      {picked.length === 2 && (
        <>
          <section aria-labelledby="ratings" className="mt-16">
            <h2 id="ratings" tabIndex={-1} className="section-title">
              {s.inspectTitle}
            </h2>
            <p className="mt-3 max-w-[66ch]">{s.inspectText}</p>
            <div className="mt-6 grid grid-cols-1 items-start gap-x-8 gap-y-12 lg:grid-cols-2">
              {picked.map((id, i) => (
                <Inspect
                  key={`${id}-${again?.id === id ? again.turn : 0}`}
                  id={id}
                  place={i}
                  ratings={ratings[id] ?? {}}
                  start={again?.id === id ? again.criterion : undefined}
                  onRate={(criterion, score) => rate(id, criterion, score)}
                />
              ))}
            </div>
          </section>

          <section aria-labelledby="compare" className="mt-16">
            <h2 id="compare" className="section-title">
              {s.compareTitle}
            </h2>
            <p className="mt-3 mb-6 max-w-[66ch]">{s.compareText}</p>
            <Balance picked={picked} ratings={ratings} />
          </section>

          <section aria-labelledby="choose" className="mt-16">
            <h2 id="choose" className="section-title">
              {s.chooseTitle}
            </h2>
            <fieldset id="chosen" tabIndex={-1} className="mt-4">
              <legend className="font-semibold">{s.choose}</legend>
              <div className="mt-3 grid gap-4 md:grid-cols-2">
                {picked.map((id, i) => (
                  <label key={id} className="tile">
                    <input type="radio" name="chosen" checked={chosen === id} onChange={() => update({ chosen: id })} />
                    <span>
                      <span className="block font-semibold">{s.source(i)}</span>
                      <span className="voice-3 mt-1 block font-head text-2xl leading-tight">{sources[id].title}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-7 lg:grid-cols-3">
              {(['why', 'doubt', 'tradeOff'] as const).map((key) => (
                <TextArea key={key} id={key} {...s[key]} rows={4} className="flex flex-col [&>textarea]:mt-auto" value={draft[key]} onChange={(text) => update({ [key]: text })} />
              ))}
            </div>
          </section>

          <section aria-labelledby="check" className="mt-16">
            <h2 id="check" className="section-title">
              {s.checkTitle}
            </h2>
            {compared && !gaps.length ? (
              <OurReading draft={draft} onAgain={(reading) => setAgain({ ...reading, turn: (again?.turn ?? 0) + 1 })} />
            ) : (
              <>
                <p className="mt-3 max-w-[66ch]">{s.checkText}</p>
                {tried && gaps.length > 0 && <Gaps ref={list} title={s.missingTitle} gaps={gaps} words={t.works['source-sheet'].missing} onFix={goToPart} className="mt-5" />}
                <button type="button" className="btn mt-5 max-sm:w-full" onClick={check}>
                  {s.check}
                </button>
              </>
            )}
          </section>
        </>
      )}
    </>
  );
}
