'use client';

import { Fragment, useState } from 'react';
import { terms } from '#content/paper';
import { named } from '@/lib/named';

/** A hard word. Pressing it writes its meaning right after it, so nothing covers the sentence and a screen reader reads on. */
function HardWord({ shown, term, vi, meaning }: { shown: string; term: string; vi: string; meaning: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="hard-word" aria-expanded={open} onClick={() => setOpen(!open)}>
        {shown}
      </button>
      <span role="status" className="contents">
        {open && (
          <span className="meaning">
            <strong>{named(term, vi)[0]}</strong>
            {vi && ` (${term})`}: {meaning}.
          </span>
        )}
      </span>
    </>
  );
}

/** Text in which [[word]] or [[shown|word]] is a hard word. */
export function Rich({ text }: { text: string }) {
  // "p < 0,001" stays on one line
  return text.replace(/(\S) ([<>=]) (?=\S)/g, '$1\u00a0$2\u00a0').split(/(\[\[[^\]]+\]\])/).map((piece, i) => {
    const mark = piece.match(/^\[\[(?:([^\]|]+)\|)?([^\]]+)\]\]$/);
    const found = mark && terms[mark[2]!.toLowerCase()];
    if (!mark) return <Fragment key={i}>{piece}</Fragment>;
    return found ? <HardWord key={i} shown={mark[1] ?? mark[2]!} {...found} /> : <Fragment key={i}>{mark[1] ?? mark[2]}</Fragment>;
  });
}
