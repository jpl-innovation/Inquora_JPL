import type { Metadata } from 'next';
import Link from 'next/link';
import { ExerciseDone } from '@/components/question-builder/exercise-done';
import { t } from '@/i18n/vi';

export const metadata: Metadata = { title: t.simulationList.title };

export default function Simulations() {
  const s = t.simulationList;
  return (
    <div className="page pt-8 pb-16">
      <h1 lang="en" className="text-[clamp(1.85rem,1.4rem+1.9vw,2.75rem)]">
        {s.title}
      </h1>
      <p className="mt-2 max-w-[60ch]">{s.lead}</p>
      <section aria-labelledby="topic-tree" className="mt-8 border-t-[3px] border-ink pt-5">
        <h2 id="topic-tree" lang="en" className="voice-3 text-[clamp(2.2rem,1.6rem+2.6vw,3.4rem)] leading-none">
          Topic Narrowing Tree
        </h2>
        <p className="mt-4 max-w-[52ch] text-lg">{s.topicTree}</p>
        <ExerciseDone />
        <Link href="/simulation/topic-tree/" className="btn mt-6 max-sm:w-full">
          {s.open}
        </Link>
      </section>
      <p className="mt-12 max-w-[60ch] border-t-[1.5px] border-line pt-5">{s.soonText}</p>
    </div>
  );
}
