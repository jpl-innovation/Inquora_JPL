import type { Metadata } from 'next';
import Link from 'next/link';
import { ContinueLesson } from '@/components/lesson/continue-lesson';
import { milestones, stageTwo } from '@/content/milestones';
import { t } from '@/i18n/vi';

export const metadata: Metadata = { title: t.home.title };

export default function Home() {
  const h = t.home;
  const [first, ...later] = milestones;
  return (
    <div className="page pt-8 pb-16">
      <h1 lang="en" className="text-[clamp(1.85rem,1.4rem+1.9vw,2.75rem)]">
        {h.stage1}
      </h1>
      <p className="mt-2 max-w-[60ch]">{h.stage1Text}</p>

      <div className="mt-8 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <section aria-labelledby="now" className="border-t-[3px] border-ink pt-5">
          <h2 id="now" lang="en" className="voice-3 text-[clamp(2.4rem,1.6rem+3.4vw,4rem)] leading-none">
            {first!.title}
          </h2>
          <p className="mt-4 max-w-[46ch] text-lg">{first!.skill}</p>
          <ContinueLesson />
        </section>
        <ol start={2}>
          {later.map(({ slug, title, skill }) => (
            <li key={slug} className="border-t-[1.5px] border-line py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h2 lang="en" className="text-xl">
                  <Link href={`/milestones/${slug}/`} className="inline-flex min-h-11 items-center underline decoration-line decoration-[1.5px] underline-offset-[5px] hover:decoration-ink">
                    {title}
                  </Link>
                </h2>
                <p lang="en" className="text-base text-soft">
                  {t.soon}
                </p>
              </div>
              <p className="max-w-[56ch] text-base">{skill}</p>
            </li>
          ))}
        </ol>
      </div>

      <section aria-labelledby="stage-2" className="mt-14 border-t-[3px] border-line pt-5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6">
          <h2 id="stage-2" lang="en" className="text-2xl">
            {h.stage2}
          </h2>
          <p lang="en" className="text-base text-soft">
            {t.soon}
          </p>
        </div>
        <p className="mt-1 max-w-[60ch]">{h.stage2Text}</p>
        <dl className="mt-5 grid gap-x-16 gap-y-5 md:grid-cols-2">
          {stageTwo.map(({ title, skill }) => (
            <div key={title}>
              <dt lang="en" className="font-head text-xl font-[640] [font-stretch:88%]">
                {title}
              </dt>
              <dd className="text-base">{skill}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
