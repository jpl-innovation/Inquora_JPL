import type { Hair, Shirt } from '@/lib/types';

/** A person of INQUORA: the head of its question mark, with the logo's curious eyes. The teammates and the student are drawn the same way. */
export function Face({ hair, shirt, className = '' }: { hair: Hair; shirt: Shirt; className?: string }) {
  return (
    <svg viewBox="0 0 96 96" width="72" height="72" aria-hidden="true" className={`mate-face flex-none ${className}`}>
      <path d="M8 98c0-22 16-32 40-32s40 10 40 32z" fill={`var(--color-${shirt})`} />
      <circle cx="48" cy="40" r="28" fill="var(--head)" />
      {hair === 'linh' && <path d="M72 34c14 2 16 18 10 30-8-2-14-10-14-18z" fill="var(--head)" />}
      {hair === 'khoi' && <path d="M26 24 30 6l12 10L52 4l8 12 12-6 2 18z" fill="var(--head)" />}
      {hair === 'an' && <circle cx="48" cy="9" r="11" fill="var(--head)" />}
      <g className="mate-eyes" fill="#ffc83d">
        <circle cx="42" cy="38" r="5" />
        <circle cx="60" cy="38" r="5" />
      </g>
    </svg>
  );
}
