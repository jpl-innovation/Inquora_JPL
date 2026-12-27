import { paper, parts } from '#content/paper';
import { t } from '#words';
import type { PaperPart } from '@/lib/missions/type';
import { Rich } from './rich';

/** Who wrote the study, its licence, and that this is a changed version: what CC BY 4.0 asks for. */
export function PaperCredit() {
  const m = t.mission;
  return (
    <p className="mt-4 text-base text-soft">
      <span lang="en">
        {paper.authors} ({paper.year}). <cite>{paper.title}</cite>. {paper.journal}.
      </span>{' '}
      <a href={paper.link} className="link inline" target="_blank" rel="noreferrer">
        {m.original}
      </a>
      . {paper.credit}{' '}
      <a href={paper.license} className="link inline" target="_blank" rel="noreferrer">
        {m.license}
      </a>
      .
    </p>
  );
}

export function PaperParts({ show, level = 3 }: { show: PaperPart[]; level?: 2 | 3 }) {
  const H = `h${level}` as const;
  return show.map((id) => {
    const { name, vi, text, rows, findings } = parts[id];
    return (
      <section key={id} className="paper-part">
        <H className="voice-3 text-2xl leading-tight">
          <span lang="en">{name}</span> <span className="font-body text-base font-normal">{vi}</span>
        </H>
        {rows && (
          <dl className="fact-rows">
            {rows.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  <Rich text={value} />
                </dd>
              </div>
            ))}
          </dl>
        )}
        {id === 'limits' ? (
          <ul className="mt-2 list-disc pl-5">
            {text.map((line) => (
              <li key={line}>
                <Rich text={line} />
              </li>
            ))}
          </ul>
        ) : (
          text.map((line) => (
            <p key={line} className="mt-2">
              <Rich text={line} />
            </p>
          ))
        )}
        {findings && (
          <ul className="mt-3 grid gap-3 md:grid-cols-2">
            {findings.map((f) => (
              <li key={f.id} className="finding">
                <p className="font-semibold">{f.title}</p>
                <p>
                  <Rich text={f.text} />
                </p>
                <p className="mt-2">
                  <Rich text={f.numbers} />
                </p>
                <p className="text-base text-soft">{f.source}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    );
  });
}

/** The whole short version, folded away under every stage. */
export function PaperAtHand() {
  return (
    <details className="paper-at-hand">
      <summary className="link">{t.mission.paperAtHand}</summary>
      <div className="page-sheet mt-3">
        <h2 lang="en" className="voice-3 text-3xl leading-tight">
          {paper.title}
        </h2>
        <PaperParts show={['background', 'question', 'method', 'findings', 'limits']} />
      </div>
    </details>
  );
}
