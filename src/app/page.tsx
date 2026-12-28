import Link from 'next/link';
import { ClassScene, Trio } from '@/components/art/students';
import { LandingDemo } from '@/components/question-builder/landing-demo';
import { Peek } from '@/components/ui/logo';
import { Shelf } from '@/components/ui/shelf';
import { AccountLink } from '@/components/ui/site-nav';
import { milestones } from '#content/milestones';
import { example, rubric } from '#content/question-builder/lesson';
import { t } from '#words';

const LESSON = '/milestones/question-builder/';

/** The same label four times, a little further along each time. */
const slips = [
  <p key="learn" lang="en" className="voice-0 font-head text-4xl leading-tight">
    {example.topic}
  </p>,
  <ol key="practise" lang="en" className="font-head text-2xl leading-tight">
    {['social media', 'sleep', 'use before bedtime', 'sleep quality'].map((step, i) => (
      <li key={step} className={`voice-${i} border-l-[5px] border-ink py-1.5 pl-3`}>
        {step}
      </li>
    ))}
  </ol>,
  <ul key="check" lang="en" className="grid gap-4">
    {Object.values(rubric).map(({ name }) => (
      <li key={name}>
        <span className="font-semibold">{name}</span>
        <span className="mt-1.5 flex gap-2" aria-hidden="true">
          {[1, 2, 3, 4].map((n) => (
            <i key={n} className={`size-5 rounded-full ${n < 4 ? 'bg-ink' : 'bg-line'}`} />
          ))}
        </span>
      </li>
    ))}
  </ul>,
  <p key="save" lang="en" className="voice-3 font-head text-[1.7rem] leading-[1.16]">
    <span className="mark">{example.question}</span>
  </p>,
];
const jobTones = ['tone-sky', 'tone-coral', 'tone-green', 'tone-ink'];

export default function Landing() {
  const l = t.landing;
  return (
    <>
      <div data-band="yellow" className="hero tone-yellow">
        <div className="page hero-in">
          <h1>
            {l.title.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </h1>
          <p className="band-lead">{l.lead}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-1">
            <Link href={LESSON} className="btn max-sm:w-full">
              <Peek />
              {l.start}
            </Link>
            <a href="#ask" className="link text-ink">
              {l.try}
            </a>
            <AccountLink plain />
          </div>
        </div>
        <div className="hero-art">
          <ClassScene />
        </div>
      </div>

      <section id="ask" aria-labelledby="ask-title" className="page pt-16 pb-24 lg:pt-24">
        <h2 id="ask-title" className="section-title">
          {l.demoTitle}
        </h2>
        <p className="mt-3 max-w-[58ch] text-lg">{l.demoText}</p>
        <div className="mt-8">
          <LandingDemo />
        </div>
      </section>

      <section aria-labelledby="shelf" className="bg-mint">
        <div className="page pt-16 pb-14 lg:pt-24 lg:pb-20">
          <h2 id="shelf" className="section-title">
            {l.shelfTitle}
          </h2>
          <p className="mt-3 mb-10 text-lg">{l.shelfText}</p>
          <Shelf items={milestones} />
        </div>
      </section>

      <section aria-labelledby="jobs">
        <h2 id="jobs" className="section-title page pt-16 pb-9 lg:pt-24">
          {l.loopLabel}
        </h2>
        <ol className="jobs">
          {l.loop.map(({ name, text }, i) => (
            <li key={name} className={jobTones[i]}>
              <div>
                <h3 lang="en" className="voice-3 text-5xl leading-none">
                  {name}
                </h3>
                <p className="mt-3 text-xl">{text}</p>
              </div>
              <div className="slip cut">{slips[i]}</div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="close" className="tone-yellow close">
        <div className="page">
          <h2 id="close" className="section-title">
            {l.closeTitle}
          </h2>
          <p className="band-lead">{l.closeText}</p>
          <Link href={LESSON} className="btn mt-7 max-sm:w-full">
            <Peek />
            {l.closeAction}
          </Link>
        </div>
        <Trio />
      </section>
    </>
  );
}
