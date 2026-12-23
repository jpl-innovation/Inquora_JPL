import Link from 'next/link';
import type { ReactNode } from 'react';
import { Cover, type Tone } from '@/components/art/cover';
import type { ArtName } from '@/components/art/cover-art';
import { t } from '@/i18n/vi';
import { Opens } from './turn';

type Props = { href: string; id: string; tone: Tone; art: ArtName; title: string; text: string; children: ReactNode };

/** A notebook that can be opened, leaning on the band above, with what is in it beside it. */
export function OpenBook({ href, id, tone, art, title, text, children }: Props) {
  return (
    <section aria-labelledby={id} className="open-book">
      <Link href={href} tabIndex={-1} aria-hidden="true" className="book now-book">
        <Opens name={id}>
          <Cover tone={tone} art={art}>
            <span lang="en" className="voice-3 plate-title">
              {title}
            </span>
            <span className="plate-line">{t.open}</span>
          </Cover>
        </Opens>
      </Link>
      <div className="min-w-0">
        <h2 id={id} lang="en" className="voice-3 text-[clamp(1.75rem,1.3rem+1.7vw,2.75rem)] leading-[1.04]">
          {title}
        </h2>
        <p className="mt-3 text-lg">{text}</p>
      </div>
      <div className="open-work">{children}</div>
    </section>
  );
}
