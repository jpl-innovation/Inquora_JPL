import type { ReactNode } from 'react';
import type { Tone } from '@/components/art/cover';
import { Opens } from './turn';

type Props = { tone: Tone | 'mint'; art?: ReactNode; tall?: boolean; book?: string; children: ReactNode };

/** The coloured top of a page. The menu above takes the same colour (see notebook.css). `book` names the notebook that opens into it. */
export function Band({ tone, art, tall, book, children }: Props) {
  const band = (
    <div data-band={tone} className={`band tone-${tone} ${tall ? 'band-tall' : ''}`}>
      <div className="page band-in">
        <div className="min-w-0 flex-1">{children}</div>
        {art && <div className="band-art">{art}</div>}
      </div>
    </div>
  );
  return book ? <Opens name={book}>{band}</Opens> : band;
}
