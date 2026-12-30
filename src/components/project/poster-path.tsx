'use client';

import { poster } from '#content/stage-two/sample';
import { t } from '#words';
import { Explorer } from './explorer';
import { PathFrame, type ToolProps } from './path-frame';
import { ChartBuilder, Design, Findings, Present } from './poster-steps';
import { SampleChart } from './sample-chart';
import { PosterNotes } from './sheets';

const Read = (props: ToolProps) => (
  <>
    <Explorer {...props} parts={poster.areas} prefix="saw" note={t.project.samplePoster} layout="as-poster" extra={{ results: <SampleChart kind="groups" /> }} />
    <PosterNotes {...props} />
  </>
);

export const PosterPath = () => (
  <PathFrame slug="research-poster" name="Research Poster" tone="yellow" tools={{ 'read-poster': Read, findings: Findings, chart: ChartBuilder, design: Design, present: Present }} />
);
