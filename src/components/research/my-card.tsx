'use client';

import Link from 'next/link';
import { NextLesson } from '@/components/lesson/stage-progress';
import { Face } from '@/components/ui/face';
import { useAnswer } from '@/components/ui/permission';
import { t } from '#words';
import { OPEN } from '@/lib/forum';
import { isMission, MISSIONS } from '@/lib/missions/ids';
import { listSaved, readFeedback, readLesson, readLink, readMe, SLUGS } from '@/lib/storage';

/** The student at the top of their own research: who they are here, the lesson to open next, and how far they got. */
export function MyCard() {
  const s = t.settings;
  const m = t.myResearch;
  const me = readMe();
  const { records } = listSaved();
  const kept = useAnswer() !== 'no'; // else the page already says that it goes with the tab
  const counts = {
    lessons: SLUGS.filter((slug) => readLesson(slug).completedAt !== null).length,
    missions: new Set(records.filter((r) => isMission(r.kind)).map((r) => r.kind)).size,
    saved: records.length,
    feedback: records.reduce((sum, r) => sum + readFeedback(r.id).length, 0),
  };
  const of: Partial<typeof counts> = { lessons: SLUGS.length, missions: MISSIONS.length };
  const some = (Object.keys(counts) as (keyof typeof counts)[]).filter((id) => counts[id] > 0);
  return (
    <section aria-label={s.card} className="my-card mb-16">
      <Face hair={me.hair} shirt={me.shirt} />
      <h2 className="section-title wrap-anywhere">{records.length ? me.name || s.noName : m.none(me.name)}</h2>
      <div className="my-rest">
        {!records.length && <p className="mb-5 max-w-[54ch] text-lg">{m.emptyText}</p>}
        <NextLesson className="mb-3" />
        <p className="flex flex-wrap items-center gap-x-7">
          <Link href="/settings/" className="link">
            {s.open}
          </Link>
          {OPEN && readLink()?.signedIn && (
            <Link href="/community/?who=me" className="link">
              {t.forum.mine}
            </Link>
          )}
          {!readLink()?.signedIn && (
            <span>
              {records.length > 0 && kept && `${m.onlyHere} `}
              <Link href="/settings/#account" className="link inline">
                {t.account.open}
              </Link>
            </span>
          )}
        </p>
      </div>
      {some.length > 0 && (
        <dl>
          {some.map((id) => (
            <div key={id}>
              <dt className="text-base">{s.counts[id]}</dt>
              <dd className="voice-3 font-head text-6xl leading-none">
                {counts[id]}
                {of[id] && `/${of[id]}`}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
