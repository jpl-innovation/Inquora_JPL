'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { t } from '#words';
import { Eyes } from './logo';

const STEPS = [300, 2600, 9000]; // ms: it takes a moment, it takes longer, something may be wrong

/** A page that is slow to come: a bookmark drops down over the page that is still there. Nobody sees it on a fast connection. */
export function Waiting() {
  const w = t.waiting;
  const path = usePathname();
  const [wait, setWait] = useState<{ from: string; to: string; step: number; fact: number } | null>(null);
  useEffect(() => {
    let timers: number[] = [];
    const clear = () => timers.forEach((id) => window.clearTimeout(id));
    const press = (event: MouseEvent) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
      // Only a page that Next brings in. When the browser loads one itself, it shows so in its own way.
      if (!link || !event.defaultPrevented || link.target || link.origin !== location.origin || link.pathname === location.pathname) return;
      clear();
      const fact = Math.floor(Math.random() * t.opening.facts.length);
      timers = STEPS.map((ms, step) => window.setTimeout(() => setWait({ from: path, to: link.href, step, fact }), ms));
    };
    document.addEventListener('click', press);
    return () => {
      clear();
      document.removeEventListener('click', press);
    };
  }, [path]);
  const now = wait?.from === path ? wait : null; // the new page is there: nothing to wait for
  return (
    <div role="status" className="no-print">
      {now && (
        <div className="bookmark">
          <Eyes />
          <p className="font-semibold">{now.step < 2 ? w.opening : w.slow}</p>
          {now.step === 1 && <p>{t.opening.facts[now.fact]!.join('')}</p>}
          {now.step === 2 && (
            <a href={now.to} className="link">
              {w.again}
            </a>
          )}
        </div>
      )}
    </div>
  );
}
