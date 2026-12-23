import type { ReactNode } from 'react';
import type { Tone } from '@/components/art/cover';

type Props = { tone: Tone | 'mint'; art?: ReactNode; tall?: boolean; children: ReactNode };

/** The coloured top of a page. The menu above takes the same colour (see notebook.css). */
export function Band({ tone, art, tall, children }: Props) {
  return (
    <div data-band={tone} className={`band tone-${tone} ${tall ? 'band-tall' : ''}`}>
      <div className="page band-in">
        <div className="min-w-0 flex-1">{children}</div>
        {art && <div className="band-art">{art}</div>}
      </div>
    </div>
  );
}
