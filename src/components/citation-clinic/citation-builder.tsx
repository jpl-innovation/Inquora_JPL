'use client';

import { useState, type ReactNode } from 'react';
import type { DraftOf } from '@/components/lesson/use-draft';
import { CopyButton } from '@/components/ui/copy-button';
import { Judge } from '@/components/worksheet/judge';
import { Note } from '@/components/worksheet/note';
import { choose } from '@/components/worksheet/reading';
import { RefLine } from '@/components/worksheet/ref-line';
import { Part, WriteArea } from '@/components/worksheet/write-area';
import { findOriginal, mistakes, original, samples, sourcesVi } from '#content/citation-clinic/lesson';
import { t } from '#words';
import { named } from '@/lib/named';
import { authorsOf, cites, fieldsOf, inText, plain, refGaps, reference, refTypes, sortRefs, typeOf, type Ref } from '@/lib/citation';
import { goToPart } from '@/lib/focus';
import { copiedRuns } from '@/lib/hints';
import type { Fields, WorkDraft } from '@/lib/types';

const FORM = 'ref:'; // what is being typed: part of the draft, but not of the saved record until it is in the list
const formOf = ({ texts, picks }: WorkDraft): Ref => ({
  type: picks[`${FORM}type`] ?? 'article',
  ...Object.fromEntries(Object.entries(texts).flatMap(([key, text]) => (key.startsWith(FORM) && text ? [[key.slice(FORM.length), text]] : []))),
});
const without = (fields: Fields) => Object.fromEntries(Object.entries(fields).filter(([key]) => !key.startsWith(FORM)));
const withForm = ({ texts, picks }: WorkDraft, { type, ...ref }: Ref) => ({
  texts: { ...without(texts), ...Object.fromEntries(Object.entries(ref).map(([key, text]) => [FORM + key, text])) },
  picks: { ...without(picks), [`${FORM}type`]: type ?? 'article' },
});

/** Put a sentence of a real paper in other words, find what is wrong in five samples, then build references in APA 7 and keep a list. */
export function CitationBuilder(props: DraftOf<WorkDraft>) {
  const { draft, update } = props;
  const c = t.citation;
  const { at, ...form } = formOf(draft); // `at`: the place in the list of the source being changed
  const type = typeOf(form);
  const shown = Object.fromEntries(Object.entries(form).filter(([key]) => key === 'type' || fieldsOf[type].includes(key as never)));
  const started = fieldsOf[type].some((field) => form[field]?.trim());
  const preview = { ...shown, title: shown.title?.trim() ? shown.title : c.noTitle };
  const cite = inText(preview);
  const gaps = started ? refGaps(shown) : [];
  const alone = authorsOf(shown).find(({ family, given }) => !given && family.split(' ').length > 1 && family.split(' ').length < 5);
  const list = sortRefs(draft.list);
  const [said, setSaid] = useState('');
  const set = (field: string, text: string) => update({ texts: { ...draft.texts, [FORM + field]: text } });
  const rewritten = draft.texts.paraphrase?.trim() ?? '';
  const copied = copiedRuns(original, rewritten.replace(/[“"][^”"]*[”"]/g, ' | '));

  function keep() {
    if (!shown.title?.trim()) {
      setSaid(c.addGap);
      return goToPart(`${FORM}title`);
    }
    const next = at === undefined ? [...draft.list, shown] : draft.list.map((ref, i) => (String(i) === at ? shown : ref));
    update({ list: next, ...withForm(draft, { type }) });
    setSaid(c.added);
  }
  function change(ref: Ref) {
    update(withForm(draft, { ...ref, at: String(draft.list.indexOf(ref)) }));
    setSaid('');
    goToPart('source-form');
  }
  function drop(ref: Ref) {
    const { type, ...rest } = form;
    update({ list: draft.list.filter((x) => x !== ref), ...withForm(draft, { type: type!, ...rest }) }); // a source being changed becomes a new one
    setSaid(c.removed);
    goToPart('list');
  }

  return (
    <>
      <Part id="rewrite" title={c.paraphraseTitle} text={c.paraphraseText} first>
        <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
          <figure className="panel cut tone-mint">
            <p>{c.originalNote}</p>
            <blockquote className="mt-2 text-xl leading-normal">“{original}”</blockquote>
            <figcaption lang="vi" className="mt-4 text-base wrap-anywhere">
              <RefLine item={sourcesVi.rewrite} />
            </figcaption>
          </figure>
          <WriteArea {...props} id="paraphrase" ask={c.paraphrase} rows={5}>
            <div role="status">
              {rewritten && (
                <>
                  {copied.length ? copied.map((run) => <Note key={run}>{c.copiedRuns(run)}</Note>) : <Note done>{c.noCopy}</Note>}
                  {cites(rewritten, sourcesVi.rewrite) ? <Note done>{c.cites}</Note> : <Note>{c.noCites}</Note>}
                </>
              )}
            </div>
            {rewritten && <p className="mt-3 text-base">{c.meaning}</p>}
          </WriteArea>
        </div>
      </Part>

      <Part id="find" title={c.mistakesTitle} text={c.mistakesText}>
        <figure className="panel cut tone-mint mt-6">
          <p>{c.findNote}</p>
          <blockquote className="mt-2 text-xl leading-normal">“{findOriginal}”</blockquote>
          <figcaption lang="vi" className="mt-4 text-base wrap-anywhere">
            <RefLine item={sourcesVi.find} />
          </figcaption>
        </figure>
        <Judge id="mistakes" label={c.mistakesTitle} items={samples} kinds={mistakes} picked={(id) => draft.picks[`m:${id}`]} onPick={choose(props, 'm')} one />
      </Part>

      <Part id="info" title={c.infoTitle} text={c.infoText}>
        <div className="mt-6 grid grid-cols-1 items-start gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,1fr)_26rem]">
          <div id="source-form" tabIndex={-1} role="group" aria-labelledby="info-title">
            <fieldset>
              <legend className="font-semibold">{c.type}</legend>
              <div className="mt-2 grid grid-cols-[repeat(auto-fit,minmax(9.5rem,1fr))] gap-3">
                {refTypes.map((id) => (
                  <label key={id} className="tile">
                    <input type="radio" name="ref-type" checked={type === id} onChange={() => update({ picks: { ...draft.picks, [`${FORM}type`]: id } })} />
                    <span>
                      <span className="block font-semibold">{named(c.types[id].name, c.types[id].vi)[0]}</span>
                      <span className="text-base">{named(c.types[id].name, c.types[id].vi)[1]}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            {!started && (
              <button type="button" className="link mt-2" onClick={() => update(withForm(draft, sourcesVi.rewrite))}>
                {c.try}
              </button>
            )}
            <div className="mt-5 grid grid-cols-6 gap-x-4 gap-y-5">
              {fieldsOf[type].map((field) => {
                const { label, hint } = c.fields[field];
                const id = FORM + field;
                const common = { id, 'aria-describedby': hint ? `${id}-hint` : undefined, className: 'field mt-2', value: form[field] ?? '' };
                return (
                  <div key={field} className={field === 'year' ? 'col-span-6 sm:col-span-2' : field === 'title' ? 'col-span-6 sm:col-span-4' : ['volume', 'issue', 'pages'].includes(field) ? 'col-span-6 min-[480px]:col-span-2' : 'col-span-6'}>
                    <label htmlFor={id} className="block font-semibold">
                      {label}
                    </label>
                    {hint && (
                      <p id={`${id}-hint`} className="text-base text-soft">
                        {hint}
                      </p>
                    )}
                    {field === 'authors' ? (
                      <textarea {...common} rows={3} maxLength={2000} onChange={(e) => set(field, e.target.value)} />
                    ) : (
                      <input {...common} maxLength={500} inputMode={field === 'year' ? 'numeric' : field === 'link' ? 'url' : undefined} onChange={(e) => set(field, e.target.value)} />
                    )}
                    {field === 'authors' && alone && <Note>{c.commaNote(alone.family)}</Note>}
                    {field === 'year' && form.year?.trim() && !/^\d{4}$/.test(form.year.trim()) && <Note>{c.yearNote}</Note>}
                  </div>
                );
              })}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <button type="button" className="btn max-sm:w-full" onClick={keep}>
                {at === undefined ? c.add : c.update}
              </button>
              <p role="status">{said && <span key={said + draft.list.length} className="swap block">{said}</span>}</p>
            </div>
          </div>
          <div className="panel cut tone-sky beside">
            <h3 className="voice-3 text-3xl leading-none">{c.previewTitle}</h3>
            {([
              [c.inText, [[c.parenthetical, cite.parenthetical, cite.parenthetical], [c.narrative, cite.narrative, cite.narrative]]],
              [c.reference, [['', <RefLine key="ref" item={preview} />, plain(reference(preview))]]],
            ] as [string, [string, ReactNode, string][]][]).map(([place, lines]) => (
              <section key={place} aria-label={place} className="mt-5">
                <h4 className="font-body text-xl font-bold">{place}</h4>
                {lines.map(([label, line, text]) => (
                  <div key={label} className="mt-3">
                    {label && <p className="text-base">{label}</p>}
                    <div className="mt-1 text-lg wrap-anywhere">
                      {line}
                      {started && <CopyButton key={text} text={text} label={c.copy} done={c.copied} failed={c.failed} plain />}
                    </div>
                  </div>
                ))}
              </section>
            ))}
            {gaps.length > 0 && <Note>{c.gaps(gaps.map((field) => c.fields[field].label.replace(/^\p{Lu}(?=\p{Ll})/u, (first) => first.toLocaleLowerCase('vi'))).join(', '))}</Note>}
            <p className="mt-4 text-base">{c.inVietnamese}</p>
          </div>
        </div>

        <div id="list" tabIndex={-1} role="group" aria-labelledby="list-title" className="mt-14">
          <h3 id="list-title" className="voice-3 text-4xl leading-tight">
            {c.listTitle}
          </h3>
          <p className="mt-1 max-w-[66ch]">{list.length ? c.listText : c.listEmpty}</p>
          {list.length > 0 && (
            <>
              <ul className="page-sheet mt-5 grid gap-4">
                {list.map((ref) => {
                  const line = plain(reference(ref));
                  return (
                    <li key={line + draft.list.indexOf(ref)} className="grid gap-x-8 sm:grid-cols-[minmax(0,1fr)_auto]">
                      <RefLine item={ref} />
                      <div className="flex gap-6">
                        {([[c.edit, change], [c.remove, drop]] as const).map(([label, act]) => (
                          <button key={label} type="button" className="link" onClick={() => act(ref)}>
                            {label}
                            <span className="sr-only">: {ref.title}</span>
                          </button>
                        ))}
                      </div>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-4">
                <CopyButton key={list.length} text={list.map((ref) => plain(reference(ref))).join('\n')} label={c.copyAll} done={c.copied} failed={c.failed} />
              </div>
            </>
          )}
        </div>
      </Part>
    </>
  );
}
