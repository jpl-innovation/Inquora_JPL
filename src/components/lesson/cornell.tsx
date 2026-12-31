import type { ReactNode } from 'react';
import { Readable, type Texts } from '@/components/ui/readable';
import { spot, type Row } from '@/content/lesson-type';
import { t } from '#words';

/** Every text of these rows that can be coloured. */
export const rowTexts = (rows: Row[]): Texts =>
  Object.fromEntries(rows.flatMap((row) => row.said.flatMap((piece, i) => (typeof piece === 'string' ? [[spot(row, i), piece]] : piece.map(({ text }, k) => [`${spot(row, i)}:${k}`, text])))));

/** A lecture the way the team lays it out: what it says, one idea per line, and beside it the key note as a question with its answer.
    On a phone and in the theory book the key note comes under its part. */
export function Cornell({ rows, children }: { rows: Row[]; children?: ReactNode }) {
  const c = t.workConcepts;
  return (
    <div className="cornell">
      <div aria-hidden="true" className="note note-head">
        <p className="said">{c.knowledge}</p>
        <p className="cue">{c.notes}</p>
      </div>
      {rows.map((row) => (
        <div key={row.id} className="note">
          <div className="said">
            <div className="said-head">
              {row.letter && (
                <span aria-hidden="true" className="cue-letter">
                  {row.letter}
                </span>
              )}
              <div>
                <h3 className="voice-3 text-3xl leading-tight">{row.title}</h3>
                {row.sub && <p className="text-base text-soft">{row.sub}</p>}
              </div>
            </div>
            {row.said.map((piece, i) =>
              typeof piece === 'string' ? (
                <p key={i}>
                  <Readable at={spot(row, i)} />
                </p>
              ) : (
                <ul key={i} className="lecture-list list-disc">
                  {piece.map(({ term, text }, k) => (
                    <li key={text}>
                      {term && <strong className="font-semibold">{term}: </strong>}
                      <Readable at={`${spot(row, i)}:${k}`} />
                    </li>
                  ))}
                </ul>
              ),
            )}
          </div>
          <div className="cue">
            <div>
              <p className="font-semibold">{row.ask}</p>
              <p className="mt-1.5 text-lg leading-snug">{row.note}</p>
            </div>
          </div>
        </div>
      ))}
      {children}
    </div>
  );
}
