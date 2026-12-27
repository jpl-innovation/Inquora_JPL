/** Beside something still unclear or not done yet: an empty ring. Once done it fills and wakes up as one of INQUORA's heads. */
export function StillAsking({ done = false }: { done?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" className={`still ${done ? 'done' : ''} mt-0.5 flex-none`}>
      <circle className="ring" cx="12" cy="12" r="9" />
      <circle className="head" cx="12" cy="12" r="11" />
      <g className="wake">
        <circle cx="8.4" cy="11" r="2.6" />
        <circle cx="16" cy="11" r="2.6" />
      </g>
    </svg>
  );
}
