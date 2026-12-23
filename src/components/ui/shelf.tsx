import Link from 'next/link';
import { Cover, type Tone } from '@/components/art/cover';
import type { ArtName } from '@/components/art/cover-art';
import { t } from '@/i18n/vi';
import type { Milestone } from '@/lib/types';
import { Opens } from './turn';

export const looks: Record<string, { tone: Tone; art: ArtName }> = {
  'question-builder': { tone: 'yellow', art: 'ask' },
  'source-detective': { tone: 'green', art: 'source' },
  'evidence-challenge': { tone: 'coral', art: 'evidence' },
  'citation-clinic': { tone: 'sky', art: 'citation' },
  'knowledge-brief': { tone: 'ink', art: 'brief' },
};

/** Notebooks standing side by side. The one that is open stands taller. */
export function Shelf({ items, as: Title = 'h3' }: { items: Milestone[]; as?: 'h2' | 'h3' }) {
  return (
    <ul className="shelf">
      {items.map(({ slug, title, skill, status }) => (
        <li key={slug} className={status === 'available' ? 'open' : ''}>
          <Link href={`/milestones/${slug}/`} className="book">
            <Opens name={slug}>
              <Cover {...looks[slug]!}>
                <Title lang="en" className="voice-3 plate-title">
                  {title}
                </Title>
                <p lang={status === 'available' ? undefined : 'en'} className="plate-line">
                  {status === 'available' ? t.open : t.soon}
                </p>
              </Cover>
            </Opens>
          </Link>
          <p className="mt-4 pr-2">{skill}</p>
        </li>
      ))}
    </ul>
  );
}
