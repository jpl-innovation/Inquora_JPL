'use client';

import { Fragment, useSyncExternalStore, type ReactNode } from 'react';
import type { Tone } from '@/components/art/cover';
import { t } from '#words';
import { watchAnswer } from '@/lib/keep';
import { timesBrought } from '@/lib/storage';
import { Band } from './band';
import { Eyes } from './logo';

const never = () => () => {};
/** False while the page is built and first shown, true once saved work can be read. */
export const useInBrowser = () => useSyncExternalStore(never, () => true, () => false);

/** Children that need the student's saved work. They only exist in the browser. A whole page names its colour. */
export function InBrowser({ tone, children }: { tone?: Tone | 'mint'; children: ReactNode }) {
  const brought = useSyncExternalStore(watchAnswer, timesBrought, () => 0);
  if (useInBrowser()) return <Fragment key={brought}>{children}</Fragment>; // work that came in from the account is read again
  const wait = (
    <div className="page min-h-[60svh] py-10">
      <p className="waits">
        <Eyes />
        {t.site.loading}
      </p>
    </div>
  );
  return tone ? <Band tone={tone}>{wait}</Band> : wait;
}
