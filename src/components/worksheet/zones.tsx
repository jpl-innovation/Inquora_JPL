'use client';

import { useRef, useState, type PointerEvent, type ReactNode } from 'react';
import type { Kind } from '@/content/lesson-type';
import { t } from '@/i18n/vi';

/** Drags a card with a mouse or a pen onto an element marked `data-zone`. Fingers scroll the page, and use the choices on the card instead. */
export function useDrag(onDrop: (id: string, zone: string, before: string | null) => void) {
  const [over, setOver] = useState<string | null>(null);
  const from = useRef<{ x: number; y: number } | null>(null);
  const under = (event: PointerEvent) => {
    const all = document.elementsFromPoint(event.clientX, event.clientY).filter((el) => !event.currentTarget.contains(el));
    const zone = all.map((el) => el.closest<HTMLElement>('[data-zone]')).find(Boolean);
    const card = all.map((el) => el.closest<HTMLElement>('[data-card]')).find(Boolean);
    return { zone: zone?.dataset.zone ?? null, before: card?.dataset.card ?? null };
  };
  const end = (event: PointerEvent<HTMLElement>) => {
    from.current = null;
    setOver(null);
    event.currentTarget.removeAttribute('data-held');
    event.currentTarget.style.removeProperty('translate');
  };
  const grab = (id: string) => ({
    'data-card': id,
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType === 'touch' || event.button !== 0 || (event.target as Element).closest('button')) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      from.current = { x: event.clientX, y: event.clientY };
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (!from.current) return;
      const [dx, dy] = [event.clientX - from.current.x, event.clientY - from.current.y];
      if (!event.currentTarget.hasAttribute('data-held') && Math.hypot(dx, dy) < 5) return;
      event.currentTarget.setAttribute('data-held', '');
      event.currentTarget.style.translate = `${dx}px ${dy}px`;
      setOver(under(event).zone);
    },
    onPointerUp: (event: PointerEvent<HTMLElement>) => {
      const held = event.currentTarget.hasAttribute('data-held');
      const { zone, before } = held ? under(event) : { zone: null, before: null };
      end(event);
      if (zone !== null) onDrop(id, zone, before);
    },
    onPointerCancel: end,
  });
  return { over, grab };
}

type Card = { id: string; short: string };
type Props = {
  cards: Card[];
  zones: Kind[];
  placed: (id: string) => string | undefined;
  drag: ReturnType<typeof useDrag>;
  className?: string;
  top?: ReactNode;
};

/** Where cards can be put. A picture of the choices made on the cards, so it is hidden from screen readers. */
export function Zones({ cards, zones, placed, drag: { over, grab }, className = '', top }: Props) {
  const z = t.zones;
  const waiting = cards.filter((card) => !placed(card.id));
  const chip = (card: Card) => (
    <span key={card.id} className="chip" {...grab(card.id)}>
      {card.short}
    </span>
  );
  return (
    <div aria-hidden="true" className={`zones ${className}`}>
      {top}
      {zones.map((zone, i) => {
        const inside = cards.filter((card) => placed(card.id) === zone.id);
        return (
          <div key={zone.id} data-zone={zone.id} data-over={over === zone.id || undefined} className={`zone zone-${i}`}>
            <p className="voice-3 font-head text-2xl leading-none">{zone.name}</p>
            {zone.vi && <p className="mt-0.5 text-base">{zone.vi}</p>}
            <div className="mt-3 flex min-h-11 flex-wrap items-start gap-2">{inside.length ? inside.map(chip) : <span className="self-center text-base opacity-80">{z.empty}</span>}</div>
          </div>
        );
      })}
      {waiting.length > 0 && (
        <div data-zone="" className="waiting">
          <p className="text-base">{z.waiting}</p>
          <div className="mt-2 flex flex-wrap gap-2">{waiting.map(chip)}</div>
        </div>
      )}
    </div>
  );
}

/** The same choice, on the card itself: works with a finger, a keyboard and a screen reader. */
export function Place({ name, card, zones, value, onPick }: { name: string; card: string; zones: Kind[]; value?: string; onPick: (zone: string) => void }) {
  return (
    <fieldset className="mt-4">
      <legend className="sr-only">{t.zones.where(card)}</legend>
      <div className="choices places">
        {zones.map((zone) => (
          <label key={zone.id} className="choice">
            <input type="radio" className="sr-only" name={name} checked={value === zone.id} onChange={() => onPick(zone.id)} />
            <span className="font-semibold leading-tight">{zone.name}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
