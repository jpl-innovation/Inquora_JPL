'use client';

import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type ComponentType, type CSSProperties } from 'react';
import { Logo } from '@/components/ui/logo';
import { t } from '#words';
import { onAsk } from '@/lib/start';
import { readStart, writeStart } from '@/lib/storage';
import type { QuestionsProps } from './questions';

const html = () => document.documentElement;
/** The cover is still shut: its way open has not begun. */
const waits = (cover: Element) => cover.getAnimations().some((a) => Number(a.currentTime) < a.effect!.getTiming().delay!);
const READ = 2300; // how long the first cover can be read before the first question, in ms

function Line({ words: [before, marked, after], ...rest }: { words: string[]; 'data-line'?: number }) {
  return (
    <p className="opening-line" {...rest}>
      {before}
      <span className="mark">{marked}</span>
      {after}
    </p>
  );
}

/**
 * The cover of the notebook, over the front page and Home. lib/start.ts decides in the page's head whether it is there, and
 * styles/start.css opens it after a moment, with or without this script. On the first visit its label asks a few questions.
 */
export function Opening() {
  const o = t.opening;
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const cover = useRef<HTMLDivElement>(null);
  const from = useRef(path);
  const [Questions, setQuestions] = useState<ComponentType<QuestionsProps> | null>(null);
  const [blinks, setBlinks] = useState(0);

  const ask = useCallback(async (how: 'ask' | 'shut') => {
    const { Questions } = await import('./questions');
    const el = dialog.current;
    if (!el || !('showModal' in el) || el.open || (how === 'ask' && !waits(cover.current!))) return; // an old browser, or too late: the cover opens by itself
    html().dataset.opening = how;
    setQuestions(() => Questions);
    el.showModal();
  }, []);

  /** Opens the cover, then takes it away. */
  const leave = useCallback(async () => {
    const el = dialog.current!;
    if (!el.open || html().dataset.opening === 'leave') return;
    html().dataset.opening = 'leave';
    await Promise.allSettled(cover.current!.getAnimations().map((a) => a.finished));
    el.close();
    delete html().dataset.opening;
    setQuestions(null);
    if (document.activeElement === document.body) document.getElementById('main')?.focus({ preventScroll: true });
  }, []);

  useEffect(() => onAsk(() => void ask('shut')), [ask]);

  useEffect(() => {
    const how = html().dataset.opening;
    const opens = cover.current!.getAnimations()[0]; // waits, then opens the cover
    if (!opens || (how !== 'first' && how !== 'again')) return;
    const gone = () => {
      if (html().dataset.opening === how) delete html().dataset.opening;
    };
    opens.finished.then(gone, () => {});
    // Any press, key or scroll goes on at once.
    const on = () => {
      stop();
      if (how === 'first') return void window.setTimeout(ask, 0, 'ask'); // after the key has done its own work, or Tab goes past the question
      if (waits(cover.current!)) opens.currentTime = opens.effect!.getTiming().delay!;
    };
    if (how === 'first') void import('./questions'); // so that they are there in time
    const timer = how === 'first' ? window.setTimeout(on, Math.max(0, READ - Number(opens.currentTime))) : 0;
    const theirs = ['pointerdown', 'keydown', 'wheel'];
    const stop = () => {
      window.clearTimeout(timer);
      for (const name of theirs) window.removeEventListener(name, on);
    };
    for (const name of theirs) window.addEventListener(name, on, { passive: true });
    return stop;
  }, [ask]);

  // The lesson that was chosen is there: the cover opens on it.
  useEffect(() => {
    if (from.current === path) return;
    from.current = path;
    void leave();
  }, [path, leave]);

  function skip() {
    if (!readStart()) writeStart({});
    void leave();
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="opening-title"
      aria-hidden={!Questions || undefined}
      className="opening tone-yellow no-print"
      onCancel={(e) => {
        e.preventDefault();
        skip();
      }}
    >
      <div ref={cover} className="opening-cover">
        <div className="opening-in">
          <Logo key={blinks} className="opening-q" />
          <div className="opening-sheet cut">
            {Questions ? (
              <Questions onStep={() => setBlinks((n) => n + 1)} onSkip={skip} onEnd={leave} onGo={() => window.setTimeout(leave, 400)} />
            ) : (
              <div className="opening-front">
                <p lang="en" translate="no" className="opening-name">
                  {t.site.name}
                </p>
                <p className="opening-name opening-hi" style={{ '--you': JSON.stringify(o.you) } as CSSProperties}>
                  {o.hello}{' '}
                </p>
                <Line words={o.first} />
                {o.facts.map((words, i) => (
                  <Line key={words[1]} words={words} data-line={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
