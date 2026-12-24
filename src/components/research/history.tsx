'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FeedbackCard } from '@/components/community/feedback-card';
import { t } from '@/i18n/vi';
import { showDate } from '@/lib/profile';
import { readFeedback, readVersions, writeFeedback } from '@/lib/storage';
import type { SavedOutput } from '@/lib/types';

/** What friends said about a piece of work, and how it read before. */
export function History({ record }: { record: SavedOutput }) {
  const p = t.peer;
  const [feedback, setFeedback] = useState(() => readFeedback(record.id));
  const [versions] = useState(() => readVersions(record.id));
  function drop(at: number) {
    const rest = feedback.filter((_, i) => i !== at);
    if (writeFeedback(record.id, rest).ok) setFeedback(rest);
  }
  return (
    <>
      <section aria-labelledby="feedback" className="mt-16">
        <h2 id="feedback" className="section-title">
          {p.feedback}
        </h2>
        {feedback.length === 0 && <p className="mt-3">{p.feedbackNone}</p>}
        <ul className="mt-6 grid gap-4 empty:hidden lg:grid-cols-2">
          {feedback.map((one, i) => (
            <li key={one.at + i}>
              <FeedbackCard kind={record.kind} feedback={one} />
              <button type="button" className="link no-print" onClick={() => drop(i)}>
                {p.drop}
                <span className="sr-only">: {p.said(one.from, showDate(one.at))}</span>
              </button>
            </li>
          ))}
        </ul>
        <Link href={`/community/?work=${encodeURIComponent(record.id)}`} className="link no-print mt-2">
          {p.feedbackAsk}
        </Link>
      </section>
      {versions.length > 0 && (
        <section aria-labelledby="versions" className="no-print mt-14">
          <h2 id="versions" className="section-title">
            {p.versions}
          </h2>
          <p className="mt-3 max-w-[66ch]">{p.versionsText}</p>
          <ul className="mt-3">
            {versions.map(({ at, text }) => (
              <li key={at}>
                <details>
                  <summary className="link">{p.version(new Intl.DateTimeFormat('vi-VN', { dateStyle: 'long', timeStyle: 'short' }).format(new Date(at)))}</summary>
                  <p className="page-sheet mt-1 mb-4 whitespace-pre-line wrap-anywhere">{text}</p>
                </details>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
