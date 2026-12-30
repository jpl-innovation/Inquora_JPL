'use client';

import { Part, WriteArea } from '@/components/worksheet/write-area';
import { report } from '#content/stage-two/sample';
import { t } from '#words';
import type { ToolProps } from './path-frame';

const p = t.project;

/** What a student writes after taking the sample report apart. */
export function ReportSheet(props: ToolProps) {
  const a = p.analysis;
  return (
    <Part id="analysis" title={a.title} text={a.text}>
      <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-7 lg:grid-cols-2 lg:items-end">
        {report.parts.map(({ id, name, vi }) => (
          <WriteArea key={id} {...props} id={`sum:${id}`} ask={{ label: `${name} (${vi})` }} rows={2} max={800} />
        ))}
      </div>
      <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-7 lg:grid-cols-2 lg:items-end">
        {(['rq', 'method', 'support', 'apply', 'better'] as const).map((id) => (
          <WriteArea key={id} {...props} id={`an:${id}`} ask={a[id]} rows={3} max={800} />
        ))}
      </div>
    </Part>
  );
}

/** The same for the sample poster. */
export function PosterNotes(props: ToolProps) {
  const a = p.posterAnalysis;
  return (
    <Part id="analysis" title={a.title} text={a.text}>
      <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-7 lg:grid-cols-2 lg:items-end">
        {(['message', 'parts', 'good', 'better', 'rules'] as const).map((id) => (
          <WriteArea key={id} {...props} id={`pa:${id}`} ask={a[id]} rows={4} max={1000} />
        ))}
      </div>
    </Part>
  );
}

/** A list to tick before handing something in. */
export function Checklist({ draft, update, prefix, items }: ToolProps & { prefix: string; items: Record<string, string> }) {
  return (
    <div className="answers">
      {Object.entries(items).map(([id, text]) => (
        <label key={id} className="choice answer">
          <input type="checkbox" className="sr-only" checked={draft.picks[`${prefix}:${id}`] === 'yes'} onChange={(e) => update({ picks: { ...draft.picks, [`${prefix}:${id}`]: e.target.checked ? 'yes' : '' } })} />
          <span className="answer-box" aria-hidden="true" />
          <span>{text}</span>
        </label>
      ))}
    </div>
  );
}
