/** Curious: a Q with two eyes. The ring takes the colour of the words around it, the eyes are gold. Beside the name, so it is not read out. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={`logo ${className ?? ''}`}>
      <circle className="glass" cx="30" cy="30" r="17" />
      <path fill="currentColor" fillRule="evenodd" d="M30 3A27 27 0 0 1 51.3 46.6L60 55.3L53.5 61.8L44.3 52.9A27 27 0 1 1 30 3ZM30 14A16 16 0 1 0 30 46A16 16 0 1 0 30 14Z" />
      <g className="eyes">
        <circle cx="26.5" cy="25" r="4.6" />
        <circle cx="39" cy="25" r="4.6" />
      </g>
    </svg>
  );
}
