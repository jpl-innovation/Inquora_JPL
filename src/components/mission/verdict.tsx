import type { ReactNode } from 'react';
import { StillAsking } from '@/components/ui/still-asking';
import { t } from '#words';

/** Says at once how an answer went and why. Always in the page, so that a screen reader hears what is put in it. */
export function Verdict({ right, words, children }: { right: boolean | null; words?: string; children?: ReactNode }) {
  const m = t.mission;
  return (
    <div role="status" className="verdict empty:hidden">
      {right !== null && (
        <div key={String(right)} className="swap" data-right={right}>
          <p className="flex items-start gap-3 text-lg font-semibold">
            <StillAsking done={right} />
            <span className={right ? 'mark sweep' : ''}>{words ?? (right ? m.right : m.notYet)}</span>
          </p>
          {children}
        </div>
      )}
    </div>
  );
}
