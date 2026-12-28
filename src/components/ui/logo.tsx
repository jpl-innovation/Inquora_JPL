import { looking } from '@/components/art/glass';

/** The eyes alone. */
export function Eyes() {
  return (
    <svg viewBox="0 0 46 24" width="46" height="24" stroke="#14231f" strokeWidth="2.5" aria-hidden="true" className="eyes-only">
      <g fill="#fff">
        <circle cx="12" cy="13" r="10.5" />
        <circle cx="34" cy="13" r="10.5" />
      </g>
      <g fill="#e0a100">
        <circle cx="15" cy="12" r="4.5" />
        <circle cx="37" cy="12" r="4.5" />
      </g>
    </svg>
  );
}

/** They look over the top edge of a main button when it is pointed at (styles/motion.css). */
export function Peek() {
  return (
    <span className="peek">
      <Eyes />
    </span>
  );
}

/** Curious: a Q with two eyes. The ring takes the colour of the words around it, the eyes are gold. Beside the name, so it is not read out. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={`logo ${className ?? ''}`}>
      <circle className="glass" cx="30" cy="30" r="17" />
      <path fill="currentColor" fillRule="evenodd" d="M30 3A27 27 0 0 1 51.3 46.6L60 55.3L53.5 61.8L44.3 52.9A27 27 0 1 1 30 3ZM30 14A16 16 0 1 0 30 46A16 16 0 1 0 30 14Z" />
      <g {...looking({ x: 30, y: 30, dx: -2.75, dy: 5, far: 4 })}>
        <g className="eyes">
          <circle cx="26.5" cy="25" r="4.6" />
          <circle cx="39" cy="25" r="4.6" />
        </g>
      </g>
    </svg>
  );
}
