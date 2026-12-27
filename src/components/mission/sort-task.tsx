'use client';

import { useState } from 'react';
import type { DraftOf } from '@/components/lesson/use-draft';
import { StillAsking } from '@/components/ui/still-asking';
import { Place, useDrag, Zones } from '@/components/worksheet/zones';
import { t } from '#words';
import { cardRight, placeOf, placesOf, sortLeft } from '@/lib/missions';
import { checkNow, isFresh } from '@/lib/missions/state';
import type { SortBlock } from '@/lib/missions/type';
import type { WorkDraft } from '@/lib/types';
import { Rich } from './rich';
import { Verdict } from './verdict';

/** Cards to put where they belong: dragged with a mouse, or placed on the card itself. Nothing is said before all are checked. */
export function SortTask({ block, draft, update }: DraftOf<WorkDraft> & { block: SortBlock }) {
  const m = t.mission;
  const { id, title, text, cards, kinds } = block;
  const [full, setFull] = useState('');
  const at = (card: string) => placeOf(draft, block, card);
  const free = kinds.some((kind) => kind.room);
  const zones = kinds.map((kind) => ({ ...kind, meaning: '', vi: kind.room ? `${kind.vi ? `${kind.vi}, ` : ''}${m.room(cards.filter((c) => at(c.id) === kind.id).length, kind.room)}` : kind.vi }));
  function put(card: string, zone: string) {
    const kind = kinds.find((k) => k.id === zone);
    if (kind?.room && at(card) !== zone && cards.filter((c) => at(c.id) === zone).length >= kind.room) return setFull(m.full(kind.name));
    setFull('');
    update({ picks: { ...draft.picks, [`${id}:${card}`]: zone } });
  }
  const drag = useDrag(put);
  const now = placesOf(draft, block);
  const checked = isFresh(draft, id, now);
  const left = sortLeft(draft, block);
  // Where cards may be left out, a card that belongs nowhere is right as long as it lies nowhere.
  const good = (card: (typeof cards)[number]) => cardRight(card, at(card.id));
  const count = cards.filter(good).length;
  const places = free ? [...zones, { id: '', name: m.leaveOut, vi: '', meaning: '' }] : zones;
  return (
    <div className="task">
      <h2 id={id} tabIndex={-1} className="voice-3 text-[clamp(1.5rem,1.2rem+1.2vw,2.1rem)] leading-[1.14]">
        {title}
      </h2>
      {text && (
        <p className="mt-2 max-w-[66ch]">
          <Rich text={text} />
        </p>
      )}
      <Zones className={`mt-6 ${kinds.length === 3 ? 'three' : 'many-zones'}`} cards={cards} zones={zones} placed={(card) => at(card) || undefined} drag={drag} />
      <p role="alert" className="mt-3 font-semibold empty:hidden">
        {full}
      </p>
      <ul className="mt-6 grid gap-4 md:grid-cols-2">
        {cards.map((card) => (
          <li key={card.id} className="judge" data-said={checked ? (good(card) ? 'right' : 'wrong') : undefined}>
            <p className="text-lg leading-snug font-semibold">{card.text}</p>
            {card.source && <p className="mt-1 text-base text-soft">{card.source}</p>}
            <Place name={`${id}-${card.id}`} card={card.short} zones={places} value={free ? at(card.id) : at(card.id) || undefined} onPick={(zone) => put(card.id, zone)} />
            {checked && (
              <div className="swap mt-4 flex gap-3 text-base">
                <StillAsking done={good(card)} />
                <p className="min-w-0">
                  <strong className="font-semibold">{good(card) ? m.right : m.belongs(card.answer.map((a) => places.find((k) => k.id === a)?.name ?? m.leaveOut).join(` ${m.or} `))}</strong> <Rich text={card.why} />
                </p>
              </div>
            )}
          </li>
        ))}
      </ul>
      {!checked && (
        <button type="button" className="btn mt-6 max-sm:w-full" aria-disabled={left > 0} aria-describedby={`${id}-left`} onClick={() => left <= 0 && update(checkNow(draft, id, now))}>
          {m.check}
        </button>
      )}
      <p id={`${id}-left`} className="mt-2 text-base empty:hidden">
        {!checked && left > 0 ? m.cardsLeft(left) : ''}
      </p>
      <Verdict right={checked ? count === cards.length : null} words={m.sorted(count, cards.length)}>
        {count < cards.length && <p className="mt-2 text-base">{m.moveAgain}</p>}
      </Verdict>
    </div>
  );
}
