'use client';

import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import type { DraftOf } from '@/components/lesson/use-draft';
import { TextArea } from '@/components/ui/text-area';
import { Note } from '@/components/worksheet/note';
import { t } from '#words';
import { checkNow, lastChecked, valueOf, wasChecked } from '@/lib/missions/state';
import {
  chooseLevel, chooseTopic, focusLine, focusName, focusNotes, focusPick, levelName, optionsAt, questionOf, review, stampOf, topicName, whenOptions,
  type Criterion, type Leaf, type Part, type TreeBlock,
} from '@/lib/missions/tree';
import type { WorkDraft } from '@/lib/types';

type Props = DraftOf<WorkDraft> & { block: TreeBlock };
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function TreeTask(props: Props) {
  const Mode = { topic: TopicCards, path: Tree, focus: Focus, question: Question, check: Check }[props.block.id];
  const { id, title, text } = props.block;
  return (
    <div className="task">
      <h2 id={id} tabIndex={-1} className="voice-3 text-[clamp(1.5rem,1.2rem+1.2vw,2.1rem)] leading-[1.14]">
        {title}
      </h2>
      {text && <p className="mt-2 max-w-[66ch] whitespace-pre-line">{text}</p>}
      <Mode {...props} />
    </div>
  );
}

/** One answer among a few, as a radio, with a box of its own for "other". */
function Pick({ name, value, checked, onPick, children }: { name: string; value: string; checked: boolean; onPick: () => void; children: ReactNode }) {
  return (
    <label className="choice answer">
      <input type="radio" name={name} value={value} className="sr-only" checked={checked} onChange={onPick} />
      <span className="answer-box" aria-hidden="true" />
      <span className="min-w-0 wrap-anywhere">{children}</span>
    </label>
  );
}

function Box({ id, label, placeholder, value, onChange }: { id: string; label: string; placeholder: string; value: string; onChange: (text: string) => void }) {
  return (
    <div className="mt-3 max-w-[32rem]">
      <label htmlFor={id} className="block font-semibold">
        {label}
      </label>
      <input id={id} className="field mt-2" placeholder={placeholder} value={value} maxLength={90} autoComplete="off" onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

function TopicCards({ block, draft, update }: Props) {
  const w = t.mission.tree;
  const now = valueOf(draft, 'topic');
  const cards = [...block.topics, { id: 'own', name: w.ownTopic, about: w.ownTopicAbout }];
  return (
    <>
      <fieldset>
        <legend className="sr-only">{block.title}</legend>
        <div className="mtree-cards">
          {cards.map((c) => (
            <Pick key={c.id} name="topic" value={c.id} checked={now === c.id} onPick={() => update(chooseTopic(draft, c.id))}>
              <strong className="block font-semibold">{c.name}</strong>
              <span className="block text-base">{c.about}</span>
            </Pick>
          ))}
        </div>
      </fieldset>
      {now === 'own' && (
        <Box id="topic:text" label={w.ownTopicLabel} placeholder={w.ownTopicHere} value={draft.texts.topic ?? ''} onChange={(text) => update({ texts: { ...draft.texts, topic: text } })} />
      )}
    </>
  );
}

/** A direction typed by the student. It only counts once they press the button, so the tree does not grow under their fingers. */
function OwnBranch({ level, value, open, onSave }: { level: number; value: string; open: boolean; onSave: (text: string) => void }) {
  const w = t.mission.tree;
  const [writing, setWriting] = useState(false);
  if (!open && !writing)
    return (
      <button type="button" className="mtree-branch" data-id="own" onClick={() => setWriting(true)}>
        {w.explore}
        {value && <span className="block text-base">{value}</span>}
      </button>
    );
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = event.currentTarget.elements.namedItem('own') as HTMLInputElement;
    if (!input.value.trim()) return input.focus();
    onSave(input.value.trim());
  }
  return (
    <form onSubmit={submit} className="mtree-own">
      <label htmlFor={`path:${level}`} className="block font-semibold">
        {w.other}
      </label>
      <div className="mt-2 flex flex-wrap gap-2">
        <input id={`path:${level}`} name="own" className="field min-w-0 flex-1 basis-56" defaultValue={value} maxLength={90} autoComplete="off" autoFocus={writing} />
        <button className="btn btn-quiet">{w.useIt}</button>
      </div>
    </form>
  );
}

/** The narrowing tree: the topic at the top, one branch open at a time. Pressing an earlier branch opens it again. */
function Tree({ block, draft, update }: Props) {
  const w = t.mission.tree;
  const ref = useRef<HTMLOListElement>(null);
  const [reopened, setReopened] = useState(0);
  const topic = topicName(draft, block);
  const names = [1, 2, 3].map((n) => levelName(draft, block, n));
  const first = names.findIndex((name) => !name) + 1; // 0 when all three are chosen
  const open = reopened && (!first || reopened < first) ? reopened : first;

  function go(level: number) {
    requestAnimationFrame(() => ref.current?.querySelector<HTMLElement>(`[data-level="${level}"] :is(button, input), [data-end]`)?.focus());
  }
  function pick(level: number, id: string, text?: string) {
    update(chooseLevel(draft, level, id, text));
    setReopened(0);
    go(level < 3 && (!names[level] || level === 1) ? level + 1 : level);
  }
  return (
    <>
      <ol ref={ref} className="mtree">
        <li>
          <div className="mtree-node">
            <span className="mtree-level">{w.topic}</span>
            <strong>{topic}</strong>
          </div>
        </li>
        {[1, 2, 3].map((level) => {
          const name = names[level - 1]!;
          if (level !== open && (!name || (first && level > first))) return null;
          const options = optionsAt(draft, block, level);
          const now = valueOf(draft, `path:${level}`);
          const above = level === 1 ? topic : names[level - 2]!;
          return (
            <li key={level} data-level={level}>
              {level === open ? (
                <fieldset>
                  <legend className="font-semibold">{w.ask[level - 1]!(above)}</legend>
                  <div className="mtree-branches">
                    {options.map((o) => (
                      <button key={o.id} type="button" className="mtree-branch" data-id={o.id} aria-pressed={now === o.id} onClick={() => pick(level, o.id)}>
                        {cap(o.name)}
                      </button>
                    ))}
                    <OwnBranch level={level} value={now === 'own' ? name : ''} open={options.length === 0} onSave={(text) => pick(level, 'own', text)} />
                  </div>
                </fieldset>
              ) : (
                <button type="button" className="mtree-node" data-chosen={now} onClick={() => { setReopened(level); go(level); }}>
                  <span className="mtree-level">{w.levels[level - 1]}</span>
                  <strong>{cap(name)}</strong>
                  <span className="mtree-change">{w.change}</span>
                </button>
              )}
            </li>
          );
        })}
      </ol>
      <div role="status">
        {!open && (
          <p data-end tabIndex={-1} className="swap mt-4 max-w-[62ch] text-lg font-semibold">
            {w.found}
          </p>
        )}
      </div>
    </>
  );
}

function Focus({ block, draft, update }: Props) {
  const w = t.mission.tree;
  const lists: Record<Part, Leaf[]> = { who: block.who, when: whenOptions(draft, block), what: optionsAt(draft, block, 3) };
  const parts = ['who', 'when', 'what'] as const;
  const line = focusLine(draft, block);
  const wide = focusNotes(draft, block);
  const set = (part: Part, id: string) => update({ picks: { ...draft.picks, [`focus:${part}`]: id } });
  return (
    <>
      {parts.map((part, i) => {
        if (i > 0 && !focusName(draft, block, parts[i - 1]!)) return null; // one question at a time
        const now = focusPick(draft, part);
        const typed = part === 'what' && !valueOf(draft, 'focus:what') ? levelName(draft, block, 3) : (draft.texts[`focus:${part}`] ?? '');
        return (
          <fieldset key={part} className="mt-6">
            <legend className="text-lg font-semibold">{w.focus[part]}</legend>
            <div className="mtree-cards">
              {[...lists[part], { id: 'own', name: w.otherChoice }].map((o) => (
                <Pick key={o.id} name={`focus:${part}`} value={o.id} checked={now === o.id} onPick={() => set(part, o.id)}>
                  {cap(o.name)}
                </Pick>
              ))}
            </div>
            {now === 'own' && (
              <Box
                id={`focus:${part}`}
                label={w.otherLabel[part]}
                placeholder={w.typeHere}
                value={typed}
                onChange={(text) => update({ picks: { ...draft.picks, [`focus:${part}`]: 'own' }, texts: { ...draft.texts, [`focus:${part}`]: text } })}
              />
            )}
            <div role="status">
              {wide.includes(part) && <Note>{w.wide[part]}</Note>}
            </div>
          </fieldset>
        );
      })}
      <div role="status">
        {line && (
          <div className="panel cut tone-mint swap mt-6 max-w-[52rem]">
            <p className="font-semibold">{w.yourFocus}</p>
            <p className="mt-1 text-lg wrap-anywhere">{line}</p>
          </div>
        )}
      </div>
    </>
  );
}

function Question({ block, draft, update }: Props) {
  const w = t.mission.tree;
  const [shown, setShown] = useState(false);
  const text = draft.texts.question ?? '';
  const has = text.trim() !== '';
  const stamp = stampOf(draft, block);
  const last = lastChecked(draft, 'question');
  const checked = wasChecked(draft, 'question');
  const fresh = checked && last === stamp;
  const found = checked ? review(questionOf(last), draft, block) : [];
  const first = questionOf(draft.picks['1st:question'] ?? '');
  const history = (draft.texts['question:history'] ?? '').split('\n').filter(Boolean);

  function send() {
    const version = text.trim();
    update({
      picks: checkNow(draft, 'question', stamp).picks,
      texts: history.at(-1) === version ? draft.texts : { ...draft.texts, 'question:history': [...history, version].join('\n') },
    });
  }
  return (
    <>
      <p className="mt-4 max-w-[52rem]">
        <strong className="font-semibold">{w.yourFocus}: </strong>
        <span className="wrap-anywhere">{focusLine(draft, block)}</span>
      </p>
      {checked && first !== text.trim() && (
        <p className="mt-3 max-w-[52rem]">
          <strong className="font-semibold">{w.firstDraft}: </strong>
          <span className="wrap-anywhere">{first}</span>
        </p>
      )}
      <div className="mt-4">
        <TextArea id="question:text" label={checked ? w.revised : w.write} tips={w.tips} rows={2} max={300} className="max-w-[46rem]" value={text} onChange={(next) => update({ texts: { ...draft.texts, question: next.replace(/\n+/g, ' ') } })} />
      </div>
      {!fresh && (
        <button type="button" className="btn mt-4 max-sm:w-full" aria-disabled={!has} onClick={() => has && send()}>
          {checked ? w.again : w.submit}
        </button>
      )}
      <div role="status">
        {checked && (
          <div key={last} className="swap mt-6 max-w-[52rem]">
            <h3 className="text-xl font-semibold">{w.reviewTitle}</h3>
            <p className="mt-1 wrap-anywhere">“{questionOf(last)}”</p>
            {(['specific', 'clear', 'research'] as Criterion[]).map((by) => {
              const mine = found.filter((f) => f.by === by);
              return (
                <section key={by} className="panel cut tone-mint mt-3">
                  <h4 className="font-semibold">{w.criteria[by].name}</h4>
                  <p className="text-base">{w.criteria[by].asks}</p>
                  {mine.length ? (
                    mine.map((f) => {
                      const [what, why, how] = w.findings[f.id](f.word ?? '');
                      return (
                        <Note key={f.id}>
                          <strong className="font-semibold">{what}</strong> {why} {how}
                        </Note>
                      );
                    })
                  ) : (
                    <Note done>
                      {w.nothing} {w.criteria[by].self}
                    </Note>
                  )}
                </section>
              );
            })}
            <p className="mt-3 text-base">{w.limits}</p>
          </div>
        )}
      </div>
      {block.sample && checked && (
        <div className="mt-3">
          <button type="button" className="link" aria-expanded={shown} onClick={() => setShown(!shown)}>
            {shown ? t.suggested.hide : t.suggested.show}
          </button>
          {shown && (
            <div className="panel cut tone-yellow swap mt-3 max-w-[46rem]">
              <p className="text-base">{t.suggested.one}</p>
              <p className="mt-2 text-lg">{block.sample.text}</p>
              <p className="mt-3">{block.sample.why}</p>
            </div>
          )}
        </div>
      )}
    </>
  );
}

function Check({ block, draft, update }: Props) {
  const w = t.mission.tree;
  const rows: [string, string][] = [
    [w.topic, topicName(draft, block)],
    [w.levels[0]!, levelName(draft, block, 1)],
    [w.path, [topicName(draft, block), ...[1, 2, 3].map((n) => cap(levelName(draft, block, n)))].join('\n')],
    [w.yourFocus, focusLine(draft, block)],
    [w.final, draft.texts.question?.trim() ?? ''],
  ];
  return (
    <>
      <dl className="fact-rows max-w-[52rem]">
        {rows.map(([name, value]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd className="whitespace-pre-line wrap-anywhere">{value}</dd>
          </div>
        ))}
      </dl>
      <fieldset className="mt-6">
        <legend className="text-lg font-semibold">{w.checklist}</legend>
        <p className="text-base">{w.checklistText}</p>
        {block.self!.map((line, i) => {
          const on = valueOf(draft, `check:${i}`) === 'yes';
          return (
            <label key={line} className="flex min-h-11 items-center gap-3">
              <input type="checkbox" checked={on} onChange={() => update({ picks: { ...draft.picks, [`check:${i}`]: on ? '' : 'yes' } })} />
              <span>{line}</span>
            </label>
          );
        })}
      </fieldset>
    </>
  );
}
