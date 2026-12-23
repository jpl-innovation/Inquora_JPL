import type { Metadata } from 'next';
import Link from 'next/link';
import { Cover } from '@/components/art/cover';
import { CoverArt, type ArtName } from '@/components/art/cover-art';
import { ContinueLesson } from '@/components/lesson/continue-lesson';
import { Band } from '@/components/ui/band';
import { looks, Shelf } from '@/components/ui/shelf';
import { milestones, stageTwo } from '@/content/milestones';
import { t } from '@/i18n/vi';

export const metadata: Metadata = { title: t.home.title };

const drawings: ArtName[] = ['report', 'poster'];

export default function Home() {
  const h = t.home;
  const [first, ...later] = milestones;
  return (
    <>
      <Band tone="sky">
        <h1 lang="en">{h.stage1}</h1>
        <p className="band-lead">{h.stage1Text}</p>
      </Band>

      <section aria-labelledby="now" className="page now">
        <Link href="/milestones/question-builder/" tabIndex={-1} aria-hidden="true" className="book now-book">
          <Cover {...looks[first!.slug]!}>
            <span lang="en" className="voice-3 plate-title">
              {first!.title}
            </span>
            <span className="plate-line">{t.open}</span>
          </Cover>
        </Link>
        <div className="min-w-0">
          <h2 id="now" lang="en" className="section-title">
            {first!.title}
          </h2>
          <p className="mt-4 max-w-[40ch] text-xl">{first!.skill}</p>
          <ContinueLesson />
        </div>
      </section>

      <section aria-label={h.later} className="bg-mint">
        <div className="page py-14 lg:py-20">
          <Shelf items={later} as="h2" />
        </div>
      </section>

      <section aria-labelledby="stage-2" className="tone-green bg-green text-white">
        <div className="page py-14 lg:py-20">
          <h2 id="stage-2" lang="en" className="section-title">
            {h.stage2}
          </h2>
          <p className="band-lead">
            {h.stage2Text} <span lang="en">{t.soon}.</span>
          </p>
          <ul className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
            {stageTwo.map(({ title, skill }, i) => (
              <li key={title} className="grid grid-cols-[minmax(96px,38%)_minmax(0,1fr)] items-center gap-6">
                <CoverArt name={drawings[i]!} className="crop" />
                <div>
                  <h3 lang="en" className="voice-3 text-3xl leading-none">
                    {title}
                  </h3>
                  <p className="mt-3">{skill}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
