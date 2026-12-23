type Props = { id: string; label: string; hint?: string; value: string; onChange: (text: string) => void; rows?: number; max?: number; className?: string };

export function TextArea({ id, label, hint, value, onChange, rows = 3, max = 1000, className }: Props) {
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
      <textarea id={id} aria-describedby={hint && `${id}-hint`} className="field mt-2" rows={rows} maxLength={max} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
