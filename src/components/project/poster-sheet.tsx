import type { HTMLAttributes, ReactNode } from 'react';
import { t } from '@/i18n/vi';
import { columnNames, hasPoster, layoutOf, posterText, rowsOf, type Block } from '@/lib/project';
import type { WorkDraft } from '@/lib/types';
import { chartOf, ProjectChart } from './project-chart';

type Props = {
  draft: WorkDraft;
  className?: string;
  /** In the editor: how a block is taken hold of, which column is under it, and its buttons. */
  grab?: (id: Block) => HTMLAttributes<HTMLElement>;
  over?: string | null;
  tools?: (id: Block, column: number, at: number) => ReactNode;
};

function Inside({ id, draft }: { id: Block; draft: WorkDraft }) {
  const p = t.project;
  const empty = <p className="poster-empty">{p.blockEmpty[id]}</p>;
  if (id === 'question') return draft.texts.question?.trim() ? <p className="poster-question">{draft.texts.question}</p> : empty;
  if (id === 'chart') {
    if (!rowsOf(draft, 'data').length) return empty;
    const names = columnNames(draft);
    return (
      <>
        <p className="poster-strong">{draft.texts['chart:title']?.trim() || `${names.y}, ${names.x}`}</p>
        <ProjectChart draft={draft} kind={chartOf(draft)} plain />
        {draft.texts['chart:note']?.trim() && <p className="poster-small">{draft.texts['chart:note']}</p>}
      </>
    );
  }
  if (id === 'findings') {
    const found = rowsOf(draft, 'finding').filter((row) => row.text?.trim());
    return found.length ? (
      <ul>
        {found.map((row, i) => (
          <li key={i} className={i ? '' : 'poster-strong'}>
            {row.text}
          </li>
        ))}
      </ul>
    ) : (
      empty
    );
  }
  const text = posterText(draft, id);
  if (!text) return empty;
  return id === 'method' ? (
    <ul>
      {text.split('\n').filter((line) => line.trim()).map((line, i) => (
        <li key={i}>{line}</li>
      ))}
    </ul>
  ) : (
    <p className={id === 'references' ? 'poster-small' : ''}>{text}</p>
  );
}

/** The poster itself. On a phone its columns stand under each other; printed, it fills a sheet. */
export function PosterSheet({ draft, className = '', grab, over, tools }: Props) {
  if (!tools && !hasPoster(draft)) return null;
  const p = t.project;
  const columns = layoutOf(draft);
  return (
    <article aria-label={t.project.posterName} className={`poster-frame ${className}`}>
      <div className={`poster tone-${draft.picks.colour || 'green'} of-${columns.length}`}>
        <header>
          <p className="poster-title">{posterText(draft, 'title') || p.posterTitle.label}</p>
          {draft.texts['p:by']?.trim() && <p className="poster-by">{draft.texts['p:by']}</p>}
        </header>
        <div className="poster-columns">
          {columns.map((blocks, column) => (
            <div key={column} data-zone={column} data-over={over === String(column) || undefined} className="poster-column">
              {blocks.map((id, at) => (
                <section key={id} className={`poster-block is-${id}`} {...grab?.(id)}>
                  <h3 lang={id === 'chart' ? undefined : 'en'}>{p.blocks[id]}</h3>
                  {tools?.(id, column, at)}
                  <Inside id={id} draft={draft} />
                </section>
              ))}
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
