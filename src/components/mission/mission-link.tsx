import Link from 'next/link';
import { t } from '#words';
import type { MissionId } from '@/lib/missions/ids';

/** From a lesson or a step of a pathway to the mission that practises it on a real paper. */
export function MissionLink({ id, className = 'mt-14' }: { id: MissionId; className?: string }) {
  const m = t.mission;
  return (
    <section aria-label={m.practise} className={`no-print panel cut tone-sky ${className}`}>
      <h2 className="voice-3 text-3xl leading-tight">
        {m.practise}: <span lang="en">{t.works[id].name}</span>
      </h2>
      <p className="mt-2 max-w-[66ch]">
        {t.works[id].lead} {m.optional}
      </p>
      <Link href={`/simulation/${id}/`} className="btn mt-5 max-sm:w-full">
        {m.start}
      </Link>
    </section>
  );
}
