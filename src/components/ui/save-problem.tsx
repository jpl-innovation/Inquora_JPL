import { t } from '#words';
import type { WriteProblem } from '@/lib/types';

export function SaveProblem({ why, onRetry }: { why: WriteProblem | null; onRetry: () => void }) {
  if (!why) return null;
  return (
    <div role="alert" className="rises no-print sticky bottom-[var(--bar,0px)] z-10 border-t-[3px] border-coral bg-sheet">
      <div className="page flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-3">
        <p className="max-w-[70ch] flex-1 basis-80 text-base">{t.trouble[why]}</p>
        <button type="button" className="btn btn-quiet" onClick={onRetry}>
          {t.trouble.retry}
        </button>
      </div>
    </div>
  );
}
