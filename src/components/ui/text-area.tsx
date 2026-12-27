'use client';

import { useTips } from './tips';

type Props = { id: string; label: string; hint?: string; tips?: readonly string[]; value: string; onChange: (text: string) => void; rows?: number; max?: number; className?: string };

export function TextArea({ id, label, hint, tips, value, onChange, rows = 3, max = 1000, className }: Props) {
  const help = useTips(id, tips, Boolean(hint));
  return (
    <div className={className}>
      <label htmlFor={id} className="block font-semibold">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-base text-soft">
          {hint}
        </p>
      )}
      <textarea id={id} {...help.box} className="field mt-2" rows={rows} maxLength={max} value={value} onChange={(e) => onChange(e.target.value)} />
      {help.tips}
    </div>
  );
}
