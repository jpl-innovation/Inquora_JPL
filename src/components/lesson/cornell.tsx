import type { ReactNode } from 'react';
import { Readable } from '@/components/ui/readable';
import { named } from '@/lib/named';

export type Cue = { id: string; ask: string; term?: string | undefined; vi?: string | undefined; letter?: string; text: string[] };

/** Notes the Cornell way: the question on the left, its explanation beside it. On a phone and in the theory book the question comes first. */
export function Cornell({ notes, children }: { notes: Cue[]; children?: ReactNode }) {
  return (
    <div className="cornell">
      {notes.map(({ id, ask, term, vi, letter, text }) => (
        <div key={id} className="note">
          <div className="cue">
            {letter && (
              <span aria-hidden="true" className="cue-letter">
                {letter}
              </span>
            )}
            <div>
              <h3 className="voice-3 text-2xl leading-tight">{ask}</h3>
              {term && (
                <p className="mt-1.5">
                  <span className="font-semibold">{named(term, vi ?? '')[0]}</span>
                  {vi && ` (${named(term, vi)[1]})`}
                </p>
              )}
            </div>
          </div>
          <div className="said">
            {text.map((line, i) => (
              <p key={line}>
                <Readable at={`${id}:${i}`} />
              </p>
            ))}
          </div>
        </div>
      ))}
      {children}
    </div>
  );
}
