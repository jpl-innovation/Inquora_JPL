import type { ReactNode } from 'react';
import { Readable, type Texts } from '@/components/ui/readable';
import { lectures, type Item, type Piece } from '#content/stage-two/lectures';
import { t } from '#words';
import { numbered } from '@/content/lesson-type';
import type { PosterStep, ReportStep } from '@/lib/types';

type Step = ReportStep | PosterStep;

/** A note to keep stands beside the lecture, not in it. */
const isNote = (piece: Piece) => 'key' in piece || 'remember' in piece;

/** Every text of a lesson that can be coloured, under a name that stays when its words change. */
export function lectureTexts(step: Step): Texts {
  const { parts, takeaways } = lectures[step];
  const items = (all: Item[], at: string) => all.map(({ text }, i) => [`${at}:${i}`, text]);
  const of = (piece: Piece, at: string) => {
    if ('p' in piece) return [[at, piece.p], ...items(piece.list ?? [], at)];
    if ('list' in piece) return items(piece.list, at);
    if ('steps' in piece) return items(piece.steps, at);
    if ('key' in piece) return [[at, piece.key]];
    return 'remember' in piece ? [[at, piece.remember]] : [];
  };
  return Object.fromEntries([...parts.flatMap(({ blocks }, i) => blocks.flatMap((piece, j) => of(piece, `${step}:${i}:${j}`))), ...items(takeaways, `${step}:take`)]);
}

const Items = ({ all, at }: { all: Item[]; at: string }) =>
  all.map(({ term, text }, i) => (
    <li key={text}>
      {term && <strong className="font-semibold">{term}: </strong>}
      <Readable at={`${at}:${i}`} />
    </li>
  ));

/** On a narrow page each row is read by itself, so every cell says which column it is from. */
function Table({ rows: [head, ...rows] }: { rows: string[][] }) {
  return (
    <table className="versus">
      <thead>
        <tr>
          {head!.map((name) => (
            <th key={name} scope="col">
              {name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((cells) => (
          <tr key={cells[0]}>
            <th scope="row">{cells[0]}</th>
            {cells.slice(1).map((text, i) => (
              <td key={i}>
                <span className="which">{head![i + 1]}: </span>
                {text}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Block({ piece, at, bold }: { piece: Piece; at: string; bold?: string }): ReactNode {
  const l = t.lecture;
  if ('h' in piece) return <h3 className="voice-3 text-2xl leading-tight">{piece.h}</h3>;
  if ('table' in piece) return <Table rows={piece.table} />;
  if ('steps' in piece) return <ol className="lecture-list list-decimal"><Items all={piece.steps} at={at} /></ol>;
  if ('p' in piece)
    return (
      <>
        <p>
          {piece.term && <strong className="font-semibold">{piece.term}: </strong>}
          <Readable at={at} bold={bold} />
        </p>
        {piece.list && <ul className="lecture-list list-disc"><Items all={piece.list} at={at} /></ul>}
      </>
    );
  if ('list' in piece) return <ul className="lecture-list list-disc"><Items all={piece.list} at={at} /></ul>;
  const key = 'key' in piece;
  return (
    <div>
      <h3 className="font-body text-base font-semibold">{key ? l.key : l.remember}</h3>
      <p className="mt-1 text-lg leading-snug">
        <Readable at={at} bold={bold} />
      </p>
    </div>
  );
}

/** The reading of one lesson. In the theory book its titles are a step smaller and carry no names to jump to. */
export function LectureParts({ step, inBook }: { step: Step; inBook?: boolean }) {
  return lectures[step].parts.map(({ title, blocks }, i) => {
    const Title = inBook ? 'h4' : 'h2';
    return (
      <section key={title} aria-labelledby={inBook ? undefined : `part-${i}`} className="reading-part">
        <Title {...(!inBook && { id: `part-${i}`, tabIndex: -1 })} className={inBook ? 'voice-3 text-2xl' : 'section-title'}>
          {numbered(i, title)}
        </Title>
        <div className="cornell lecture">
          <div aria-hidden="true" className="note note-head">
            <p className="said">{t.workConcepts.knowledge}</p>
            <p className="cue">{t.workConcepts.notes}</p>
          </div>
          <div className="note">
            {(['said', 'cue'] as const).map((side) => (
              <div key={side} className={side}>
                {blocks.map((piece, j) => isNote(piece) === (side === 'cue') && <Block key={j} piece={piece} at={`${step}:${i}:${j}`} bold={lectures[step].bold} />)}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  });
}

export function Takeaways({ step }: { step: Step }) {
  const { takeaways, end } = lectures[step];
  return (
    <section aria-labelledby="takeaways" className="no-print panel cut tone-yellow mt-16">
      <h2 id="takeaways" tabIndex={-1} className="section-title">
        {t.lecture.takeaways}
      </h2>
      <ol className="mt-5 grid max-w-[66ch] list-decimal gap-3 pl-6 text-lg marker:text-current">
        {takeaways.map(({ term, text }, i) => (
          <li key={text}>
            <strong className="font-semibold">
              {term}.
            </strong>{' '}
            <Readable at={`${step}:take:${i}`} />
          </li>
        ))}
      </ol>
      <p className="mt-6 max-w-[60ch] text-lg font-semibold">{end}</p>
    </section>
  );
}
