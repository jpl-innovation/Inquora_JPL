import type { Metadata } from 'next';
import Link from 'next/link';
import { Agora } from '@/components/art/cover-art';
import { Band } from '@/components/ui/band';
import { t } from '@/i18n/vi';

export const metadata: Metadata = { title: t.community.title };

export default function Community() {
  const c = t.community;
  return (
    <Band tone="coral" tall art={<Agora />}>
      <h1 lang="en">{c.title}</h1>
      <p className="band-lead">{c.lead}</p>
      <p className="mt-4 max-w-[52ch]">
        <strong lang="en" className="font-semibold">
          {t.soon}.
        </strong>{' '}
        {c.text}
      </p>
      <Link href="/milestones/question-builder/" className="btn mt-8 max-sm:w-full">
        {c.action}
      </Link>
    </Band>
  );
}
