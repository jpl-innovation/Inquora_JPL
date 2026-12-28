'use client';

import Link from 'next/link';
import { t } from '#words';
import { leaveFrom } from '@/lib/report';

/** To the report page, which then knows which page it is about. */
export function ReportLink({ className = 'link' }: { className?: string }) {
  return (
    <Link prefetch={false} href="/report/" className={className} onClick={leaveFrom}>
      {t.report.link}
    </Link>
  );
}
