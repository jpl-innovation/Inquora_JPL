'use client';

import { useEffect, useRef, useState } from 'react';
import { t } from '#words';
import { keepPlace, turnTo, twoLanguages } from '@/lib/language';
import type { Lang } from '@/lib/types';

const languages = [
  { id: 'vi', short: 'VI', name: 'Tiếng Việt' },
  { id: 'en', short: 'EN', name: 'English' },
] as const;

export function LanguageSwitch() {
  const [at, setAt] = useState<Lang>(t.lang);
  const callOff = useRef<() => void>(undefined);
  useEffect(() => {
    const stop = keepPlace();
    // Back to a page the browser kept: the knob returns to its own language.
    const back = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      setAt(t.lang);
      document.getElementById('lang-turn')?.remove();
    };
    window.addEventListener('pageshow', back);
    return () => {
      stop();
      window.removeEventListener('pageshow', back);
    };
  }, []);
  if (!twoLanguages) return null;

  // The knob goes at once, the page a moment later.
  function press(to: Lang) {
    callOff.current?.();
    setAt(to);
    callOff.current = to === t.lang ? undefined : turnTo(to);
  }

  return (
    <div role="group" aria-label={t.nav.language} translate="no" className="languages" data-at={at}>
      <span className="knob" aria-hidden="true">
        <i />
        <i />
      </span>
      {languages.map(({ id, short, name }) => (
        <button key={id} type="button" lang={id} aria-pressed={id === at} title={name} onClick={() => press(id)}>
          <span aria-hidden="true" className="short">
            {short}
          </span>
          <span className="sr-only">{name}</span>
        </button>
      ))}
    </div>
  );
}
