'use client';

import Link from 'next/link';
import { useState } from 'react';
import { profileUrl } from '@/components/question-builder/save-box';
import { StillAsking } from '@/components/ui/still-asking';
import { t } from '@/i18n/vi';
import { showDate } from '@/lib/profile';
import { listSaved } from '@/lib/storage';

export function SavedList() {
  const m = t.myResearch;
  const [{ records, damaged, blocked }] = useState(listSaved);
  return (
    <div className="mt-8">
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
        <div className="border-t-[3px] border-line pt-6">
          <h2 className="voice-0 text-4xl">{m.emptyTitle}</h2>
          <p className="mt-2">{m.emptyText}</p>
          <Link href="/milestones/question-builder/" className="btn mt-6 max-sm:w-full">
            {m.emptyAction}
          </Link>
        </div>
      )}
      <ul>
        {records.map((r) => (
          <li key={r.id} className="border-t-[3px] border-ink py-5">
            <p className="flex flex-wrap gap-x-6 text-base text-soft">
              <span lang="en">{m.kind}</span>
              <span>{m.updated(showDate(r.updatedAt))}</span>
            </p>
            <h2 lang={r.lang} className="voice-3 mt-1 max-w-[30em] text-3xl leading-tight wrap-anywhere">
              <Link href={profileUrl(r.id)} className="underline decoration-line decoration-2 underline-offset-[6px] hover:decoration-ink">
                {r.question}
              </Link>
            </h2>
          </li>
        ))}
      </ul>
    </div>
  );
}
