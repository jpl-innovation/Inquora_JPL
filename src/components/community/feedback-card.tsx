import { t } from '#words';
import { showDate } from '@/lib/profile';
import { rubricFor } from '@/lib/record';
import type { Feedback, SavedOutput } from '@/lib/types';

/** What one friend wrote back. Without the work itself, its scores have no names. */
export function FeedbackCard({ kind, feedback: { from, at, scores, good, ask } }: { kind: SavedOutput['kind'] | undefined; feedback: Feedback }) {
  const p = t.peer;
  const rubric = kind ? rubricFor(kind) : {};
  const rated = Object.keys(rubric).filter((c) => scores[c]);
  return (
    <div className="judge">
      <h3 className="voice-3 text-2xl leading-tight">{p.said(from, showDate(at))}</h3>
      <dl className="mt-4 grid gap-4">
        {([[p.goodRow, good], [p.askRow, ask]] as const).map(([label, text]) => (
          <div key={label}>
            <dt className="font-semibold">{label}</dt>
            <dd className="whitespace-pre-line wrap-anywhere">{text}</dd>
          </div>
        ))}
        {rated.length > 0 && (
          <div>
            <dt className="font-semibold">{p.scoresRow}</dt>
            {rated.map((c) => (
              <dd key={c}>
                <span lang="en">{rubric[c]!.name}</span>: {scores[c]}/4. {rubric[c]!.levels[scores[c]!]}
              </dd>
            ))}
          </div>
        )}
      </dl>
    </div>
  );
}
