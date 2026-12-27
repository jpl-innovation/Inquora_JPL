import type { Metadata } from 'next';
import { Settings } from '@/components/settings/settings';
import { Band } from '@/components/ui/band';
import { InBrowser } from '@/components/ui/browser';
import { t } from '#words';

export const metadata: Metadata = { title: t.settings.title };

export default function SettingsPage() {
  return (
    <>
      <Band tone="mint">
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
