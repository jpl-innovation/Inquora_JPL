import type { ReactNode } from 'react';
import { CoverArt, type ArtName } from './cover-art';

const tones = ['yellow', 'green', 'coral', 'sky', 'ink'] as const;
export type Tone = (typeof tones)[number];

/** The same saved question always gets the same colour. */
export const toneOf = (id: string): Tone => tones[[...id].reduce((sum, c) => sum + c.charCodeAt(0), 0) % tones.length]!;

/** A school notebook: a coloured cover, a picture, and the name label (nhãn vở) with the writing on it. */
export function Cover({ tone, art, children }: { tone: Tone; art?: ArtName; children: ReactNode }) {
  return (
    <div className={`cover tone-${tone}`}>
      {art && <CoverArt name={art} />}
      <div className="plate">{children}</div>
    </div>
  );
}
