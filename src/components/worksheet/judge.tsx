import type { Item, Kind } from '@/content/lesson-type';
import { t } from '#words';

type Props = { id: string; label: string; items: Item[]; kinds: Kind[]; picked: (id: string) => string | undefined; onPick: (id: string, kind: string) => void; lang?: 'en'; one?: boolean };

/** Reads a line, says what kind it is, and answers at once with the right kind and why. */
export function Judge({ id, label, items, kinds, picked, onPick, lang, one }: Props) {
  return (
    <div id={id} tabIndex={-1} role="group" aria-label={label} className={`mt-6 grid gap-4 ${one ? '' : 'md:grid-cols-2'}`}>
      {items.map((item) => {
        const mine = picked(item.id);
        const right = mine === item.answer;
        return (
          <fieldset key={item.id} className="judge">
            <legend className="sr-only">{item.text}</legend>
            <p aria-hidden="true" lang={lang} className="text-lg leading-snug font-semibold">
              {item.text}
            </p>
            {item.vi && <p className="mt-1.5 text-base text-soft">{item.vi}</p>}
            <div className="choices">
              {kinds.map((kind) => (
                <label key={kind.id} className="choice">
                  <input type="radio" className="sr-only" name={`${id}-${item.id}`} checked={mine === kind.id} onChange={() => onPick(item.id, kind.id)} />
                  <span className="voice-3 font-head text-xl leading-none">{kind.name}</span>
                  {kind.vi && <span className="text-base leading-tight">{kind.vi}</span>}
                </label>
              ))}
            </div>
            <p role="status" className="mt-3 text-base empty:hidden">
              {mine && (
                <span key={mine} className="swap block">
                  <strong className="font-semibold">{right ? t.judge.same : t.judge.other(kinds.find((kind) => kind.id === item.answer)!.name)}</strong> {item.why}
                </span>
              )}
            </p>
          </fieldset>
        );
      })}
    </div>
  );
}
