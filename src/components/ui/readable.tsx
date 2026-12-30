'use client';

import { createContext, useContext, useId, useMemo, useState, useSyncExternalStore, type ReactNode } from 'react';
import { t } from '#words';
import { flip, sameSpot, sentences } from '@/lib/highlight';
import { rawHighlights, readHighlights, toHighlights, writeHighlights } from '@/lib/storage';
import type { Highlight, MilestoneSlug, WriteProblem } from '@/lib/types';

/** The texts of a page that can be coloured, each under a name that stays the same when its words change. */
export type Texts = Record<string, string>;

const heard = new Set<() => void>();
function listen(change: () => void) {
  heard.add(change);
  window.addEventListener('storage', change);
  return () => {
    heard.delete(change);
    window.removeEventListener('storage', change);
  };
}
/** What the student coloured on a page. The text and the book show the same list. */
export function useHighlights(page: MilestoneSlug) {
  const raw = useSyncExternalStore(listen, () => rawHighlights(page), () => '');
  const all = useMemo(() => toHighlights(raw), [raw]);
  function toggle(one: Highlight) {
    const result = writeHighlights(page, flip(readHighlights(page), one));
    heard.forEach((change) => change());
    return result;
  }
  return { all, toggle };
}

type Tool = { texts: Texts; on: boolean; all: Highlight[]; press: (one: Highlight) => void };
const Page = createContext<Tool | null>(null);

/** Text with a highlighter. `tool` shows the button; without it the sentences that were coloured still are. */
export function Reading({ page, texts, tool, children }: { page: MilestoneSlug; texts: Texts; tool: boolean; children: ReactNode }) {
  const h = t.highlighter;
  const hint = useId();
  const { all, toggle } = useHighlights(page);
  const [picked, setPicked] = useState(false);
  const [problem, setProblem] = useState<WriteProblem | null>(null);
  const on = picked && tool;
  function press(one: Highlight) {
    const result = toggle(one);
    setProblem(result.ok ? null : result.why);
  }
  return (
    <Page value={{ texts, on, all, press }}>
      {tool && (
        <div className="no-print mb-7 flex flex-wrap items-center gap-x-5 gap-y-2">
          <button type="button" className="btn btn-quiet marker" aria-pressed={on} aria-describedby={hint} onClick={() => setPicked(!on)}>
            {h.name}
          </button>
          <p id={hint} className="max-w-[52ch] flex-1 basis-60 text-base">
            {h.hint}
          </p>
          <p role="alert" className="w-full font-semibold empty:hidden">
            {problem ? h.failed[problem] : ''}
          </p>
        </div>
      )}
      {children}
    </Page>
  );
}

/** The same text with some of its words in bold. */
const stand = (text: string, bold?: string): ReactNode => (bold ? text.split(new RegExp(`(${bold})`, 'i')).map((piece, i) => (i % 2 ? <strong key={i}>{piece}</strong> : piece)) : text);

/** One of the texts of the page. While the highlighter is on, each sentence can be pressed; while it is off, it is plain text. */
export function Readable({ at, bold }: { at: string; bold?: string }) {
  const { texts, on, all, press } = useContext(Page)!;
  return sentences(texts[at]!).map(({ quote, nth, space }) => {
    const one: Highlight = { block: at, lang: t.lang, quote, nth };
    const lit = all.some((h) => sameSpot(h, one));
    return (
      <span key={`${nth}:${quote}`}>
        {on ? (
          <span
            role="button"
            tabIndex={0}
            aria-pressed={lit}
            className={`sentence ${lit ? 'lit' : ''}`}
            onClick={() => press(one)}
            onKeyDown={(e) => {
              if (e.key !== 'Enter' && e.key !== ' ') return;
              e.preventDefault();
              if (!e.repeat) press(one);
            }}
          >
            {stand(quote, bold)}
          </span>
        ) : lit ? (
          <mark className="lit">{stand(quote, bold)}</mark>
        ) : (
          stand(quote, bold)
        )}
        {space}
      </span>
    );
  });
}
