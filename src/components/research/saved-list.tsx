'use client';

import Link from 'next/link';
import { useState } from 'react';
import { arts, Cover, toneOf } from '@/components/art/cover';
import { recordUrl } from '@/components/lesson/save-box';
import { StillAsking } from '@/components/ui/still-asking';
import { Opens } from '@/components/ui/turn';
import { t } from '@/i18n/vi';
import { showDate } from '@/lib/profile';
import { titleOf } from '@/lib/sheet';
import { listSaved } from '@/lib/storage';

export function SavedList() {
  const m = t.myResearch;
  const [{ records, damaged, blocked }] = useState(listSaved);
  return (
    <div>
      {blocked && (
        <p role="alert" className="flex max-w-[66ch] gap-3">
          <StillAsking />
          {m.blocked}
        </p>
      )}
      {damaged > 0 && (
        <p className="mb-6 flex max-w-[66ch] gap-3">
          <StillAsking />
          {m.damaged(damaged)}
        </p>
      )}
      {!blocked && records.length === 0 && (
        <div className="panel cut tone-yellow">
          <h2 className="section-title">{m.emptyTitle}</h2>
          <p className="mt-3 text-lg">{m.emptyText}</p>
          <Link href="/milestones/question-builder/" className="btn mt-6 max-sm:w-full">
            {m.emptyAction}
          </Link>
        </div>
      )}
      <ul className="desk-books">
        {records.map((r) => (
          <li key={r.id}>
            <Link href={recordUrl(r.id)} className="book">
              <Opens name={r.id}>
                <Cover tone={toneOf(r.id)} art={arts[r.kind]}>
                  <h2 lang={titleOf(r).lang} className="voice-3 plate-question">
                    {titleOf(r).text}
                  </h2>
                  <p lang="en" className="plate-line">
                    {t.works[r.kind].name}
                  </p>
                </Cover>
              </Opens>
            </Link>
            <p className="mt-3">{m.updated(showDate(r.updatedAt))}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
