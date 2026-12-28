'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Word } from '@/content/lesson-type';
import { t } from '#words';
import { isThere } from '@/lib/highlight';
import type { MilestoneSlug } from '@/lib/types';
import { Reading, useHighlights, type Texts } from './readable';

/** What a lesson teaches, in the same words the lesson uses. */
export type Theory = { texts: Texts; words: Word[]; body: ReactNode };

const BESIDE = '(min-width: 1200px)'; // room for the book and the practice; keep in step with theory.css

function Coloured({ page, texts }: { page: MilestoneSlug; texts: Texts }) {
  const b = t.book;
  const { all, toggle } = useHighlights(page);
  return (
    <section aria-labelledby="book-coloured" className="mt-12">
      <h3 id="book-coloured" className="voice-3 text-3xl">
        {b.coloured}
      </h3>
      {all.length === 0 && <p className="mt-2">{b.none}</p>}
      <ul className="mt-3 grid gap-4 empty:hidden">
        {all.map((h) => (
          <li key={`${h.block}:${h.nth}:${h.quote}`} className="border-l-4 border-yellow pl-4">
            <p lang={h.lang}>{h.quote}</p>
            {h.lang === t.lang && !isThere(texts, h) && <p className="text-base text-soft">{b.changed}</p>}
            <button type="button" className="link text-base" onClick={() => toggle(h)}>
              {b.remove}
              <span className="sr-only">: {h.quote}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** The lesson's ideas, one press away while practising. Beside the practice on a wide screen, over it on a phone. */
export function TheoryBook({ page, theory: { texts, words, body } }: { page: MilestoneSlug; theory: Theory }) {
  const b = t.book;
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(false); // stays filled after the first time, so it keeps its place and does not go blank while closing

  useEffect(() => {
    if (!open) return;
    const el = dialog.current!;
    if (window.matchMedia(BESIDE).matches) el.show();
    else el.showModal();
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !e.defaultPrevented && !document.querySelector('dialog:modal')) el.close(); // a window over the page closes itself
    };
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [open]);

  return (
    <div className="no-print">
      <button
        type="button"
        className="btn book-button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          if (open) return dialog.current!.close();
          setSeen(true);
          setOpen(true);
        }}
      >
        <svg viewBox="0 0 28 24" width="28" height="24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
          <path d="M14 5C11 2.6 6.6 2 2 2.6v16.6c4.6-.6 9 0 12 2.4 3-2.4 7.4-3 12-2.4V2.6C21.4 2 17 2.6 14 5Zm0 0v16.4" />
        </svg>
        <span className="max-sm:sr-only">{b.name}</span>
      </button>
      <dialog ref={dialog} aria-labelledby="book-title" className="theory" onClose={() => setOpen(false)}>
        <div className="theory-top">
          <h2 id="book-title" className="voice-3 text-3xl leading-none">
            {b.name}
          </h2>
          <button type="button" className="link" onClick={() => dialog.current!.close()}>
            {b.close}
          </button>
        </div>
        {seen && (
          <div className="theory-in">
            <Reading page={page} texts={texts} tool>
              {body}
            </Reading>
            <section aria-labelledby="book-words" className="mt-12">
              <h3 id="book-words" className="voice-3 text-3xl">
                {b.words}
              </h3>
              <dl className="mt-3 grid gap-4">
                {words.map(({ term, vi, meaning }) => (
                  <div key={term}>
                    <dt>
                      <span lang="en" className="font-semibold">
                        {term}
                      </span>
                      , {vi}
                    </dt>
                    <dd>{meaning}</dd>
                  </div>
                ))}
              </dl>
              <Link prefetch={false} href="/words/" className="link mt-3">
                {t.wordList.title}
              </Link>
            </section>
            <Coloured page={page} texts={texts} />
          </div>
        )}
      </dialog>
    </div>
  );
}
