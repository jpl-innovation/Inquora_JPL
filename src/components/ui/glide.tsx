'use client';

import { useLayoutEffect, useRef } from 'react';

type Props = {
  /** Finds the current item inside the parent. */
  at: string;
  /** Changes when another item becomes the current one. */
  now: unknown;
  /** Height of a line along the bottom of the item. Without it the whole item is covered. */
  line?: number;
  /** Finds what the line also goes to when it is pointed at or focused. */
  follow?: string;
};

/** Marks the current item, and glides to the next one (the pill of the JPL menu). The parent needs the class "glides". */
export function Glide({ at, now, line, follow }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const mark = ref.current!;
    const box = mark.parentElement!;
    const home = () => box.querySelector<HTMLElement>(at);

    function go(item: HTMLElement | null, glide = true) {
      const outer = box.getBoundingClientRect();
      if (!item) {
        if (mark.hasAttribute('data-on')) mark.dataset.way = 'right';
        mark.removeAttribute('data-on');
        return mark.style.setProperty('--l', `${outer.width - parseFloat(mark.style.getPropertyValue('--e') || '0')}px`);
      }
      const inner = item.getBoundingClientRect();
      const level = line ? (home() ?? item).getBoundingClientRect() : inner; // a line stays level while it moves
      const left = Math.round(inner.left) - outer.left; // whole pixels, as the browser draws the item itself
      const put = (l: number, e: number) => {
        mark.style.setProperty('--l', `${l}px`);
        mark.style.setProperty('--e', `${e}px`);
      };
      const shown = mark.hasAttribute('data-on');
      mark.style.setProperty('--t', `${Math.round(line ? level.bottom - line : level.top) - outer.top}px`);
      mark.style.setProperty('--b', `${outer.bottom - Math.round(level.bottom)}px`);
      if (!shown && glide && follow && !home()) {
        delete mark.dataset.way; // nothing is marked yet, so the line is drawn from the start of this item
        put(left, outer.width - left);
        void getComputedStyle(mark).clipPath;
        mark.dataset.way = 'right';
      } else if (shown && glide) mark.dataset.way = left < parseFloat(mark.style.getPropertyValue('--l')) ? 'left' : 'right';
      else delete mark.dataset.way;
      put(left, outer.right - Math.round(inner.right));
      mark.setAttribute('data-on', '');
    }
    go(home());

    let width = box.clientWidth;
    const watch = new ResizeObserver(() => {
      if (box.clientWidth === width) return;
      width = box.clientWidth;
      go(home(), false);
    });
    watch.observe(box);
    const again = () => go(home(), false); // the words change width when their font arrives
    document.fonts.addEventListener('loadingdone', again);

    let wait = 0;
    const to = (event: Event) => {
      clearTimeout(wait);
      const item = (event.target as Element).closest<HTMLElement>('a')?.querySelector<HTMLElement>(follow!);
      if (item) go(item);
    };
    const back = (event: Event) => {
      clearTimeout(wait);
      // a finger is lifted before the page it asked for is there: the line waits for it
      if (event instanceof PointerEvent && event.pointerType === 'touch') wait = window.setTimeout(() => go(home()), 420);
      else go(home());
    };
    if (follow) {
      box.addEventListener('pointerover', to);
      box.addEventListener('focusin', to);
      box.addEventListener('pointerleave', back);
      box.addEventListener('focusout', back);
    }
    return () => {
      clearTimeout(wait);
      watch.disconnect();
      document.fonts.removeEventListener('loadingdone', again);
      box.removeEventListener('pointerover', to);
      box.removeEventListener('focusin', to);
      box.removeEventListener('pointerleave', back);
      box.removeEventListener('focusout', back);
    };
  }, [at, now, line, follow]);

  return <span ref={ref} className="glide" aria-hidden="true" />;
}
