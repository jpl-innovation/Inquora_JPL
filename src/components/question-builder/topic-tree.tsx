'use client';

import { useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { topics } from '#content/question-builder/topics';
import { t } from '#words';
import { optionsAt, typed } from '@/lib/path';
import type { Choice, Path } from '@/lib/types';

const same = (a: Choice | undefined, b: Choice) => a !== undefined && a.id === b.id && a.name.en === b.name.en;

function Name({ choice, level }: { choice: Choice; level: number }) {
  const { en, vi } = choice.name;
  const typedByStudent = choice.id === null;
  return (
    <span className="min-w-0">
      <b className={`voice-${level}`} lang={typedByStudent ? undefined : 'en'}>
        {en}
      </b>
      {t.lang === 'vi' && en !== vi && <small>{vi}</small>}
    </span>
  );
}

function OwnBranch({ level, value, alone, onPick }: { level: number; value: Choice | undefined; alone: boolean; onPick: (choice: Choice) => void }) {
  const b = t.builder;
  const [writing, setWriting] = useState(false);
  const name = b.levels[level]!;

  if (!writing && !(alone && !value)) {
    return (
      <button type="button" className="node" aria-pressed={value !== undefined} onClick={() => setWriting(true)}>
        {value ? <Name choice={value} level={level} /> : <b>{b.own}</b>}
        {value && <span className="chg">{b.change}</span>}
      </button>
    );
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = event.currentTarget.elements.namedItem('own') as HTMLInputElement;
    if (!input.value.trim()) return input.focus();
    setWriting(false);
    onPick(typed(input.value));
  }
  return (
    <form onSubmit={submit}>
      <input
        name="own"
        className="field"
        aria-label={b.ownLabel(name)}
        placeholder={`${b.ownPlaceholder[level]}…`}
        defaultValue={value?.name.en}
        maxLength={60}
        autoComplete="off"
        enterKeyHint="done"
        autoFocus={writing}
      />
      <button className="btn btn-quiet">{b.ownDone}</button>
    </form>
  );
}

type Props = {
  path: Path;
  /** How many levels to show. The landing demo stops at three. */
  levels: number;
  names: string[];
  /** Lets students type a branch of their own. */
  own?: boolean;
  onPick: (level: number, choice: Choice) => void;
};

/** The topic tree. Side by side on a wide screen, one path down the page on a narrow one. */
export function TopicTree({ path, levels, names, own = false, onPick }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [reopened, setReopened] = useState<number | null>(null); // an earlier level, opened again on a narrow screen
  const shown = Math.min(path.length + 1, levels);
  const ahead: (Choice | undefined)[] = [...path]; // the first branch of each level still to come, shown as an example
  for (let n = path.length; n < levels; n++) ahead[n] = optionsAt(topics, ahead.slice(0, n) as Path, n)[0];

  function pick(level: number, choice: Choice) {
    ref.current!.dataset.live = ''; // from now on new branches grow in
    setReopened(null);
    if (!same(path[level], choice)) onPick(level, choice);
    if (choice.id !== null) return;
    // The form just closed, so take the keyboard to the next one, or back to what was typed.
    requestAnimationFrame(() => {
      const at = (n: number, what: string) => ref.current?.querySelector<HTMLElement>(`[data-level="${n}"] ${what}`);
      (at(level + 1, 'input') ?? at(level, '[aria-pressed="true"]'))?.focus();
    });
  }

  return (
    <div ref={ref} id="path" tabIndex={-1} className="tree" style={{ '--levels': levels } as CSSProperties}>
      {Array.from({ length: shown }, (_, level) => {
        const options = optionsAt(topics, path, level);
        const chosen = path[level];
        const index = options.findIndex((x) => x.id === chosen?.id);
        const rows = options.length + (own ? 1 : 0);
        const at = (n: number) => {
          const list = optionsAt(topics, path, n);
          const i = list.findIndex((x) => x.id === path[n]?.id);
          return i < 0 ? list.length : i;
        };
        const open = (reopened ?? path.length) === level;
        const more = level + 1 < shown;
        const style = { '--n': rows, '--s': index < 0 ? options.length : index, '--p': level ? at(level - 1) : 0 } as CSSProperties;
        return (
          <div key={level} data-level={level} role="group" aria-labelledby={`level-${level}`} style={style} className={`col ${chosen ? 'has' : ''} ${open ? 'open' : ''}`}>
            <p className="lvl" id={`level-${level}`}>
              {names[level]}
              <small>{t.builder.levelHints[level]}</small>
            </p>
            <ul className="rows">
              {options.map((option, i) => (
                <li key={option.id} className={i === index ? `sel ${more ? 'more' : ''}` : ''}>
                  <button
                    type="button"
                    className="node"
                    aria-pressed={i === index}
                    onClick={() => (i === index ? setReopened(open ? null : level) : pick(level, option))}
                  >
                    <Name choice={option} level={level} />
                    {i === index && <span className="chg">{t.builder.change}</span>}
                  </button>
                </li>
              ))}
              {own && (
                <li className={`own ${chosen?.id === null ? `sel ${more ? 'more' : ''}` : ''}`}>
                  <OwnBranch key={chosen?.id === null ? chosen.name.en : 'none'} level={level} value={chosen?.id === null ? chosen : undefined} alone={options.length === 0} onPick={(choice) => pick(level, choice)} />
                </li>
              )}
            </ul>
          </div>
        );
      })}
      {Array.from({ length: levels - shown }, (_, i) => {
        const level = shown + i;
        const example = ahead[level]?.name;
        return (
          <div key={level} aria-hidden="true" className="col ghost">
            <p className="lvl">
              {names[level]}
              <small>{t.builder.levelHints[level]}</small>
            </p>
            <ul className="rows">
              <li>
                <span className="node">
                  <span>
                    {t.concepts.example(example?.en ?? t.builder.ownPlaceholder[level]!)}
                    {example && <small>{example[t.lang]}</small>}
                  </span>
                </span>
              </li>
            </ul>
          </div>
        );
      })}
    </div>
  );
}
