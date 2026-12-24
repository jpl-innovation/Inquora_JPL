import type { ReactNode } from 'react';
import type { SavedOutput } from '@/lib/types';
import { CoverArt, type ArtName } from './cover-art';

const tones = ['yellow', 'green', 'coral', 'sky', 'ink'] as const;
export type Tone = (typeof tones)[number];

/** The same saved question always gets the same colour. */
export const toneOf = (id: string): Tone => tones[[...id].reduce((sum, c) => sum + c.charCodeAt(0), 0) % tones.length]!;

/** The picture on the cover of each kind of saved work. */
export const arts: Record<SavedOutput['kind'], ArtName> = {
  'inquiry-profile': 'ask', 'source-sheet': 'source', 'evidence-argument': 'evidence', 'citation-record': 'citation', 'knowledge-brief': 'brief', 'research-project': 'report',
};

/** A school notebook: a coloured cover, a picture, and the name label (nhãn vở) with the writing on it. */
export function Cover({ tone, art, children }: { tone: Tone; art?: ArtName; children: ReactNode }) {
  return (
    <div className={`cover tone-${tone}`}>
      {art && <CoverArt name={art} />}
      <div className="plate">{children}</div>
    </div>
  );
}
