import type { ReactNode } from 'react';
import { StillAsking } from '@/components/ui/still-asking';

/** A quiet remark under a field: something to look at again, or something that is there now. */
export function Note({ done, children }: { done?: boolean; children: ReactNode }) {
  return (
    <p className="mt-2 flex gap-2.5 text-base">
      <StillAsking done={done} />
      <span className="min-w-0">{children}</span>
    </p>
  );
}
