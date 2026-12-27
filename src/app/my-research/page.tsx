import type { Metadata } from 'next';
import { Pile } from '@/components/art/cover-art';
import { MyCard } from '@/components/research/my-card';
import { SavedList } from '@/components/research/saved-list';
import { Band } from '@/components/ui/band';
import { InBrowser } from '@/components/ui/browser';
import { t } from '#words';

export const metadata: Metadata = { title: t.myResearch.title };

export default function MyResearch() {
  const m = t.myResearch;
  return (
    <>
      <Band tone="mint" art={<Pile className="pile" />}>
        <h1 lang="en">{m.title}</h1>
        <p className="band-lead">{m.lead}</p>
      </Band>
      <div className="page grid grid-cols-1 gap-x-14 gap-y-12 pt-12 pb-20 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <InBrowser>
          <div>
            <MyCard />
            <SavedList />
          </div>
        </InBrowser>
        <p>{m.privacy}</p>
      </div>
    </>
  );
}
