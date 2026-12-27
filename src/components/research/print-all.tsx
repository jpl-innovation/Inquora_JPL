'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Band } from '@/components/ui/band';
import { StillAsking } from '@/components/ui/still-asking';
import { t } from '#words';
import { showDate } from '@/lib/profile';
import { titleOf } from '@/lib/record';
import { listSaved } from '@/lib/storage';
import { RecordBody } from './record-view';

/** Every saved piece of work in one document. The browser turns it into a PDF. */
export function PrintAll() {
  const p = t.printAll;
  const [{ records, damaged, blocked }] = useState(listSaved);
  return (
    <div className="print-all">
      <Band tone="mint">
        <Link href="/my-research/" transitionTypes={['back']} className="link no-print">
          {t.profile.back}
        </Link>
        <h1>{p.title}</h1>
        <p className="mt-3">{p.made(showDate(new Date().toISOString()), records.length)}</p>
      </Band>
      <div className="page pt-8 pb-16">
        {(blocked || damaged > 0) && (
          <p role="alert" className="mb-6 flex max-w-[66ch] gap-3">
            <StillAsking />
            {blocked ? t.myResearch.blocked : t.myResearch.damaged(damaged)}
          </p>
        )}
        {records.length === 0 ? (
          !blocked && <p>{p.none}</p>
        ) : (
          <>
            <div className="no-print mb-12">
              <button type="button" className="btn max-sm:w-full" onClick={() => window.print()}>
                {p.print}
              </button>
              <p className="mt-3 max-w-[66ch]">{p.how}</p>
            </div>
            <h2 className="section-title">{p.contents}</h2>
            <ol className="mt-4 grid list-decimal gap-2 pl-6">
              {records.map((r) => (
                <li key={r.id} className="wrap-anywhere">
                  <a href={`#${r.id}`} className="link">
                    <span lang="en">{t.works[r.kind].name}</span>
                  </a>
                  <span lang={titleOf(r).lang} className="block">
                    {titleOf(r).text}
                  </span>
                </li>
              ))}
            </ol>
            {records.map((r) => (
              <article key={r.id} id={r.id} aria-labelledby={`${r.id}-name`} className="print-piece">
                <h2 id={`${r.id}-name`} lang="en" className="section-title">
                  {t.works[r.kind].name}
                </h2>
                <p className="mt-2">{showDate(r.updatedAt)}</p>
                <RecordBody record={r} />
              </article>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
