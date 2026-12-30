'use client';

import { report } from '#content/stage-two/sample';
import { t } from '#words';
import { Explorer } from './explorer';
import { PathFrame, type ToolProps } from './path-frame';
import { Ask, Data, Literature, Method, Write } from './report-steps';
import { SampleChart } from './sample-chart';
import { ReportSheet } from './sheets';

const Read = (props: ToolProps) => (
  <>
    <Explorer
      {...props}
      parts={report.parts}
      prefix="seen"
      note={t.project.sampleReport}
      layout="as-report"
      head={
        <>
          <p className="voice-3 font-head text-[clamp(1.6rem,1.2rem+1.6vw,2.5rem)] leading-[1.14]">{report.title}</p>
          <p className="mt-2 mb-4 text-base text-soft">{report.byline}</p>
        </>
      }
      extra={{ results: <SampleChart kind="scatter" /> }}
    />
    <ReportSheet {...props} />
  </>
);

export const ReportPath = () => (
  <PathFrame slug="research-report" name="Research Report" tone="coral" tools={{ 'read-report': Read, ask: Ask, literature: Literature, method: Method, data: Data, write: Write }} />
);
