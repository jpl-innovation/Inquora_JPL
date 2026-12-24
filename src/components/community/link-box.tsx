import { CopyButton } from '@/components/ui/copy-button';
import { t } from '@/i18n/vi';

/** A link that was just made, ready to send. */
export function LinkBox({ link, label }: { link: string; label: string }) {
  const p = t.peer;
  return (
    <div className="panel cut tone-yellow swap mt-6">
      <label htmlFor="made-link" className="text-lg font-semibold">
        {label}
      </label>
      <input id="made-link" readOnly className="field mt-2 mb-4" value={link} onFocus={(e) => e.target.select()} />
      <CopyButton key={link} text={link} label={p.copy} done={p.copied} failed={p.failed} />
      {link.length > 4000 && <p className="mt-3 text-base">{p.long}</p>}
    </div>
  );
}
