'use client';

import { useSyncExternalStore, type ReactNode } from 'react';
import { t } from '@/i18n/vi';

const never = () => () => {};
/** False while the page is built and first shown, true once saved work can be read. */
export const useInBrowser = () => useSyncExternalStore(never, () => true, () => false);

/** Children that need the student's saved work. They only exist in the browser. */
export function InBrowser({ children }: { children: ReactNode }) {
  return useInBrowser() ? children : <p className="page min-h-[70svh] py-10 text-soft">{t.site.loading}</p>;
}
