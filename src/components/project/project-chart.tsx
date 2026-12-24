import { Chart } from '@/components/worksheet/chart';
import { groups, toPoints } from '@/lib/data';
import { columnNames, rowsOf } from '@/lib/project';
import type { WorkDraft } from '@/lib/types';

/** The chart of the project, as the student chose to see it. Without a choice: dots when both columns are numbers. */
export function ProjectChart({ draft, kind, plain }: { draft: WorkDraft; kind?: string; plain?: boolean }) {
  const rows = rowsOf(draft, 'data');
  const points = toPoints(rows);
  const names = columnNames(draft);
  const scatter = kind ? kind === 'scatter' : points.length > 2;
  return scatter ? <Chart points={points} {...names} plain={plain} /> : <Chart bars={groups(rows)} {...names} plain={plain} />;
}
export const chartOf = (draft: WorkDraft) => draft.picks.chart || draft.picks.view || undefined;
