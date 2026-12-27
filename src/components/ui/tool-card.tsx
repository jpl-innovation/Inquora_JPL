import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Tone } from '@/components/art/cover';
import { CoverArt, type ArtName } from '@/components/art/cover-art';

type Props = { as: 'h3' | 'h4'; href: string; tone: Tone; art: ArtName; name: string; text: string; go: string; children?: ReactNode };

/** One exercise in the library. The whole card opens it, rises when it is pointed at, and its picture acts (styles/books.css). */
export function ToolCard({ as: Title, href, tone, art, name, text, go, children }: Props) {
  return (
    <li className="tool">
      <div className={`tool-top daylight tone-${tone}`}>
        <Title lang="en" className="voice-3 font-head text-[1.7rem] leading-[1.05]">
          {name}
        </Title>
        <CoverArt name={art} />
      </div>
      <div className="tool-in">
        <p className="mb-2">{text}</p>
        {children}
        <Link href={href} className="link mt-auto self-start">
          <span className="tool-all" aria-hidden="true" />
          {go}
          <span className="sr-only">: {name}</span>
        </Link>
      </div>
    </li>
  );
}
