'use client';

import Link from 'next/link';
import { Face } from '@/components/ui/face';
import { t } from '#words';
import { isMission, MISSIONS } from '@/lib/missions/ids';
import { listSaved, readFeedback, readLesson, readLink, readMe, SLUGS } from '@/lib/storage';

/** The student at the top of their own research: who they are here, and how far they got. */
export function MyCard() {
  const s = t.settings;
  const me = readMe();
  const { records } = listSaved();
  const counts = {
    lessons: `${SLUGS.filter((slug) => readLesson(slug).completedAt !== null).length}/${SLUGS.length}`,
    missions: `${new Set(records.filter((r) => isMission(r.kind)).map((r) => r.kind)).size}/${MISSIONS.length}`,
    saved: records.length,
    feedback: records.reduce((sum, r) => sum + readFeedback(r.id).length, 0),
  };
  return (
    <section aria-label={s.card} className="my-card mb-14">
      <Face hair={me.hair} shirt={me.shirt} />
      <div className="min-w-0">
        <h2 className="voice-3 text-[clamp(1.9rem,1.4rem+2vw,3rem)] leading-[1.06] wrap-anywhere">{me.name || s.noName}</h2>
        <div className="mt-1 flex flex-wrap gap-x-7">
          <Link href="/settings/" className="link">
            {s.open}
          </Link>
          {!readLink()?.signedIn && (
            <Link href="/settings/#account" className="link">
              {t.account.open}
            </Link>
          )}
        </div>
      </div>
      <dl>
        {(Object.keys(counts) as (keyof typeof counts)[]).map((id) => (
          <div key={id}>
            <dt className="text-base">{s.counts[id]}</dt>
            <dd className="voice-3 font-head text-4xl leading-none">{counts[id]}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
