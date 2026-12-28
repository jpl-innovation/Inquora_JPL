import { check, paper, parts } from '#content/paper';
import { t } from '#words';
import type { PaperPart } from '@/lib/missions/type';
import { Rich } from './rich';

const file = (process.env.SITE_FOLDER ?? '') + paper.file;

/** Opens the published paper at one page. A phone may open it at the first page, so the link says which page it is. */
function Page({ at }: { at: number }) {
  return (
    <a href={`${file}#page=${at}`} className="link inline" target="_blank" rel="noreferrer">
      {t.mission.onPage(at)}
    </a>
  );
}

/** The whole paper, as it was published: a card for the library. */
export function PaperCard() {
  const m = t.mission;
  return (
    <div className="paper-card">
      <div className="paper-sheet">
        <h3 className="voice-3 text-3xl leading-tight">{m.paperTitle}</h3>
        <p className="mt-2 max-w-[62ch]">{m.paperText}</p>
        <p lang="en" className="mt-4 max-w-[62ch] font-semibold">
          {paper.title}
        </p>
        <p lang="en" className="text-base text-soft">
          {paper.authors} ({paper.year}). {paper.journal}.
        </p>
        <p className="mt-3 flex flex-wrap items-center gap-x-5">
          <a href={file} className="link" target="_blank" rel="noreferrer">
            <span className="paper-all" aria-hidden="true" />
            {m.file}
          </a>
          <span className="text-base text-soft">{m.fileSize}</span>
        </p>
      </div>
    </div>
  );
}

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
      </a>{' '}
      <a href={file} className="link inline" target="_blank" rel="noreferrer">
        {m.file}
      </a>{' '}
      ({m.fileSize}). {paper.credit}{' '}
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
    const { name, vi, page, text, rows, findings } = parts[id];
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
                <p className="text-base text-soft">
                  {f.source}. <Page at={f.page} />
                </p>
              </li>
            ))}
          </ul>
        )}
        {!findings && (
          <p className="mt-2 text-base">
            <Page at={page} />
          </p>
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
        <p className="mt-3 mb-7">
          <a href={file} className="link inline" target="_blank" rel="noreferrer">
            {t.mission.file}
          </a>{' '}
          <span className="text-base text-soft">({t.mission.fileSize})</span>
        </p>
        <PaperParts show={['background', 'question', 'method', 'findings', 'limits']} />
        <section className="panel cut tone-yellow mt-8">
          <h3 className="voice-3 text-2xl leading-tight">{check.title}</h3>
          <p className="mt-2 max-w-[66ch]">{check.text}</p>
          <ol className="mt-3 grid max-w-[66ch] list-decimal gap-2 pl-6">
            {check.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="mt-3 max-w-[66ch]">{check.why}</p>
          <a href={`${file}#page=6`} className="btn mt-5 max-sm:w-full" target="_blank" rel="noreferrer">
            {t.mission.onPage(6)}
          </a>
        </section>
      </div>
    </details>
  );
}
