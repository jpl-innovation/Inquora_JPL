'use client';

import { useEffect } from 'react';

import type { Glass } from '@/components/art/glass';

/** The eyes of Curious follow the pointer, or look at where a finger was put down. */
export function Look() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const eyes = () => document.querySelectorAll<SVGGElement>('.look');
    let at: Pick<PointerEvent, 'clientX' | 'clientY'>;
    let frame = 0;
    const turn = () => {
      frame = 0;
      const seen = [...eyes()].map((el) => ({ el, on: el.ownerSVGElement!.getScreenCTM() })); // all measured first, then all moved
      for (const { el, on } of seen) {
        if (!on || el.getAnimations({ subtree: true }).some((a) => a instanceof CSSAnimation && a.playState === 'running')) continue; // opening or blinking
        const { x, y, dx, dy, far } = JSON.parse(el.dataset.look!) as Glass;
        const toX = (at.clientX - on.e) / on.a - x;
        const toY = (at.clientY - on.f) / on.d - y;
        const reach = far / Math.max(Math.hypot(toX, toY), far * 5); // close by they turn only a little
        el.style.translate = `${dx + toX * reach}px ${dy + toY * reach}px`;
      }
    };
    const move = (event: PointerEvent | TouchEvent) => {
      at = 'touches' in event ? event.touches[0]! : event;
      frame ||= requestAnimationFrame(turn);
    };
    const rest = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      for (const el of eyes()) el.style.translate = '';
    };
    const root = document.documentElement;
    root.addEventListener('pointermove', move, { passive: true });
    root.addEventListener('pointerdown', move, { passive: true });
    root.addEventListener('touchmove', move, { passive: true }); // goes on while the page scrolls, the pointer does not
    root.addEventListener('mouseleave', rest);
    return () => {
      cancelAnimationFrame(frame);
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerdown', move);
      root.removeEventListener('touchmove', move);
      root.removeEventListener('mouseleave', rest);
    };
  }, []);
  return null;
}
