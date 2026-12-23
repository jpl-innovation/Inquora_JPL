import type { Metadata } from 'next';
import { SavedList } from '@/components/research/saved-list';
import { InBrowser } from '@/components/ui/browser';
import { t } from '@/i18n/vi';

export const metadata: Metadata = { title: t.myResearch.title };

export default function MyResearch() {
  const m = t.myResearch;
  return (
    <div className="page pt-8 pb-16">
      <h1 lang="en" className="text-[clamp(1.85rem,1.4rem+1.9vw,2.75rem)]">
        {m.title}
      </h1>
      <p className="mt-2 max-w-[66ch]">{m.lead}</p>
      <InBrowser>
        <SavedList />
      </InBrowser>
      <p className="mt-12 max-w-[72ch] border-t-[1.5px] border-line pt-5">{m.privacy}</p>
    </div>
  );
}
