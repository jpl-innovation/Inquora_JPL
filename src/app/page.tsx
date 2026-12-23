import Link from 'next/link';
import { LandingDemo } from '@/components/question-builder/landing-demo';
import { t } from '@/i18n/vi';

export default function Landing() {
  const l = t.landing;
  return (
    <div className="page pt-4 pb-14">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
        <h1 className="max-w-[25em] flex-1 basis-[22rem] text-[clamp(1.45rem,1.2rem+1.1vw,1.9rem)] max-sm:basis-full">{l.promise}</h1>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 max-sm:w-full">
          <Link href="/milestones/question-builder/" className="btn max-sm:w-full">
            {l.start}
          </Link>
          <p className="text-base text-soft">{l.noAccount}</p>
        </div>
      </div>
      <div className="mt-5">
        <LandingDemo />
      </div>
      <h2 className="sr-only">{l.loopLabel}</h2>
      <ol className="mt-14 md:flex">
        {l.loop.map(({ name, text }, i) => (
          <li key={name} className="flex-1 max-md:grid max-md:grid-cols-[7rem_1fr] max-md:items-baseline max-md:border-t-[1.5px] max-md:border-line max-md:py-3">
            <span lang="en" className={`voice-${i} block font-head text-[1.7rem] leading-tight md:border-b-[3px] md:border-ink md:pb-2`}>
              {name}
            </span>
            <span className="block md:pt-2.5 md:pr-5">{text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
