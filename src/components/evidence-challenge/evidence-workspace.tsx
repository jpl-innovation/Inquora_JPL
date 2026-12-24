'use client';

import type { CSSProperties } from 'react';
import type { DraftOf } from '@/components/lesson/use-draft';
import { CopyButton } from '@/components/ui/copy-button';
import { StillAsking } from '@/components/ui/still-asking';
import { Chart } from '@/components/worksheet/chart';
import { Judge } from '@/components/worksheet/judge';
import { Note } from '@/components/worksheet/note';
import { choose, write } from '@/components/worksheet/reading';
import { Part, WriteArea } from '@/components/worksheet/write-area';
import { Place, useDrag, Zones } from '@/components/worksheet/zones';
import { claim, dots, evidence, reasonings, statementKinds, statements, survey, trays, verdicts, worked, type EvidenceItem } from '@/content/evidence-challenge/lesson';
import { t } from '@/i18n/vi';
import { causeWord } from '@/lib/hints';
import type { Point } from '@/lib/data';
import type { WorkDraft } from '@/lib/types';

const points: Point[] = dots.map(([x, y]) => [x, y]);

export function Board({ label, children, note }: { label: string; children: string; note?: string }) {
  return (
    <div className="board mb-12">
      <h2 className="font-body text-base font-normal">{label}</h2>
      <p className="voice-3 mt-1 font-head text-[clamp(1.6rem,1.2rem+1.8vw,2.7rem)] leading-[1.14] text-balance">{children}</p>
      {note && <p className="mt-2 max-w-[70ch]">{note}</p>}
    </div>
  );
}

function Shown({ show }: Pick<EvidenceItem, 'show'>) {
  const { table, axis } = t.evidence;
  if (show === 'chart') return <Chart points={points} x={axis.x} y={axis.y} />;
  if (show !== 'table') return null;
  return (
    <table className="numbers mt-4">
      <caption className="text-start text-base text-soft">{table.caption}</caption>
      <thead>
        <tr>
          <th scope="col">{table.hours}</th>
          <th scope="col">{table.students}</th>
          <th scope="col">{table.mark}</th>
        </tr>
      </thead>
      <tbody>
        {survey.map((row) => (
          <tr key={row.hours}>
            <th scope="row">{row.hours}</th>
            <td>{row.students}</td>
            <td>{row.mark}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Sort statements, weigh evidence, test how far a conclusion may go, then write an argument. */
export function EvidenceWorkspace(props: DraftOf<WorkDraft>) {
  const { draft } = props;
  const e = t.evidence;
  const place = choose(props, 'e');
  const drag = useDrag((id, zone) => place(id, zone));
  const at = (id: string) => draft.picks[`e:${id}`] || undefined;
  const count = (tray: string) => evidence.filter(({ id }) => at(id) === tray).length;
  const left = evidence.filter(({ id }) => !at(id)).length;
  const tilt = Math.max(-2, Math.min(2, count('careful') - count('support'))); // the heavier side goes down
  const [claimed, said, why] = ['claim', 'evidence', 'reasoning'].map((key) => draft.texts[key]?.trim() ?? '') as [string, string, string];
  const cause = causeWord(claimed);
  const all = [claimed, said, why].filter(Boolean).join(' ');

  return (
    <>
      <Board label={e.board} note={e.madeUp}>
        {claim.vi}
      </Board>

      <Part id="statements-part" title={e.statementsTitle} text={e.statementsText} first>
        <Judge id="statements" label={e.statementsTitle} items={statements} kinds={statementKinds} picked={(id) => draft.picks[`s:${id}`]} onPick={choose(props, 's')} />
      </Part>

      <Part id="scale-part" title={e.scaleTitle} text={e.scaleText}>
        <div id="scale" tabIndex={-1} role="group" aria-labelledby="scale-part-title" className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_25rem]">
          <ul className="grid gap-4 md:grid-cols-2 md:[&>:last-child:nth-child(odd)]:col-span-2">
            {evidence.map((item) => (
              <li key={item.id} className="judge flex flex-col">
                <h3 className="voice-3 text-2xl leading-tight">{item.short}</h3>
                <p className="mt-1">{item.text}</p>
                <Shown show={item.show} />
                <div className="mt-auto">
                  <Place name={`tray-${item.id}`} card={item.short} zones={trays} value={at(item.id)} onPick={(tray) => place(item.id, tray)} />
                </div>
                {left === 0 && (
                  <p className="swap mt-3 text-base">
                    <strong className="font-semibold">{at(item.id) === item.answer ? t.judge.same : t.judge.other(trays.find(({ id }) => id === item.answer)!.name)}</strong> {item.why}
                  </p>
                )}
              </li>
            ))}
          </ul>
          <div className="weigh lg:sticky lg:top-6" style={{ '--tilt': tilt } as CSSProperties}>
            <Zones
              cards={evidence}
              zones={trays}
              placed={at}
              drag={drag}
              className="scale"
              top={
                <svg viewBox="0 0 400 92" className="beam">
                  <path d="M200 34V92" stroke="var(--color-ink)" strokeWidth="12" />
                  <g className="arm">
                    <path d="M97 34H303" stroke="var(--color-ink)" strokeWidth="12" strokeLinecap="round" />
                    <circle cx="97" cy="34" r="8" fill="var(--color-paper)" />
                    <circle cx="303" cy="34" r="8" fill="var(--color-paper)" />
                  </g>
                  <circle cx="200" cy="34" r="16" fill="var(--color-yellow)" stroke="var(--color-ink)" strokeWidth="5" />
                </svg>
              }
            />
            <p role="status" className="mt-4 flex gap-2.5">
              <StillAsking done={left === 0} />
              {left ? t.zones.left(left) : t.zones.result(evidence.filter(({ id, answer }) => at(id) === answer).length, evidence.length)}
            </p>
          </div>
        </div>
        <WriteArea {...props} id="link" ask={e.link} rows={3} className="mt-10 max-w-[46rem]" />
      </Part>

      <Part id="verdicts-part" title={e.verdictsTitle} text={e.verdictsText}>
        <Judge id="verdicts" label={e.verdictsTitle} items={reasonings} kinds={verdicts} picked={(id) => draft.picks[`v:${id}`]} onPick={choose(props, 'v')} />
      </Part>

      <Part id="write-part" title={e.writeTitle} text={e.writeText}>
        <div className="mt-6 grid grid-cols-1 items-start gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_25rem]">
          <div className="grid grid-cols-1 gap-7">
            <WriteArea {...props} id="claim" ask={e.claim} rows={2}>
              {!claimed && (
                <button type="button" className="link" onClick={() => write(props, 'claim')(claim.vi)}>
                  {e.start}
                </button>
              )}
              {cause && <Note>{e.cause(cause)}</Note>}
            </WriteArea>
            <WriteArea {...props} id="evidence" ask={e.evidence} rows={4}>
              {said && !/\d/.test(said) && <Note>{e.number}</Note>}
            </WriteArea>
            <WriteArea {...props} id="reasoning" ask={e.reasoning} rows={4} />
          </div>
          <div className="panel cut tone-yellow lg:sticky lg:top-6">
            <h3 className="font-body text-base font-normal">{e.together}</h3>
            <p className="mt-2 text-xl leading-normal wrap-anywhere">{all || '…'}</p>
            {all && (
              <div className="mt-5">
                <CopyButton key={all} text={all} label={t.citation.copy} done={t.citation.copied} failed={t.citation.failed} plain />
              </div>
            )}
          </div>
        </div>
        <details className="mt-6">
          <summary className="link">{e.worked}</summary>
          <dl className="mt-2 grid max-w-[76ch] gap-3">
            {worked.map(({ term, text }) => (
              <div key={term}>
                <dt lang="en" className="font-semibold">
                  {term}
                </dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </details>
      </Part>
    </>
  );
}
