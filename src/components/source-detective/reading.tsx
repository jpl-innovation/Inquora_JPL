import { Cornell, type Cue } from '@/components/lesson/cornell';
import type { DraftOf } from '@/components/lesson/use-draft';
import type { Theory } from '@/components/ui/theory-book';
import { useTips } from '@/components/ui/tips';
import { write } from '@/components/worksheet/reading';
import { credibility, goals, words } from '#content/source-detective/lesson';
import { example, how, lead, sections, summary, type Note } from '#content/source-detective/reading';
import { craap } from '#content/source-detective/sources';
import { t } from '#words';
import { named } from '@/lib/named';
import type { WorkDraft } from '@/lib/types';

const cue = (note: Note): Cue => {
  if (!('craap' in note)) return note;
  const { ask, name, vi } = craap[note.id];
  return { id: note.id, text: note.text, ask, term: name, vi: vi.toLowerCase(), letter: name[0]! };
};

/** What the lesson is for, and one question to come back to at the end. */
function Opening(props: DraftOf<WorkDraft>) {
  const i = t.sourceIntro;
  const help = useTips('first', i.firstTips, true);
  return (
    <div className="mb-14 grid grid-cols-1 gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_24rem]">
      <div className="max-w-[66ch]">
        <p className="text-xl">{lead}</p>
        <h2 className="mt-8 text-2xl">{i.lead}</h2>
        <ul className="mt-2 list-disc pl-5 marker:text-ink">
          {goals.map((goal) => (
            <li key={goal}>{goal}</li>
          ))}
        </ul>
        <p className="mt-6">{how}</p>
      </div>
      <div className="panel cut tone-sky self-start">
        <label htmlFor="first" className="block voice-3 font-head text-3xl leading-tight">
          {i.firstLabel}
        </label>
        <p id="first-hint" className="mt-2 text-base">
          {i.firstHint}
        </p>
        <textarea id="first" {...help.box} className="field mt-3" rows={3} maxLength={300} placeholder={i.firstPlaceholder} value={props.draft.texts.first ?? ''} onChange={(e) => write(props, 'first')(e.target.value)} />
        {help.tips}
      </div>
    </div>
  );
}

/** A handsome page and a plain one, and what the four checks find on both. */
function TwoPages() {
  const c = t.sourceCase;
  return (
    <div className="worked">
      <h3 className="voice-3 text-3xl leading-tight">{c.title}</h3>
      <p className="mt-2 max-w-[66ch]">{c.lead}</p>
      <div className="two-pages">
        {(['shiny', 'plain'] as const).map((page) => (
          <article key={page} className={`web ${page}`}>
            <p className="web-bar">{c[page].site}</p>
            <div className="web-hero">
              <h4>{c[page].title}</h4>
            </div>
            <dl className="grid gap-4 p-5">
              {credibility.map((x) => (
                <div key={x.id}>
                  <dt>
                    <span className="font-semibold">{named(x.name, x.vi)[0]}</span> ({named(x.name, x.vi)[1]})
                  </dt>
                  <dd>{x[page]}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
      <p className="mt-6 max-w-[60ch] text-xl font-semibold">{c.turn}</p>
    </div>
  );
}

/** The five questions, asked of two sources side by side. */
function TwoSources() {
  const [what, a, b] = example.head;
  return (
    <div className="worked">
      <h3 className="voice-3 text-3xl leading-tight">{example.title}</h3>
      <p className="mt-2 max-w-[66ch]">{example.lead}</p>
      <table className="versus">
        <thead>
          <tr>
            <th scope="col">{what}</th>
            <th scope="col">{a}</th>
            <th scope="col">{b}</th>
          </tr>
        </thead>
        <tbody>
          {example.rows.map((row) => (
            <tr key={row.id}>
              <th scope="row">
                {named(craap[row.id].name, craap[row.id].vi)[0]}
                {t.lang === 'vi' && ` (${craap[row.id].name})`}
              </th>
              {([[a, row.a], [b, row.b]] as const).map(([source, text]) => (
                <td key={source}>
                  <span className="which">{source!.split(':')[0]}: </span>
                  {text}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-6 max-w-[60ch] text-xl font-semibold">{example.end}</p>
    </div>
  );
}

function Body() {
  return (
    <>
      {sections.map(({ id, title, notes }) => (
        <section key={id} aria-labelledby={`part-${id}`} className="reading-part">
          <h2 id={`part-${id}`} tabIndex={-1} className="section-title">
            {title}
          </h2>
          <Cornell notes={notes.map(cue)}>
            {id === 'trust' && <TwoPages />}
            {id === 'compare' && <TwoSources />}
          </Cornell>
        </section>
      ))}
      <section aria-labelledby="summary" className="panel cut tone-yellow">
        <h2 id="summary" className="section-title">
          {summary.title}
        </h2>
        <ul className="mt-4 grid max-w-[66ch] list-disc gap-2 pl-5 text-lg marker:text-current">
          {summary.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        <p className="mt-5 max-w-[60ch] text-lg font-semibold">{summary.end}</p>
      </section>
    </>
  );
}

export const theory: Theory = {
  texts: Object.fromEntries(sections.flatMap(({ notes }) => notes.flatMap(({ id, text }) => text.map((line, i) => [`${id}:${i}`, line])))),
  words,
  body: <Body />,
};

/** Lesson 2, on one long page. */
export const SourceReading = (props: DraftOf<WorkDraft>) => (
  <>
    <Opening {...props} />
    <Body />
  </>
);
