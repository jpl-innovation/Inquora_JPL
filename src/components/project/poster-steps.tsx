'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { StillAsking } from '@/components/ui/still-asking';
import { TextArea } from '@/components/ui/text-area';
import { Note } from '@/components/worksheet/note';
import { Part, WriteArea } from '@/components/worksheet/write-area';
import { useDrag } from '@/components/worksheet/zones';
import { judgeQuestions, methods } from '#content/stage-two/guide';
import { t } from '#words';
import { toPoints } from '@/lib/data';
import { goToPart } from '@/lib/focus';
import { candidates, layoutOf, methodName, move, rowsOf, setRows, type Block } from '@/lib/project';
import type { Fields } from '@/lib/types';
import type { ToolProps } from './path-frame';
import { PosterSheet } from './poster-sheet';
import { chartOf, ProjectChart } from './project-chart';
import { Checklist } from './sheets';

const p = t.project;
const count = (text = '') => text.trim().split(/\s+/).filter(Boolean).length;

const MOST = 5;
/** The one thing to remember, then up to five findings with their evidence, in order of weight. */
export function Findings(props: ToolProps) {
  const { draft, update } = props;
  const rows = rowsOf(draft, 'finding');
  const from = candidates(draft);
  const set = (next: Fields[]) => update(setRows(draft, 'finding', next));
  const swap = (i: number, j: number) => {
    const next = [...rows];
    [next[i], next[j]] = [next[j]!, next[i]!];
    set(next);
  };
  return (
    <>
      <div className="panel cut tone-yellow mb-12">
        <WriteArea {...props} id="message" ask={p.message} rows={2} max={300} />
      </div>
      <div className="grid grid-cols-1 items-start gap-x-12 gap-y-12 lg:grid-cols-2">
        <section aria-labelledby="from-report">
          <h2 id="from-report" className="voice-3 text-4xl leading-tight">
            {p.fromReport}
          </h2>
          {from.length === 0 && <p className="mt-3">{p.fromReportNone}</p>}
          <ul className="mt-5 grid gap-3 empty:hidden">
            {from.map((text) => {
              const used = rows.some((row) => row.from === text);
              return (
                <li key={text}>
                  <label className="tile">
                    <input type="checkbox" checked={used} disabled={!used && rows.length === MOST} onChange={() => set(used ? rows.filter((row) => row.from !== text) : [...rows, { text, from: text }])} />
                    <span className="wrap-anywhere">{text}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>
        <section aria-labelledby="chosen-title" className="beside">
          <h2 id="chosen-title" className="voice-3 text-4xl leading-tight">
            <span role="status">{p.chosen(rows.length)}</span>
          </h2>
          {rows.length === 0 && <p className="mt-3">{p.findingNone}</p>}
          <ol className="mt-5 grid gap-4 empty:hidden">
            {rows.map((row, i) => (
              <li key={i} className="judge">
                <TextArea id={`finding-${i}`} label={p.finding(i + 1)} tips={p.findingTips} max={400} value={row.text ?? ''} onChange={(text) => set(rows.map((r, at) => (at === i ? { ...r, text } : r)))} />
                {count(row.text) > 25 && <Note>{p.long(count(row.text))}</Note>}
                <TextArea id={`proof-${i}`} label={`${p.evidence}, ${p.finding(i + 1).toLowerCase()}`} tips={p.evidenceTips} max={400} rows={2} value={row.proof ?? ''} onChange={(proof) => set(rows.map((r, at) => (at === i ? { ...r, proof } : r)))} />
                <div className="flex flex-wrap gap-x-7">
                  {i > 0 && (
                    <button type="button" className="link" onClick={() => swap(i, i - 1)}>
                      {p.up}
                      <span className="sr-only">: {p.finding(i + 1)}</span>
                    </button>
                  )}
                  {i < rows.length - 1 && (
                    <button type="button" className="link" onClick={() => swap(i, i + 1)}>
                      {p.down}
                      <span className="sr-only">: {p.finding(i + 1)}</span>
                    </button>
                  )}
                  <button type="button" className="link" onClick={() => set(rows.filter((_, at) => at !== i))}>
                    {p.drop}
                    <span className="sr-only">: {p.finding(i + 1)}</span>
                  </button>
                </div>
              </li>
            ))}
          </ol>
          {rows.length < MOST && (
            <button type="button" className="btn btn-quiet mt-5 max-sm:w-full" onClick={() => set([...rows, { text: '' }])}>
              {p.addFinding}
            </button>
          )}
        </section>
      </div>
      <Part id="sorting" title={p.sorting} text={p.sortingText}>
        <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-7 lg:grid-cols-3 lg:items-end">
          {(['keepIt', 'shorten', 'leaveOut'] as const).map((id) => (
            <WriteArea key={id} {...props} id={id} ask={p[id]} rows={5} max={1500} />
          ))}
        </div>
        <WriteArea {...props} id="short" ask={p.short} rows={7} max={6000} className="mt-10 max-w-[50rem]" />
      </Part>
    </>
  );
}

/** One chart, one idea: the right kind for the data and a title that says what to see. */
export function ChartBuilder(props: ToolProps) {
  const { draft, update } = props;
  const data = rowsOf(draft, 'data');
  const kind = chartOf(draft) ?? (toPoints(data).length > 2 ? 'scatter' : 'groups');
  const empty = (
      <p className="flex flex-wrap items-center gap-x-3">
        <StillAsking />
        {p.noData}
        <Link href="/milestones/research-report/?step=data" className="link">
          {p.goData}
        </Link>
      </p>
  );
  return (
    <>
      {!data.some((row) => row.y?.trim()) ? empty : (
      <div className="grid grid-cols-1 items-start gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]">
        <div className="grid grid-cols-1 gap-8">
          <fieldset>
            <legend className="font-semibold">{p.chartType}</legend>
            <div className="mt-2 grid gap-3">
              {(['scatter', 'groups'] as const).map((id) => (
                <label key={id} className="tile">
                  <input type="radio" name="chart" checked={kind === id} onChange={() => update({ picks: { ...draft.picks, chart: id } })} />
                  <span>
                    <span className="block font-semibold">{p.chartTypes[id].name}</span>
                    <span className="text-base">{p.chartTypes[id].text}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <WriteArea {...props} id="chart:title" ask={p.chartTitle} rows={2} max={160} />
          <WriteArea {...props} id="chart:note" ask={p.chartNote} rows={2} max={200} />
        </div>
        <div className="page-sheet beside">
          <p className="voice-3 mb-5 font-head text-[clamp(1.5rem,1.2rem+1.2vw,2.2rem)] leading-[1.16] wrap-anywhere">{draft.texts['chart:title']?.trim() || '…'}</p>
          <ProjectChart draft={draft} kind={kind} />
          {draft.texts['chart:note']?.trim() && <p className="mt-3 text-base text-soft">{draft.texts['chart:note']}</p>}
          {draft.picks.sample && <Note>{p.sampleOn}</Note>}
        </div>
      </div>
      )}
      <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-7 lg:grid-cols-2 lg:items-end">
        <WriteArea {...props} id="visuals" ask={p.visuals} rows={5} max={2000} />
        <WriteArea {...props} id="viewers" ask={p.viewers} rows={5} max={1500} />
      </div>
    </>
  );
}

const arrows = { up: 0, right: 90, down: 180, left: 270 } as const;
type Way = keyof typeof arrows;

/** Blocks are dragged with a mouse, or moved one place at a time with the buttons on them. */
export function Design(props: ToolProps) {
  const { draft, update } = props;
  const layout = layoutOf(draft);
  const pressed = useRef<string | null>(null);
  const pick = (key: string, value: string) => update({ picks: { ...draft.picks, [key]: value } });
  const place = (id: Block, column: number, at: number) => pick('layout', move(layout, id, column, at));
  const { over, grab } = useDrag((id, zone, before) => {
    const column = Number(zone);
    const rest = layout[column]!.filter((x) => x !== id);
    const at = before ? rest.indexOf(before as Block) : -1;
    place(id as Block, column, at < 0 ? rest.length : at);
  });
  // A block that goes to another column is drawn anew, so the button that sent it there is given the focus again.
  useEffect(() => {
    if (pressed.current) document.getElementById(pressed.current)?.focus();
    pressed.current = null;
  }, [draft.picks.layout]);

  function tools(id: Block, column: number, at: number) {
    const can: Record<Way, false | (() => void)> = {
      up: at > 0 && (() => place(id, column, at - 1)),
      down: at < layout[column]!.length - 1 && (() => place(id, column, at + 1)),
      left: column > 0 && (() => place(id, column - 1, Math.min(at, layout[column - 1]!.length))),
      right: column < layout.length - 1 && (() => place(id, column + 1, Math.min(at, layout[column + 1]!.length))),
    };
    return (
      <div role="group" aria-label={p.place(p.blocks[id], column + 1)} className="poster-tools no-print">
        {(Object.keys(arrows) as Way[]).map((way) => (
          <button
            key={way}
            id={`move-${id}-${way}`}
            type="button"
            aria-label={`${p[way]}: ${p.blocks[id]}`}
            aria-disabled={!can[way]}
            onClick={() => {
              const go = can[way];
              if (!go) return;
              pressed.current = `move-${id}-${way}`;
              go();
            }}
          >
            <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" style={{ rotate: `${arrows[way]}deg` }}>
              <path d="M10 17V4M4 10l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.6" />
            </svg>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="poster-editor">
      <p className="no-print panel cut tone-yellow mb-6 text-lg font-semibold">{p.onlyPractice}</p>
      <p className="no-print mb-10 max-w-[66ch]">{p.fromProject}</p>
      <div className="no-print grid grid-cols-1 gap-x-12 gap-y-7 md:grid-cols-2">
        <WriteArea {...props} id="p:title" ask={p.posterTitle} rows={2} max={160} />
        <WriteArea {...props} id="p:by" ask={p.posterBy} rows={2} max={160} />
        <WriteArea {...props} id="p:method" ask={p.posterMethod} rows={3} max={500} />
        <WriteArea {...props} id="p:conclusion" ask={p.posterConclusion} rows={3} max={500} />
        <WriteArea {...props} id="p:references" ask={p.posterReferences} rows={3} max={800} />
        <div className="grid content-start gap-6">
          <fieldset>
            <legend className="font-semibold">{p.layout}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {(['3', '2'] as const).map((n) => (
                <label key={n} className="choice min-h-[48px] px-4">
                  <input type="radio" name="columns" className="sr-only" checked={(draft.picks.columns || '3') === n} onChange={() => pick('columns', n)} />
                  <span className="font-semibold leading-tight">{p.columns[n]}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="font-semibold">{p.colour}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {(['green', 'sky', 'yellow', 'coral', 'ink'] as const).map((id) => (
                <label key={id} className="choice min-h-[48px] grid-flow-col px-3">
                  <input type="radio" name="colour" className="sr-only" checked={(draft.picks.colour || 'green') === id} onChange={() => pick('colour', id)} />
                  <span aria-hidden="true" className={`daylight tone-${id} size-6 rounded-sm bg-(--tone) ring-2 ring-white`} />
                  <span className="font-semibold leading-tight">{p.colours[id]}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </div>
      <PosterSheet draft={draft} className="mt-12" grab={grab} over={over} tools={tools} />
      <div className="no-print mt-6 flex flex-wrap items-center gap-x-8 gap-y-2">
        <button type="button" className="btn max-sm:w-full" onClick={() => window.print()}>
          {p.print}
        </button>
        <p>{p.printNote}</p>
      </div>
      <Part id="poster-check" title={p.posterCheck}>
        <Checklist {...props} prefix="poster" items={p.posterLooks} />
      </Part>
    </div>
  );
}

const words: Record<string, string> = {
  problem: p.problem.label, question: p.rq, gap: p.gap.label, who: p.who.label, tool: p.tool.label, ethics: p.ethics.label,
  reading: p.reading.label, 'r:discussion': 'Discussion', 'r:conclusion': 'Conclusion',
};
/** One question at a time: say it, write the main point, then hold it against what a good answer has. */
export function Present(props: ToolProps) {
  const { draft } = props;
  const said = (id: string) => Boolean(draft.texts[`say:${id}`]?.trim());
  const [at, setAt] = useState(() => Math.max(0, judgeQuestions.findIndex(({ id }) => !said(id))));
  const [left, setLeft] = useState<number | null>(null); // seconds on the clock
  const running = left !== null && left > 0;
  useEffect(() => {
    if (!running) return;
    const tick = setTimeout(() => setLeft((n) => (n === null ? null : n - 1)), 1000);
    return () => clearTimeout(tick);
  }, [running, left]);
  const asked = judgeQuestions[at]!;
  const { id, part, good, from } = asked;
  const own = from.flatMap((key) => (draft.texts[key]?.trim() ? [{ label: words[key]!, text: draft.texts[key].trim() }] : []));
  const method = methods.find((m) => m.id === draft.picks.method);
  const open = (i: number) => {
    setAt(i);
    setLeft(null);
    goToPart('asked');
  };
  return (
    <>
      <Part first id="outline" title={p.outline} text={p.outlineText}>
        <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-7 lg:grid-cols-2 lg:items-end">
          {(Object.keys(p.talk) as (keyof typeof p.talk)[]).map((id) => (
            <WriteArea key={id} {...props} id={`talk:${id}`} ask={p.talk[id]} rows={3} max={800} />
          ))}
        </div>
      </Part>
      <Part id="answers" title={p.questions} text={p.questionsText}>
        <div className="mt-6 grid grid-cols-1 items-start gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_24rem]">
          <div>
            <div id="asked" tabIndex={-1} className="board">
              <p className="text-base">
                {p.arena(at + 1, judgeQuestions.length)}, {part.toLocaleLowerCase('vi')}
              </p>
              <h2 key={id} className="swap">
                <span className="voice-3 mt-1 block text-[clamp(1.7rem,1.3rem+1.8vw,2.9rem)] leading-[1.16]">{asked[t.lang]}</span>
              </h2>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-6">
              <button type="button" className="link" onClick={() => setLeft(running ? null : 60)}>
                {running ? p.clockStop : p.clock}
              </button>
              {running && (
                <span role="timer" className="voice-3 font-head text-3xl tabular-nums">
                  {p.clockLeft(left)}
                </span>
              )}
              <span role="status">{left === 0 && p.clockDone}</span>
            </div>
            <WriteArea key={id} {...props} id={`say:${id}`} ask={p.answer} rows={5} max={1500} className="mt-4" />
            <details key={`good-${id}`} className="mt-4">
              <summary className="link">{p.showGood}</summary>
              <div className="mt-2 grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="text-lg">{p.good}</h3>
                  <ul className="list-disc pl-5 marker:text-ink">
                    {good.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg">{p.yours}</h3>
                  {id === 'method' && method && (
                    <p>
                      {p.method.label}: {methodName(method)}
                    </p>
                  )}
                  {own.length ? (
                    own.map(({ label, text }) => (
                      <p key={label} className="line-clamp-6 wrap-anywhere">
                        <strong className="font-semibold">{label}:</strong> {text}
                      </p>
                    ))
                  ) : id === 'method' && method ? null : (
                    <p>{p.yoursNone}</p>
                  )}
                </div>
              </div>
            </details>
            <button type="button" className="btn mt-6 max-sm:w-full" onClick={() => open((at + 1) % judgeQuestions.length)}>
              {p.nextQuestion}
            </button>
          </div>
          <nav aria-label={p.allQuestions}>
            <h2 className="voice-3 text-3xl">{p.allQuestions}</h2>
            <p role="status" className="mt-1">
              {p.arenaAnswered(judgeQuestions.filter((q) => said(q.id)).length)}
            </p>
            <ul className="mt-2">
              {judgeQuestions.map((q, i) => (
                <li key={q.id} className="flex gap-3">
                  <span className="pt-2">
                    <StillAsking done={said(q.id)} />
                  </span>
                  <button type="button" className="link" aria-current={i === at || undefined} onClick={() => open(i)}>
                    {q[t.lang]}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Part>
      <Part id="bank" title={p.bankTitle} text={p.bank}>
        <WriteArea {...props} id="say:own" ask={p.ownQuestions} rows={4} max={3000} className="mt-5 max-w-[46rem]" />
      </Part>
    </>
  );
}
