import type { Metadata } from 'next';
import Link from 'next/link';
import { Cover } from '@/components/art/cover';
import { ExerciseDone } from '@/components/question-builder/exercise-done';
import { Band } from '@/components/ui/band';
import { t } from '@/i18n/vi';

export const metadata: Metadata = { title: t.simulationList.title };

const TREE = '/simulation/topic-tree/';

export default function Simulations() {
  const s = t.simulationList;
  return (
    <>
      <Band tone="green">
        <h1 lang="en">{s.title}</h1>
        <p className="band-lead">{s.lead}</p>
      </Band>
      <section aria-labelledby="topic-tree" className="page now">
        <Link href={TREE} tabIndex={-1} aria-hidden="true" className="book now-book">
          <Cover tone="coral" art="tree">
            <span lang="en" className="voice-3 plate-title">
              Topic Narrowing Tree
            </span>
            <span className="plate-line">{t.open}</span>
          </Cover>
        </Link>
        <div className="min-w-0">
          <h2 id="topic-tree" lang="en" className="section-title">
            Topic Narrowing Tree
          </h2>
          <p className="mt-4 max-w-[44ch] text-xl">{s.topicTree}</p>
          <ExerciseDone />
          <Link href={TREE} className="btn mt-6 max-sm:w-full">
            {s.open}
          </Link>
          <p className="mt-10 max-w-[44ch] text-soft">{s.soonText}</p>
        </div>
      </section>
    </>
  );
}
