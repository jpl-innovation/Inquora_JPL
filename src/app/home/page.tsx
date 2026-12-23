import type { Metadata } from 'next';
import { CoverArt, type ArtName } from '@/components/art/cover-art';
import { ContinueLesson } from '@/components/lesson/continue-lesson';
import { Band } from '@/components/ui/band';
import { OpenBook } from '@/components/ui/open-book';
import { looks, Shelf } from '@/components/ui/shelf';
import { milestones, stageTwo } from '@/content/milestones';
import { t } from '@/i18n/vi';
import { hasLesson } from '@/lib/lesson';

export const metadata: Metadata = { title: t.home.title };

const drawings: ArtName[] = ['report', 'poster'];

export default function Home() {
  const h = t.home;
  return (
    <>
      <Band tone="sky">
        <h1 lang="en">{h.stage1}</h1>
        <p className="band-lead">{h.stage1Text}</p>
      </Band>

      <div className="page open-books">
        {milestones.map(({ slug, title, skill }) =>
          hasLesson(slug) ? (
            <OpenBook key={slug} href={`/milestones/${slug}/`} id={slug} {...looks[slug]!} title={title} text={skill}>
              <ContinueLesson slug={slug} />
            </OpenBook>
          ) : null,
        )}
      </div>

      <section aria-labelledby="later" className="bg-mint">
        <div className="page grid gap-x-14 gap-y-8 py-14 lg:grid-cols-[17rem_minmax(0,1fr)] lg:py-20">
          <div>
            <h2 id="later" className="section-title">
              {h.later}
            </h2>
            <p className="mt-4">{h.laterText}</p>
          </div>
          <Shelf items={milestones.filter(({ slug }) => !hasLesson(slug))} />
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
