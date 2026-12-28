'use client';

import { usePathname } from 'next/navigation';
import { useEffect, ViewTransition, type ReactNode } from 'react';

type Change = { ready: Promise<void>; finished: Promise<void>; skipTransition(): void };
const running = () => (document as { activeViewTransition?: Change | null }).activeViewTransition; // not in every browser yet
const way = { back: 'turn-back', cover: 'none', default: 'turn' }; // cover: the page changes under the cover of the notebook (start/opening.tsx)

/** What `id` names leaves, and what it names next comes in: from the right, or from the left when the way is back. */
export function Turn({ id, children }: { id: string; children: ReactNode }) {
  return (
    <ViewTransition key={id} enter={way} exit={way} default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}

/** Every page of the site. A press or a key ends the change that is still running, so that nobody ever waits for it. */
export function Pages({ children }: { children: ReactNode }) {
  useEffect(() => {
    let early = false;
    let held: HTMLAnchorElement | null = null;
    const finish = ({ type }: Event) => {
      document.documentElement.dataset.by = type;
      const change = running();
      early = Boolean(change) && type === 'pointerdown';
      change?.ready.then(() => change.skipTransition(), () => {}); // React reports one that is cut off before it is ready
    };
    const land = (event: MouseEvent) => {
      // Just before a change begins React hears nothing, and the browser would load the link's page afresh. Press it again after,
      // unless something else was pressed since.
      held = null;
      const link = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
      if (running() && link && link.origin === location.origin && !link.hash && !(event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey)) {
        event.preventDefault();
        held = link;
        void running()!.finished.finally(() => held === link && link.isConnected && link.click());
        return;
      }
      // A press on something still sliding in is given to the page behind it. Pass it on.
      if (!early) return;
      early = false;
      const under = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLElement>('a, button, label, summary, input, textarea, select');
      if (!under || under.contains(event.target as Node)) return;
      under.focus();
      under.click();
    };
    document.addEventListener('pointerdown', finish, { capture: true, passive: true });
    document.addEventListener('keydown', finish, { capture: true, passive: true });
    document.addEventListener('click', land);
    return () => {
      document.removeEventListener('pointerdown', finish, { capture: true });
      document.removeEventListener('keydown', finish, { capture: true });
      document.removeEventListener('click', land);
    };
  }, []);
  return <Turn id={`${usePathname()}/`.replace('//', '/')}>{children}</Turn>;
}

/** A notebook on one page and the coloured top of the page it opens share a name, so one grows into the other. */
export function Opens({ name, children }: { name: string; children: ReactNode }) {
  return (
    <ViewTransition name={`book-${name}`} share={{ cover: 'none', default: 'open' }} default="none">
      {children}
    </ViewTransition>
  );
}
