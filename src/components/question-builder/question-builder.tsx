'use client';

import { useEffect, useId, useState } from 'react';
import { topics } from '#content/question-builder/topics';
import { t } from '#words';
import { classAsks, nextHint } from '@/lib/class';
import { choose, issueFrom, LEVELS } from '@/lib/path';
import { ask, hints, plain } from '@/lib/question';
import type { Lang, QuestionDraft } from '@/lib/types';
import { StillAsking } from '@/components/ui/still-asking';
import { useTips } from '@/components/ui/tips';
import { AskTheClass } from './ask-the-class';
import { TopicTree } from './topic-tree';

export type DraftProps = { draft: QuestionDraft; update: (change: Partial<QuestionDraft>) => void };

/** The value once typing has paused, so the class does not react to half a word. */
function useSettled(value: string): string {
  const [settled, setSettled] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), 450);
    return () => clearTimeout(timer);
  }, [value]);
  return settled;
}

export function QuestionBuilder({ draft, update }: DraftProps) {
  const b = t.builder;
  const uid = useId();
  const focus = { path: draft.path, population: useSettled(draft.population), context: useSettled(draft.context) };
  const pieces = ask(focus, draft.lang, topics);
  const asks = classAsks(focus, topics);
  const written = draft.question.trim() !== '';
  const notes = hints(useSettled(draft.question));
  const issue = issueFrom(draft.path);
  const help = useTips('question', b.questionTips);
  const missing = [
    ...b.levels.slice(draft.path.length),
    ...(['population', 'context'] as const).filter((key) => !draft[key].trim()).map((key) => b[key].label),
  ];

  return (
    <div className="frame">
      <fieldset className="flex flex-wrap items-center gap-x-5">
        <legend className="leading-[44px] sm:float-left sm:mr-5">{b.langLabel}</legend>
        {(['vi', 'en'] as Lang[]).map((lang) => (
          <label key={lang} className="flex min-h-11 items-center gap-2.5 font-semibold">
            <input type="radio" name={`${uid}-lang`} checked={draft.lang === lang} onChange={() => update({ lang })} />
            {b.langs[lang]}
          </label>
        ))}
      </fieldset>

      <div className="stage">
        <AskTheClass
          pieces={pieces}
          lang={draft.lang}
          asks={asks}
          axes={[draft.path[2]?.name[t.lang] ?? '', draft.path[3]?.name[t.lang] ?? '']}
          hint={nextHint(focus, asks)}
        />
        <section aria-labelledby={`${uid}-meanings`} className="mt-10 mb-8">
          <h2 id={`${uid}-meanings`} className="text-2xl">
            {b.meanings.title}
          </h2>
          <dl className="mt-3 grid gap-x-8 gap-y-4 md:grid-cols-3">
            {b.meanings.rows.map(([name, meaning]) => (
              <div key={name}>
                <dt className="font-semibold">{name}</dt>
                <dd>{meaning}</dd>
              </div>
            ))}
          </dl>
        </section>
        <TopicTree
          path={draft.path}
          levels={LEVELS}
          names={b.levels}
          own
          onPick={(level, choice) => update({ path: choose(topics, draft.path, level, choice), reviewAgain: written })}
        />
      </div>

      <section className="panel cut tone-mint mt-12" aria-labelledby={`${uid}-focus`}>
        <h2 id={`${uid}-focus`} className="voice-3 text-3xl">
          {b.focusTitle}
        </h2>
        <p className="mt-1">{b.focusText}</p>
        <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-3">
          {(['population', 'context', 'issue'] as const).map((key) => (
            <Focus key={key} {...{ draft, update, issue }} id={key} />
          ))}
        </div>
      </section>

      <section className="panel cut tone-yellow mt-4" aria-labelledby={`${uid}-write`}>
        <h2 id={`${uid}-write`} className="voice-3 text-3xl">
          {b.writeTitle}
        </h2>
        <p className="mt-1 max-w-[62ch]">
          {b.writeText} {b.causeNote}
        </p>
        <div className="mt-5 grid grid-cols-1 gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div>
            {draft.reviewAgain && written && (
              <div role="status" className="mb-4 flex gap-3">
                <StillAsking />
                <div>
                  <p>{b.review}</p>
                  <button type="button" className="link" onClick={() => { update({ reviewAgain: false }); document.getElementById('question')?.focus(); }}>
                    {b.reviewed}
                  </button>
                </div>
              </div>
            )}
            <label htmlFor="question" className="block font-semibold">
              {b.questionLabel}
            </label>
            <textarea
              id="question"
              {...help.box}
              lang={draft.lang}
              className="field voice-2 mt-2 font-head text-2xl leading-snug"
              value={draft.question}
              onChange={(e) => update({ question: e.target.value, reviewAgain: false })}
              maxLength={300}
              rows={3}
            />
            {help.tips}
            {!written &&
              (missing.length === 0 ? (
                <button type="button" className="link" onClick={() => { update({ question: plain(pieces) }); document.getElementById('question')?.focus(); }}>
                  {b.useSuggestion}
                </button>
              ) : (
                <p className="mt-2 text-base text-soft">{b.needs(missing.map((name) => name.toLowerCase()).join(', '))}</p>
              ))}
          </div>
          <div role="status" className="text-base">
            {written && (
              <>
                <h3 className="text-lg">{b.hintsTitle}</h3>
                {notes.length ? (
                  <ul className="mt-1 grid gap-2">
                    {notes.map((note) => (
                      <li key={note.id}>{note.id === 'vague' || note.id === 'cause' ? b.hints[note.id](note.word) : b.hints[note.id]}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1">{b.noHints}</p>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      <fieldset className="mt-12">
        <legend className="voice-3 font-head text-3xl">{b.checksTitle}</legend>
        <p className="mt-1">{b.checksText}</p>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {b.checks.map(({ id, name, text }) => {
            const key = id as keyof QuestionDraft['checks'];
            return (
              <label key={id} className="tile">
                <input type="checkbox" checked={draft.checks[key]} onChange={(e) => update({ checks: { ...draft.checks, [key]: e.target.checked } })} />
                <span>
                  <span className="block font-semibold">{name}</span>
                  <span className="text-base">{text}</span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}

type FocusProps = DraftProps & { id: 'population' | 'context' | 'issue'; issue: string };

/** One of the three ways to narrow a topic. */
function Focus({ draft, update, id, issue }: FocusProps) {
  const b = t.builder;
  const { label, hint, tips } = b[id];
  const help = useTips(id, tips, true);
  return (
    <div>
      <label htmlFor={id} className="block font-semibold">
        {label}
      </label>
      <p id={`${id}-hint`} className="text-base text-soft">
        {hint}{' '}
        <span lang={id === 'issue' ? undefined : draft.lang} className="block">
          {t.concepts.example(id === 'issue' ? b.issue.example : b[id].example[draft.lang])}
        </span>
      </p>
      <textarea
        id={id}
        {...help.box}
        rows={1}
        className="field mt-2 min-h-0 resize-none"
        value={draft[id]}
        onChange={(e) => update({ [id]: e.target.value.replace(/\n+/g, ' ') })}
        maxLength={120}
        autoComplete="off"
      />
      {help.tips}
      {id === 'issue' && issue && !draft.issue && (
        <button type="button" className="link text-base wrap-anywhere" onClick={() => { update({ issue }); document.getElementById('issue')?.focus(); }}>
          {b.issue.use(issue)}
        </button>
      )}
    </div>
  );
}
