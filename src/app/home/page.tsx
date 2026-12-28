import type { Metadata } from 'next';
import { ContinueLesson } from '@/components/lesson/continue-lesson';
import { StageProgress } from '@/components/lesson/stage-progress';
import { Bridge } from '@/components/start/suggestion';
import { Band } from '@/components/ui/band';
import { OpenBook } from '@/components/ui/open-book';
import { looks } from '@/components/ui/shelf';
import { milestones, stageTwo } from '#content/milestones';
import { t } from '#words';
import type { Milestone } from '@/lib/types';

export const metadata: Metadata = { title: t.home.title };

const book = ({ slug, title, skill }: Milestone, line: string) => (
  <OpenBook key={slug} href={`/milestones/${slug}/`} id={slug} {...looks[slug]!} line={line} title={title} text={skill}>
    <ContinueLesson slug={slug} name={title} />
  </OpenBook>
);

export default function Home() {
  const h = t.home;
  return (
    <>
      <Band tone="sky">
        <h1 lang="en">{h.stage1}</h1>
        <p className="band-lead">{h.stage1Text}</p>
        <StageProgress />
      </Band>

      <div className="page open-books">
        {milestones.map((m, i) => book(m, t.milestone(i + 1)))}
        <div className="panel cut tone-yellow self-center">
          <p className="voice-3 font-head text-[clamp(1.75rem,1.3rem+1.7vw,2.75rem)] leading-[1.08]">{h.bridge}</p>
          <p className="mt-3 text-lg">
            <Bridge />
          </p>
          <a href="#stage-2" className="link mt-2">
            {h.bridgeAction}
          </a>
        </div>
      </div>

      <section aria-labelledby="stage-2" className="tone-green on-green bg-(--tone) text-white">
        <div className="page pt-14 lg:pt-20">
          <h2 id="stage-2" tabIndex={-1} lang="en" className="section-title">
            {h.stage2}
          </h2>
          <p className="band-lead">{h.stage2Text}</p>
          <div className="open-books mt-6 lg:mt-14">{stageTwo.map((m) => book(m, 'Stage 2'))}</div>
        </div>
      </section>
    </>
  );
}
