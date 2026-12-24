'use client';

import { useEffect } from 'react';

const PICKED = '.tile, .node, .source-card, .rate label, .choice';

/** Tells a control where the pointer touched it: a button's ink starts there and drains to where the pointer left. */
export function Ink() {
  useEffect(() => {
    const place = (event: PointerEvent) => {
      const at = (event.target as Element).closest<HTMLElement>(event.type === 'pointerdown' ? PICKED : '.btn');
      if (!at || (event.type !== 'pointerdown' && at.contains(event.relatedTarget as Node | null))) return;
      const box = at.getBoundingClientRect();
      at.style.setProperty('--ink-x', `${event.clientX - box.left}px`);
      at.style.setProperty('--ink-y', `${event.clientY - box.top}px`);
    };
    const events = ['pointerover', 'pointerout', 'pointerdown'] as const;
    for (const name of events) document.addEventListener(name, place, { passive: true });
    return () => {
      for (const name of events) document.removeEventListener(name, place);
    };
  }, []);
  return null;
}
