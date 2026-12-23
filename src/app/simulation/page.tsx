import type { Metadata } from 'next';
import Link from 'next/link';
import { ExerciseDone } from '@/components/lesson/exercise-done';
import { Band } from '@/components/ui/band';
import { OpenBook } from '@/components/ui/open-book';
import { t } from '@/i18n/vi';

export const metadata: Metadata = { title: t.simulationList.title };

const exercises = [
  { id: 'topic-tree', tone: 'coral', art: 'tree' },
  { id: 'evaluation-table', tone: 'sky', art: 'table' },
] as const;

export default function Simulations() {
  const s = t.simulationList;
  return (
    <>
      <Band tone="green">
        <h1 lang="en">{s.title}</h1>
        <p className="band-lead">{s.lead}</p>
      </Band>
      <div className="page open-books">
        {exercises.map(({ id, tone, art }) => (
          <OpenBook key={id} href={`/simulation/${id}/`} id={id} tone={tone} art={art} title={s.exercises[id].name} text={s.exercises[id].text}>
            <ExerciseDone id={id} />
            <Link href={`/simulation/${id}/`} className="btn max-sm:w-full">
              {s.open}
              <span className="sr-only">: {s.exercises[id].name}</span>
            </Link>
          </OpenBook>
        ))}
        <p className="text-soft">{s.soonText}</p>
      </div>
    </>
  );
}
