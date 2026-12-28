import type { ReactNode } from 'react';

/** One of a few, each in a box of its own. */
export function Choices<T extends string>({ name, legend, all, value, onPick, children }: { name: string; legend: string; all: Record<T, string>; value: T | null; onPick: (to: T, from: HTMLElement) => void; children?: (id: T) => ReactNode }) {
  return (
    <fieldset>
      <legend className="font-semibold">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {(Object.keys(all) as T[]).map((id) => (
          <label key={id} className="choice min-h-[48px] grid-flow-col gap-3 px-4">
            <input type="radio" name={name} className="sr-only" checked={value === id} onChange={(e) => onPick(id, e.currentTarget.parentElement!)} />
            {children?.(id)}
            <span className="font-semibold">{all[id]}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
