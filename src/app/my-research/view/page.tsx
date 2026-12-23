import type { Metadata } from 'next';
import { RecordView } from '@/components/research/record-view';
import { InBrowser } from '@/components/ui/browser';
import { t } from '@/i18n/vi';

export const metadata: Metadata = { title: t.myResearch.title };

export default function ViewPage() {
  return (
    <InBrowser tone="mint">
      <RecordView />
    </InBrowser>
  );
}
