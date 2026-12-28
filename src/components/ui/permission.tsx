'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { t } from '#words';
import { answer, setAnswer, watchAnswer, type Answer } from '@/lib/keep';
import { countDrafts, listSaved } from '@/lib/storage';
import type { WriteProblem } from '@/lib/types';

/** What the student said about keeping work in this browser. 'blocked' while the page is built and where the browser allows nothing. */
export const useAnswer = () =>
  useSyncExternalStore<Answer | null | 'blocked'>(
    watchAnswer,
    () => {
      try {
        return answer();
      } catch {
        return 'blocked';
      }
    },
    () => 'blocked',
  );

/** A no takes work out of the browser when the tab closes, so it asks first. Says what went wrong, if anything did. */
export function decide(to: Answer): WriteProblem | null {
  const [saved, begun] = to === 'no' ? [listSaved().records.length, countDrafts()] : [0, 0];
  if ((saved || begun) && !window.confirm(t.keep.sure(saved, begun))) return null;
  const result = setAnswer(to);
  return result.ok ? null : result.why;
}

/** Asked at the bottom of every page until there is an answer. */
export function Permission() {
  const k = t.keep;
  const said = useAnswer();
  const bar = useRef<HTMLElement>(null);
  const [problem, setProblem] = useState<WriteProblem | null>(null);
  useEffect(() => {
    if (said !== null) return;
    const root = document.documentElement.style;
    // what else sits at the bottom of the screen stands on top of the bar
    const size = new ResizeObserver(() => {
      if (!bar.current) return;
      root.setProperty('--bar', `${bar.current.offsetHeight}px`);
      // the bar can arrive on top of what already has the focus
      const at = document.activeElement;
      const { top } = bar.current.getBoundingClientRect();
      const under = at?.getBoundingClientRect();
      if (under && at !== document.body && !bar.current.contains(at) && under.top < innerHeight && under.bottom > top) at!.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    });
    size.observe(bar.current!);
    return () => {
      size.disconnect();
      root.removeProperty('--bar');
    };
  }, [said]);
  if (said !== null) return null;
  return (
    <section ref={bar} aria-labelledby="keep-ask" className="permission no-print">
      <div className="page">
        <div className="permission-words">
          <h2 id="keep-ask">{k.ask}</h2>
          <p>
            {k.text}{' '}
            <Link href="/settings/#keep" className="link inline">
              {k.more}
            </Link>
          </p>
          <p role="alert" className="empty:hidden">
            {problem && t.trouble[problem]}
          </p>
        </div>
        <div className="permission-answers">
          <button type="button" className="btn" onClick={() => setProblem(decide('yes'))}>
            {k.yes}
          </button>
          <button type="button" className="btn btn-quiet" onClick={() => setProblem(decide('no'))}>
            {k.no}
          </button>
        </div>
      </div>
    </section>
  );
}

/** Beside saved work that will be gone with the tab. */
export function TabOnly({ className = '' }: { className?: string }) {
  const k = t.keep;
  const [problem, setProblem] = useState<WriteProblem | null>(null);
  if (useAnswer() !== 'no') return null;
  return (
    <p className={className}>
      {problem ? t.trouble[problem] : k.tabOnly}{' '}
      <button type="button" className="link inline" onClick={() => setProblem(decide('yes'))}>
        {k.change}
      </button>
    </p>
  );
}
