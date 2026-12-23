/** The class's question mark, beside something still unclear or not done yet. Once done, only the head is left. */
export function StillAsking({ done = false }: { done?: boolean }) {
  return (
    <svg viewBox="0 0 22 32" width="17" height="25" aria-hidden="true" className={`still ${done ? 'done' : ''} mt-0.5 flex-none`}>
      <path pathLength="1" d="M3.4 9.2C3.4 5 6.7 2.2 11 2.2s7.6 2.7 7.6 6.7C18.6 14.6 11 14.2 11 21.6" fill="none" stroke="var(--color-coral)" strokeWidth="4.4" />
      <circle cx="11" cy="28.6" r="3.2" fill="var(--color-ink)" />
    </svg>
  );
}
