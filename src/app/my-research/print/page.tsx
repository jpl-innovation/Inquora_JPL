import type { Metadata } from 'next';
import { PrintAll } from '@/components/research/print-all';
import { InBrowser } from '@/components/ui/browser';
import { t } from '#words';

export const metadata: Metadata = { title: t.printAll.title };

export default function PrintPage() {
  return (
    <InBrowser tone="mint">
      <PrintAll />
    </InBrowser>
  );
}
