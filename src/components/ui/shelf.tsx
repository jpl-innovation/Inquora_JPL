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
  'research-report': { tone: 'coral', art: 'report' },
  'research-poster': { tone: 'yellow', art: 'poster' },
};

/** Notebooks standing side by side. The one to begin with stands taller. */
export function Shelf({ items, as: Title = 'h3' }: { items: Milestone[]; as?: 'h2' | 'h3' }) {
  return (
    <ul className="shelf">
      {items.map(({ slug, title, skill }, i) => (
        <li key={slug} className={i === 0 ? 'open' : ''}>
          <Link href={`/milestones/${slug}/`} className="book">
            <Opens name={slug}>
              <Cover {...looks[slug]!}>
                <Title lang="en" className="voice-3 plate-title">
                  {title}
                </Title>
                <p className="plate-line">{i === 0 ? t.startHere : t.milestone(i + 1)}</p>
              </Cover>
            </Opens>
          </Link>
          <p className="mt-4 pr-2">{skill}</p>
        </li>
      ))}
    </ul>
  );
}
