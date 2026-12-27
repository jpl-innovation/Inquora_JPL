import type { Metadata } from 'next';
import { Settings } from '@/components/settings/settings';
import { Band } from '@/components/ui/band';
import { InBrowser } from '@/components/ui/browser';
import { Face } from '@/components/ui/face';
import { t } from '#words';

const people = [['linh', 'coral'], ['khoi', 'sky'], ['an', 'yellow']] as const;
export const metadata: Metadata = { title: t.settings.title };

export default function SettingsPage() {
  return (
    <>
      <Band tone="mint" art={<div className="faces">{people.map(([hair, shirt]) => <Face key={hair} hair={hair} shirt={shirt} />)}</div>}>
        <h1>{t.settings.title}</h1>
        <p className="band-lead">{t.settings.lead}</p>
      </Band>
      <div className="page pt-12 pb-20">
        <InBrowser>
          <Settings />
        </InBrowser>
      </div>
    </>
  );
}
