'use client';

import { useEffect } from 'react';

/** Asks before a page is left while something in it is not kept anywhere. */
export function useLeaving(unsaved: boolean, sure: string) {
  useEffect(() => {
    if (!unsaved) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    // Links inside the site do not trigger beforeunload.
    const ask = (event: MouseEvent) => {
      const link = event.target instanceof Element && event.target.closest('a[href]:not([href^="#"], [target])');
      if (link && !window.confirm(sure)) event.preventDefault();
    };
    window.addEventListener('beforeunload', warn);
    document.addEventListener('click', ask, true);
    return () => {
      window.removeEventListener('beforeunload', warn);
      document.removeEventListener('click', ask, true);
    };
  }, [unsaved, sure]);
}
