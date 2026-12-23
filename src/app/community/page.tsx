import type { Metadata } from 'next';
import Link from 'next/link';
import { t } from '@/i18n/vi';

export const metadata: Metadata = { title: t.community.title };

export default function Community() {
  const c = t.community;
  return (
    <div className="page pt-8 pb-16">
      <p lang="en" className="text-soft">
        {t.soon}
      </p>
      <h1 lang="en" className="text-[clamp(1.85rem,1.4rem+1.9vw,2.75rem)]">
        {c.title}
      </h1>
      <p className="mt-4 max-w-[52ch] text-lg">{c.lead}</p>
      <p className="mt-3 max-w-[62ch]">{c.text}</p>
      <Link href="/milestones/question-builder/" className="btn btn-quiet mt-8">
        {c.action}
      </Link>
    </div>
  );
}
