'use client';

import { useRef, useState, type ClipboardEvent, type KeyboardEvent } from 'react';
import { CopyButton } from '@/components/ui/copy-button';
import { StillAsking } from '@/components/ui/still-asking';
import { Note } from '@/components/worksheet/note';
import { write } from '@/components/worksheet/reading';
import { Part, WriteArea } from '@/components/worksheet/write-area';
import { findings } from '#content/knowledge-brief/lesson';
import { sources } from '#content/source-detective/sources';
import { methods } from '#content/stage-two/guide';
import { sampleData, sampleNames } from '#content/stage-two/sample';
import { t } from '#words';
import { plain, reference, sortRefs } from '@/lib/citation';
import { correlation, pattern, show, summary, toNumber, toPoints, toRows } from '@/lib/data';
import { goToPart } from '@/lib/focus';
import { missions } from '@/lib/missions';
import { focusName, topicName } from '@/lib/missions/tree';
import { reportRemarks } from '@/lib/report-check';
import { columnNames, firstVersion, methodName, projectTitle, rowsOf, sections, setRows, studyFields, type Section } from '@/lib/project';
import { listSaved } from '@/lib/storage';
import type { Fields, Lang, SourceId } from '@/lib/types';
import type { ToolProps } from './path-frame';
import { ProjectChart } from './project-chart';
import { ReportPaper } from './report-paper';
import { Checklist } from './sheets';

const p = t.project;

/** From a topic to a question the student can really answer. */
export function Ask(props: ToolProps) {
  const { draft, update } = props;
  // From the lesson, and from The Question Builder mission.
  const [saved] = useState(() =>
    listSaved().records.flatMap<{ id: string; lang?: Lang } & Record<'topic' | 'problem' | 'population' | 'context' | 'question', string>>((r) => {
      if (r.kind === 'inquiry-profile') return [{ id: r.id, lang: r.lang, topic: r.path[0].name[t.lang], problem: r.issue, population: r.population, context: r.context, question: r.question }];
      if (r.kind !== 'question-mission') return [];
      const tree = missions['question-mission'].stages[0]!.blocks[0]!;
      if (tree.type !== 'tree' || !r.texts.question?.trim()) return [];
      return [{ id: r.id, topic: topicName(r, tree), problem: focusName(r, tree, 'what'), population: focusName(r, tree, 'who'), context: focusName(r, tree, 'when'), question: r.texts.question }];
    }),
  );
  return (
    <>
      {saved.length > 0 && (
        <details className="mb-8">
          <summary className="link">{p.useSaved}</summary>
          <ul className="mt-2 grid gap-3 md:grid-cols-2">
            {saved.map(({ id, lang, ...said }) => (
              <li key={id} className="judge">
                <p lang={lang} className="font-semibold wrap-anywhere">
                  {said.question}
                </p>
                <button
                  type="button"
                  className="link"
                  onClick={() => {
                    update({ texts: { ...draft.texts, ...said } });
                    goToPart('question');
                  }}
                >
                  {p.useThis}
                  <span className="sr-only">: {said.question}</span>
                </button>
              </li>
            ))}
          </ul>
        </details>
      )}
      <div className="grid grid-cols-1 gap-x-8 gap-y-7 lg:grid-cols-2">
        <WriteArea {...props} id="topic" ask={p.topic} rows={2} max={200} />
        <WriteArea {...props} id="problem" ask={p.problem} rows={2} />
        <WriteArea {...props} id="population" ask={p.population} rows={2} max={300} />
        <WriteArea {...props} id="context" ask={p.context} rows={2} max={300} />
      </div>
      <Part id="versions" title={p.versions} text={p.versionsText}>
        <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-3">
          {[1, 2, 3].map((n) => {
            const text = draft.texts[`v${n}`]?.trim();
            return (
              <div key={n}>
                <WriteArea {...props} id={`v${n}`} ask={{ label: p.version(n), tips: p.versionTips }} rows={3} max={400} />
                <fieldset className="mt-2">
                  <legend className="sr-only">{p.version(n)}</legend>
                  {(Object.keys(p.checks) as (keyof typeof p.checks)[]).map((id) => (
                    <label key={id} className="flex min-h-[44px] cursor-pointer items-center gap-3">
                      <input type="checkbox" className="size-5 accent-green" checked={Boolean(draft.picks[`v${n}:${id}`])} onChange={(e) => update({ picks: { ...draft.picks, [`v${n}:${id}`]: e.target.checked ? 'yes' : '' } })} />
                      {p.checks[id]}
                    </label>
                  ))}
                </fieldset>
                {text && (
                  <button
                    type="button"
                    className="link"
                    onClick={() => {
                      write(props, 'question')(text);
                      goToPart('question');
                    }}
                  >
                    {p.useVersion}
                    <span className="sr-only">: {p.version(n)}</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </Part>
      <div className="panel cut tone-yellow mt-12">
        <WriteArea {...props} id="question" ask={p.question} rows={3} max={400} />
      </div>
      <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-7 lg:grid-cols-2 lg:items-end">
        <WriteArea {...props} id="concepts" ask={p.concepts} rows={4} max={1000} />
        <WriteArea {...props} id="worth" ask={p.worth} rows={4} max={1000} />
      </div>
    </>
  );
}

/** One row for each study, the same six things about all of them. */
export function Literature(props: ToolProps) {
  const { draft, update } = props;
  const rows = rowsOf(draft, 'study');
  const set = (next: Fields[]) => update(setRows(draft, 'study', next));
  const made = (['journal', 'report', 'book'] as SourceId[]).map((id) => ({ id, source: plain(reference(findings[id].ref)) }));
  const sample = () =>
    set(made.map(({ id, source }) => ({ source, aim: '', method: findings[id].data, result: findings[id].found, limit: sources[id].limit, link: '' })));
  return (
    <>
      {rows.length === 0 && <p className="mb-4">{p.studiesEmpty}</p>}
      {rows.length > 0 && (
        <div className="matrix">
          <div aria-hidden="true" className="matrix-head">
            {studyFields.map((field) => (
              <p key={field}>
                <span className="block font-semibold">{p.fields[field].label}</span>
                <span className="text-base">{p.fields[field].hint}</span>
              </p>
            ))}
          </div>
          {rows.map((row, i) => (
            <fieldset key={i} className="matrix-row">
              <legend className="font-semibold">{p.study(i + 1)}</legend>
              {studyFields.map((field) => (
                <div key={field}>
                  <label htmlFor={`study-${i}-${field}`} className="matrix-label">
                    {p.fields[field].label}
                    <span className="sr-only">, {p.study(i + 1)}</span>
                  </label>
                  <textarea
                    id={`study-${i}-${field}`}
                    className="field"
                    rows={4}
                    maxLength={1000}
                    value={row[field] ?? ''}
                    onChange={(e) => set(rows.map((r, at) => (at === i ? { ...r, [field]: e.target.value } : r)))}
                  />
                </div>
              ))}
              <button type="button" className="link" onClick={() => set(rows.filter((_, at) => at !== i))}>
                {p.removeStudy}
                <span className="sr-only">: {p.study(i + 1)}</span>
              </button>
            </fieldset>
          ))}
        </div>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-2">
        <button type="button" className="btn max-sm:w-full" onClick={() => set([...rows, {}])}>
          {p.addStudy}
        </button>
        {rows.length === 0 && (
          <button type="button" className="link" onClick={sample}>
            {p.addSample}
          </button>
        )}
      </div>
      {rows.length > 0 && <p role="status" className="mt-4">{p.studiesSoFar(rows.length)}</p>}
      {rows.some((row) => made.some(({ source }) => source === row.source)) && <Note>{p.sampleStudies}</Note>}
      <Part id="columns" title={p.readColumns} text={p.readColumnsText}>
        <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-7 lg:grid-cols-3 lg:items-end">
          {(['same', 'differ', 'gap'] as const).map((key) => (
            <WriteArea key={key} {...props} id={key} ask={p[key]} rows={4} />
          ))}
        </div>
        <WriteArea {...props} id="r:literature" ask={p.review} rows={9} max={12_000} className="mt-12 max-w-[50rem]" />
      </Part>
    </>
  );
}

/** The method, and a plan clear enough for somebody else to repeat. */
export function Method(props: ToolProps) {
  const { draft, update } = props;
  const invitation = p.invite.letter(projectTitle(draft));
  return (
    <>
      <fieldset>
        <legend>
          <h2 className="section-title">{p.method.label}</h2>
        </legend>
        <p className="mt-3 max-w-[66ch]">{p.method.hint}</p>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {methods.map(({ id, name, vi, meaning, fits }) => (
            <label key={id} className="tile">
              <input type="radio" name="method" checked={draft.picks.method === id} onChange={() => update({ picks: { ...draft.picks, method: id } })} />
              <span>
                <span className="voice-3 block font-head text-2xl leading-none">{methodName({ name, vi })}</span>
                <span className="mt-1.5 block">{meaning}</span>
                <span className="mt-1.5 block text-base">{fits}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <Part id="canvas" title={p.canvas} text={p.canvasText}>
        <div className="canvas mt-6">
          {(['who', 'measure', 'tool', 'items', 'steps', 'plan', 'ethics'] as const).map((key) => (
            <WriteArea key={key} {...props} id={key} ask={key === 'steps' ? p.stepsField : p[key]} rows={4} max={2000} />
          ))}
        </div>
        <p className="mt-5 max-w-[66ch]">{p.askTeacher}</p>
        <details className="mt-4 max-w-[66ch]">
          <summary className="link">{p.invite.title}</summary>
          <p className="mt-2">{p.invite.text}</p>
          <p className="page-sheet mt-3 whitespace-pre-line wrap-anywhere">{invitation}</p>
          <div className="mt-3">
            <CopyButton plain text={invitation} label={p.invite.copy} done={t.citation.copied} failed={t.citation.failed} />
          </div>
        </details>
      </Part>
    </>
  );
}

const MOST = 200;
/** A small spreadsheet: type or paste two columns, look at them, then say what they show. */
export function Data(props: ToolProps) {
  const { draft, update } = props;
  const names = columnNames(draft);
  const kept = rowsOf(draft, 'data');
  const rows = kept.length < 5 ? [...kept, ...Array.from({ length: 5 - kept.length }, () => ({}) as Fields)] : kept;
  const [full, setFull] = useState(false);
  const table = useRef<HTMLTableElement>(null);
  const set = (next: Fields[]) => {
    setFull(next.length > MOST);
    return setRows(draft, 'data', next.slice(0, MOST));
  };
  const points = toPoints(kept);
  const ys = kept.flatMap((row) => toNumber(row.y) ?? []);
  const wrong = kept.filter((row) => row.y?.trim() && toNumber(row.y) === null).length;
  const stats = summary(ys);
  const r = correlation(points);
  const view = draft.picks.view || (points.length > 2 || !kept.length ? 'scatter' : 'groups');

  function paste(event: ClipboardEvent, at: number) {
    const text = event.clipboardData.getData('text');
    if (!/[\t\n]/.test(text.trim())) return; // one cell: the browser does it
    event.preventDefault();
    const fresh = toRows(text);
    const title = fresh[0] && toNumber(fresh[0].y) === null && fresh.length > 1 && toNumber(fresh[1]!.y) !== null ? fresh.shift()! : null; // a first line of column names
    update({ ...set([...rows.slice(0, at), ...fresh, ...rows.slice(at + fresh.length)]), ...(title && { texts: { ...draft.texts, xName: title.x, yName: title.y } }) });
  }
  function down(event: KeyboardEvent<HTMLInputElement>, at: number, column: 'x' | 'y') {
    if (event.key !== 'Enter' && event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    table.current?.querySelector<HTMLInputElement>(`#cell-${at + (event.key === 'ArrowUp' ? -1 : 1)}-${column}`)?.focus();
  }

  return (
    <>
      <div className="grid grid-cols-1 items-start gap-x-12 gap-y-10 lg:grid-cols-[25rem_minmax(0,1fr)]">
        <section aria-labelledby="sheet-title">
          <h2 id="sheet-title" className="section-title">
            {p.sheetTitle}
          </h2>
          <p className="mt-3">{p.sheetText}</p>
          {draft.picks.sample && <Note>{p.sampleOn}</Note>}
          <div className="mt-5 grid grid-cols-2 gap-2 pl-12">
            {([['xName', p.columnX, sampleNames.x], ['yName', p.columnY, sampleNames.y]] as const).map(([key, label, example]) => (
              <div key={key} className="flex flex-col">
                <label htmlFor={key} className="mb-1 text-base font-semibold">
                  {label}
                </label>
                <textarea id={key} rows={2} maxLength={80} placeholder={example} className="field mt-auto min-h-[84px]" value={draft.texts[key] ?? ''} onChange={(e) => write(props, key)(e.target.value.replaceAll('\n', ' '))} />
              </div>
            ))}
          </div>
          <div className="cells mt-3" tabIndex={-1}>
            <table ref={table}>
              <colgroup>
                <col className="w-12" />
                <col />
                <col />
              </colgroup>
              <thead className="sr-only">
                <tr>
                  <td />
                  <th scope="col">{names.x}</th>
                  <th scope="col">{names.y}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, i) => (
                  <tr key={i}>
                    <th scope="row" aria-label={p.row(i + 1)}>
                      {i + 1}
                    </th>
                    {(['x', 'y'] as const).map((column) => (
                      <td key={column}>
                        <input
                          id={`cell-${i}-${column}`}
                          aria-label={`${names[column]}, ${p.row(i + 1)}`}
                          autoComplete="off"
                          maxLength={60}
                          value={row[column] ?? ''}
                          onPaste={(e) => paste(e, i)}
                          onKeyDown={(e) => down(e, i, column)}
                          onChange={(e) => update(set(rows.map((r, at) => (at === i ? { ...r, [column]: e.target.value } : r))))}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-2 flex flex-wrap gap-x-7">
            <button type="button" className="link" onClick={() => update(set([...rows, ...Array.from({ length: 5 }, () => ({}))]))}>
              {p.addRows}
            </button>
            {kept.some((row) => row.x || row.y) ? (
              <button type="button" className="link" onClick={() => window.confirm(p.clearSure) && update({ ...set([]), ...(draft.picks.sample && { texts: { ...draft.texts, xName: '', yName: '' } }), picks: { ...draft.picks, sample: '' } })}>
                {p.clearRows}
              </button>
            ) : (
              <button
                type="button"
                className="link"
                onClick={() =>
                  update({
                    ...set(sampleData.map(([x, y]) => ({ x: String(x), y: String(y) }))),
                    texts: { ...draft.texts, xName: sampleNames.x, yName: sampleNames.y },
                    picks: { ...draft.picks, sample: 'yes' },
                  })
                }
              >
                {p.sampleRows}
              </button>
            )}
          </div>
          <div role="status">
            {full && <Note>{p.max}</Note>}
            {wrong > 0 && <Note>{p.notNumbers(wrong)}</Note>}
          </div>
        </section>

        <section aria-labelledby="see-title" className="beside">
          <h2 id="see-title" className="section-title">
            {p.seeTitle}
          </h2>
          <fieldset className="mt-4">
            <legend className="sr-only">{p.view}</legend>
            <div className="flex flex-wrap gap-2">
              {(['scatter', 'groups'] as const).map((id) => (
                <label key={id} className="choice min-h-[48px] px-4">
                  <input type="radio" name="view" className="sr-only" checked={view === id} onChange={() => update({ picks: { ...draft.picks, view: id } })} />
                  <span className="font-semibold leading-tight">{p.views[id]}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="judge mt-4">{view === 'scatter' && ys.length > 0 && points.length === 0 ? <p>{p.needNumbers}</p> : <ProjectChart draft={draft} kind={view} />}</div>
          {stats && (
            <>
              <h3 className="mt-7 text-xl">{p.statsOf(names.y)}</h3>
              <dl className="mt-2 grid grid-cols-[repeat(auto-fit,minmax(96px,1fr))] gap-x-4 gap-y-3">
                {(Object.keys(p.stats) as (keyof typeof p.stats)[]).map((key) => (
                  <div key={key}>
                    <dt className="text-base">{p.stats[key]}</dt>
                    <dd className="voice-3 font-head text-4xl leading-none">{show(stats[key])}</dd>
                  </div>
                ))}
              </dl>
              {r !== null && (
                <>
                  <p className="mt-6 text-lg font-semibold">{p.patterns[pattern(r)]}</p>
                  <p className="mt-1 text-base">{p.r(show(r, 2))}</p>
                </>
              )}
            </>
          )}
        </section>
      </div>
      <div className="mt-12 grid max-w-[50rem] gap-9">
        <WriteArea {...props} id="reading" ask={p.reading} rows={4} max={2000} />
        <WriteArea {...props} id="mainResults" ask={p.mainResults} rows={6} max={5000} />
        <WriteArea {...props} id="dataLimits" ask={p.dataLimits} rows={3} max={2000} />
      </div>
    </>
  );
}

const count = (text = '') => text.trim().split(/\s+/).filter(Boolean).length;
/** The report, one section after another, starting from what the earlier steps already hold. */
export function Write(props: ToolProps) {
  const { draft, update } = props;
  const [said, setSaid] = useState('');
  const [refs] = useState(() => {
    const saved = listSaved().records.flatMap((r) => (r.kind === 'citation-record' ? r.list : []));
    return [...new Set(sortRefs(saved).map((ref) => plain(reference(ref))))];
  });
  const text = (id: Section) => draft.texts[`r:${id}`]?.trim() ?? '';
  const ready = Object.fromEntries(sections.flatMap((id) => (text(id) ? [] : [[`r:${id}`, firstVersion(draft, id)]])).filter(([, x]) => x));
  const remarks = reportRemarks(draft);
  const toRead = remarks.filter((r) => r.kind !== 'empty');
  const unused = refs.filter((ref) => !text('references').includes(ref));
  return (
    <div className="report-editor grid grid-cols-1 items-start gap-x-14 gap-y-10 lg:grid-cols-[17rem_minmax(0,1fr)]">
      <nav aria-label={p.preview} className="beside">
        <ul className="grid max-lg:grid-cols-2">
          {sections.map((id) => (
            <li key={id} className="flex min-h-[44px] items-center gap-3">
              <StillAsking done={Boolean(text(id))} />
              <button type="button" lang="en" className="link text-start" onClick={() => goToPart(`r:${id}`)}>
                {p.sections[id].name}
              </button>
            </li>
          ))}
        </ul>
        {Object.keys(ready).length > 0 && (
          <button
            type="button"
            className="btn mt-5 w-full"
            onClick={() => {
              update({ texts: { ...draft.texts, ...ready } });
              setSaid(p.brought);
            }}
          >
            {p.bringAll}
          </button>
        )}
        <p role="status" className="mt-3">
          {said}
        </p>
      </nav>
      <div>
        <div className="grid grid-cols-1 gap-10">
          {sections.map((id) => {
            const { name, vi, hint, tips } = p.sections[id];
            const first = ready[`r:${id}`];
            return (
              <WriteArea key={id} {...props} id={`r:${id}`} ask={{ label: `${name} (${vi})`, hint, tips }} rows={id === 'title' ? 2 : 6} max={id === 'title' ? 300 : 12_000}>
                <div className="flex flex-wrap items-center justify-between gap-x-6">
                  {first ? (
                    <button type="button" className="link" onClick={() => write(props, `r:${id}`)(first)}>
                      {p.bring}
                      <span className="sr-only">: {name}</span>
                    </button>
                  ) : (
                    <span />
                  )}
                  <span className="text-base text-soft">{p.words(count(draft.texts[`r:${id}`]))}</span>
                </div>
                {toRead.filter((r) => r.section === id).map((r) => (
                  <Note key={r.kind}>{p.remarks[r.kind](r.word)}</Note>
                ))}
                {id === 'references' && unused.length > 0 && (
                  <button type="button" className="link" onClick={() => write(props, 'r:references')([text('references'), ...unused].filter(Boolean).join('\n'))}>
                    {p.useRefs}
                  </button>
                )}
              </WriteArea>
            );
          })}
        </div>
        <h2 className="section-title mt-16">{p.preview}</h2>
        <ReportPaper draft={draft} className="report-print mt-6" />
        <section aria-labelledby="last-look" className="mt-16">
          <h2 id="last-look" className="section-title">
            {p.lookTitle}
          </h2>
          <p className="mt-3 max-w-[66ch]">{p.lookText}</p>
          <Checklist {...props} prefix="final" items={p.looks} />
          <h3 className="voice-3 mt-10 text-2xl">{p.remarkTitle}</h3>
          {remarks.length === 0 ? (
            <p className="mt-2">{p.remarkNone}</p>
          ) : (
            <ul className="mt-2 grid gap-2">
              {remarks.map((r) => (
                <li key={r.section + r.kind}>
                  <button type="button" lang="en" className="link" onClick={() => goToPart(`r:${r.section}`)}>
                    {p.sections[r.section].name}
                  </button>
                  <p className="text-base">{p.remarks[r.kind](r.word)}</p>
                </li>
              ))}
            </ul>
          )}
          <p className="mt-4 text-base text-soft">{p.remarkNote}</p>
          {sections.some((id) => text(id)) && (
            <button type="button" className="btn btn-quiet mt-6 max-sm:w-full" onClick={() => window.print()}>
              {p.printReport}
            </button>
          )}
        </section>
      </div>
    </div>
  );
}
