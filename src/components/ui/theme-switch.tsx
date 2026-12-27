'use client';

import { useSyncExternalStore } from 'react';
import { t } from '#words';
import { isDark, setTheme, watchTheme } from '@/lib/theme';

export function ThemeSwitch() {
  const dark = useSyncExternalStore(watchTheme, isDark, () => false);
  return (
    <button type="button" aria-pressed={dark} aria-label={t.nav.dark} title={t.nav.dark} className="sky-switch grid size-11 place-items-center" onClick={(e) => setTheme(!dark, e.currentTarget)}>
      <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
        <mask id="moon">
          <rect width="24" height="24" fill="#fff" />
          <circle className="shade" cx="16.5" cy="8" r="7.4" fill="#000" />
        </mask>
        <g mask="url(#moon)">
          <circle className="disc" cx="12" cy="12" r="5.2" fill="currentColor" />
        </g>
        <path className="rays" d="M12 1.6v3M12 19.4v3M1.6 12h3M19.4 12h3M4.65 4.65l2.1 2.1M17.25 17.25l2.1 2.1M4.65 19.35l2.1-2.1M17.25 6.75l2.1-2.1" stroke="currentColor" strokeWidth="2.3" />
      </svg>
    </button>
  );
}
