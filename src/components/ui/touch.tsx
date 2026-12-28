'use client';

import { useEffect } from 'react';

const WAKES = '.book, .tool, .tool-look, .spine, .band-art';

/** What a mouse does by pointing, a finger does by touching, sliding and scrolling. The styles come from scripts/touch-styles.mjs. */
export function Touch() {
  useEffect(() => {
    const root = document.documentElement;
    let held: Element[] = [];
    let at: Element | null = null;
    let timer = 0;
    const hold = (to: Element | null) => {
      clearTimeout(timer);
      const path: Element[] = [];
      for (let el = to; el && el !== document.body && el !== root; el = el.parentElement) path.push(el);
      for (const el of held) if (!path.includes(el)) el.removeAttribute('data-finger');
      for (const el of path) el.setAttribute('data-finger', '');
      held = path;
    };
    const down = (event: PointerEvent) => {
      if (event.pointerType !== 'touch' || !event.isPrimary) return;
      hold(null);
      at = event.target as Element;
      timer = window.setTimeout(() => hold(at), 70); // a finger that is only scrolling is gone before this
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'touch' || !event.isPrimary || !held.length) return;
      const under = document.elementFromPoint(event.clientX, event.clientY);
      if (under !== at) hold((at = under));
    };
    const up = (event: PointerEvent) => {
      if (event.pointerType !== 'touch' || !event.isPrimary) return;
      hold(at); // a quick tap is seen too
      timer = window.setTimeout(() => hold(null), 420);
    };
    const cancel = () => hold(null);
    const listen = { passive: true } as const;
    root.addEventListener('pointerdown', down, listen);
    root.addEventListener('pointermove', move, listen);
    root.addEventListener('pointerup', up, listen);
    root.addEventListener('pointercancel', cancel, listen);
    const nothing = () => {};
    root.addEventListener('touchstart', nothing, listen); // without one, Safari on a phone never shows :active

    // With nothing to point with, a notebook or a card shows what it does when it reaches the middle of the screen.
    const waits = new Set<number>();
    const later = (run: () => void, ms: number) => {
      const id = window.setTimeout(() => (waits.delete(id), run()), ms);
      waits.add(id);
    };
    const shown = new WeakSet<Element>(); // once each: a card at the edge would rise out of the zone, fall back in, and hop for ever
    let wakes: IntersectionObserver | undefined;
    let grows: MutationObserver | undefined;
    if (matchMedia('(hover: none) and (prefers-reduced-motion: no-preference)').matches) {
      wakes = new IntersectionObserver(
        (seen) =>
          seen
            .filter((one) => one.isIntersecting && !shown.has(one.target))
            .forEach(({ target }, i) => {
              shown.add(target);
              later(() => {
                target.setAttribute('data-wake', '');
                later(() => target.removeAttribute('data-wake'), 1250);
              }, i * 110);
            }),
        { rootMargin: '-12% 0px -30% 0px' },
      );
      let frame = 0;
      const find = () => {
        frame = 0;
        for (const el of document.querySelectorAll(WAKES)) wakes!.observe(el);
      };
      grows = new MutationObserver(() => (frame ||= requestAnimationFrame(find)));
      grows.observe(document.body, { childList: true, subtree: true });
      find();
    }
    return () => {
      hold(null);
      for (const id of waits) clearTimeout(id);
      wakes?.disconnect();
      grows?.disconnect();
      root.removeEventListener('pointerdown', down);
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerup', up);
      root.removeEventListener('pointercancel', cancel);
      root.removeEventListener('touchstart', nothing);
    };
  }, []);
  return null;
}
