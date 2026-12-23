import type { Ref } from 'react';

type Props<G extends string> = { ref?: Ref<HTMLDivElement>; title: string; gaps: G[]; words: Record<G, string>; onFix: (part: G) => void; className?: string };

/** What is still missing. Each line takes the student to the place to fix it. */
export function Gaps<G extends string>({ ref, title, gaps, words, onFix, className = '' }: Props<G>) {
  return (
    <div ref={ref} tabIndex={-1} className={className}>
      <h2 className="text-xl">{title}</h2>
      <ul className="mt-1">
        {gaps.map((part) => (
          <li key={part}>
            <button type="button" className="link" onClick={() => onFix(part)}>
              {words[part]}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
