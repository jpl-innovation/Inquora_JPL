'use client';

import { useSyncExternalStore, type ReactNode } from 'react';
import type { Tone } from '@/components/art/cover';
import { t } from '@/i18n/vi';
import { Band } from './band';

const never = () => () => {};
/** False while the page is built and first shown, true once saved work can be read. */
export const useInBrowser = () => useSyncExternalStore(never, () => true, () => false);

/** Children that need the student's saved work. They only exist in the browser. A whole page names its colour. */
export function InBrowser({ tone, children }: { tone?: Tone | 'mint'; children: ReactNode }) {
  if (useInBrowser()) return children;
  const wait = <p className="page min-h-[60svh] py-10">{t.site.loading}</p>;
  return tone ? <Band tone={tone}>{wait}</Band> : wait;
}
