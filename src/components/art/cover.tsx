import type { ReactNode } from 'react';
import type { MissionId } from '@/lib/missions/ids';
import type { SavedOutput } from '@/lib/types';
import { CoverArt, type ArtName } from './cover-art';

const tones = ['yellow', 'green', 'coral', 'sky', 'ink'] as const;
export type Tone = (typeof tones)[number];

/** The same saved question always gets the same colour. */
export const toneOf = (id: string): Tone => tones[[...id].reduce((sum, c) => sum + c.charCodeAt(0), 0) % tones.length]!;

/** The picture on the cover of each kind of saved work. */
const missionArt: Record<MissionId, ArtName> = {
  'question-mission': 'tree', 'paper-detective': 'source', 'evidence-mission': 'evidence', 'citation-mission': 'citation', 'brief-mission': 'brief',
  'report-explorer': 'report', 'question-lab': 'ask', 'literature-studio': 'table', 'method-designer': 'tree', 'data-lab': 'sheet',
  'poster-explorer': 'poster', 'findings-selector': 'brief', 'chart-studio': 'chart',
};
export const arts: Record<SavedOutput['kind'], ArtName> = {
  ...missionArt,
  'inquiry-profile': 'ask', 'source-sheet': 'source', 'evidence-argument': 'evidence', 'citation-record': 'citation', 'knowledge-brief': 'brief', 'research-project': 'report',
};

/** Three notebooks held like a hand of cards. They spread when they are pointed at. */
export function Fan({ covers }: { covers: [Tone, ArtName][] }) {
  return (
    <div className="fan" aria-hidden="true">
      {covers.map(([tone, art]) => (
        <div key={art} className={`cover tone-${tone}`}>
          <CoverArt name={art} />
        </div>
      ))}
    </div>
  );
}

/** A school notebook: a coloured cover, a picture, and the name label (nhãn vở) with the writing on it. */
export function Cover({ tone, art, children }: { tone: Tone; art?: ArtName; children: ReactNode }) {
  return (
    <div className={`cover tone-${tone}`}>
      {art && <CoverArt name={art} />}
      <div className="plate">{children}</div>
    </div>
  );
}
