import { t } from '@/i18n/vi';
import { hasReport, rowsOf, sections } from '@/lib/project';
import type { WorkDraft } from '@/lib/types';
import { chartOf, ProjectChart } from './project-chart';

/** The whole report on one sheet, with the chart in Results. */
export function ReportPaper({ draft, className = '' }: { draft: WorkDraft; className?: string }) {
  if (!hasReport(draft)) return null;
  const p = t.project;
  const text = (id: string) => draft.texts[`r:${id}`]?.trim() ?? '';
  return (
    <article aria-label={p.preview} className={`page-sheet ${className}`}>
      <p className="voice-3 mx-auto max-w-[24em] text-center font-head text-[clamp(1.7rem,1.3rem+1.8vw,2.8rem)] leading-[1.14] wrap-anywhere">{text('title') || draft.texts.question}</p>
      <div className="mx-auto max-w-[70ch]">
        {sections.slice(1).map((id) =>
          text(id) || (id === 'results' && rowsOf(draft, 'data').length > 0) ? (
            <section key={id} className="mt-8">
              <h3 lang="en" className="voice-3 text-2xl">
                {p.sections[id].name}
              </h3>
              {id === 'references' ? (
                text(id).split('\n').filter(Boolean).map((line) => (
                  <p key={line} className="ref-line">
                    {line}
                  </p>
                ))
              ) : (
                <p className="mt-2 whitespace-pre-line wrap-anywhere">{text(id)}</p>
              )}
              {id === 'results' && rowsOf(draft, 'data').length > 0 && (
                <div className="mt-5">
                  {draft.texts['chart:title']?.trim() && <p className="mb-2 font-semibold">{draft.texts['chart:title']}</p>}
                  <ProjectChart draft={draft} kind={chartOf(draft)} />
                </div>
              )}
            </section>
          ) : null,
        )}
      </div>
    </article>
  );
}
