'use client';

import { useEffect } from 'react';

const PICKED = '.tile, .node, .source-card, .rate label, .choice';

/** Tells a control where the pointer touched it: a button's ink starts there and drains to where the pointer left. */
export function Ink() {
  useEffect(() => {
    const place = (event: PointerEvent) => {
      const at = (event.target as Element).closest<HTMLElement>(event.type === 'pointerdown' ? PICKED : '.btn');
      if (!at || (event.type !== 'pointerdown' && at.contains(event.relatedTarget as Node | null))) return;
      if (event.type === 'pointerout' && at.getAnimations({ subtree: true }).length) return; // half drawn: it would jump
      at.style.setProperty('--ink-x', `${event.clientX - at.getBoundingClientRect().left}px`);
    };
    const events = ['pointerover', 'pointerout', 'pointerdown'] as const;
    for (const name of events) document.addEventListener(name, place, { passive: true });
    return () => {
      for (const name of events) document.removeEventListener(name, place);
    };
  }, []);
  return null;
}
