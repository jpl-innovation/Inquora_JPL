'use client';

import { useState, type ReactNode } from 'react';
import { t } from '#words';

/** Up to three questions that open under a box when the student enters it. They stay until closed by hand: closing by
    themselves would move the button the student is about to press. A screen reader hears them with the box, open or not. */
export function useTips(id: string, tips: readonly string[] | undefined, hint?: boolean): { box: { onFocus?: () => void; 'aria-describedby'?: string }; tips: ReactNode } {
  const [state, setState] = useState<'new' | 'open' | 'closed'>('new');
  const about = [hint && `${id}-hint`, tips?.length && `${id}-tips`].filter(Boolean).join(' ') || undefined;
  if (!tips?.length) return { box: { 'aria-describedby': about }, tips: null };
  return {
    box: { onFocus: () => state === 'new' && setState('open'), 'aria-describedby': about },
    tips: (
      <div className="tips" data-open={state === 'open' || undefined}>
        <ul id={`${id}-tips`} hidden={state !== 'open'}>
          {tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
        {state !== 'new' && (
          <button type="button" className="link text-base" aria-expanded={state === 'open'} aria-controls={`${id}-tips`} onClick={() => setState(state === 'open' ? 'closed' : 'open')}>
            {state === 'open' ? t.tips.hide : t.tips.show}
          </button>
        )}
      </div>
    ),
  };
}
