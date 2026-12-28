import type { Metadata } from 'next';
import { ReportForm } from '@/components/report/report-form';
import { Band } from '@/components/ui/band';
import { InBrowser } from '@/components/ui/browser';
import { t } from '#words';

export const metadata: Metadata = { title: t.report.title, description: t.report.lead };

export default function Page() {
  return (
    <>
      <Band tone="coral">
        <h1>{t.report.title}</h1>
        <p className="band-lead">{t.report.lead}</p>
      </Band>
      <div className="page pt-10 pb-20">
        <InBrowser>
          <ReportForm />
        </InBrowser>
      </div>
    </>
  );
}
