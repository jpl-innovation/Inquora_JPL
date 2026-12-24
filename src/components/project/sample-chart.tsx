import { Chart } from '@/components/worksheet/chart';
import { sampleData, sampleNames } from '@/content/stage-two/sample';
import { groups, type Point } from '@/lib/data';

const bars = groups(sampleData.map(([x, y]) => ({ x: String(x), y: String(y) })));

/** The made-up numbers of the sample report and poster. */
export const SampleChart = ({ kind }: { kind: 'scatter' | 'groups' }) => (
  <div className="relative z-1 mt-4">{kind === 'scatter' ? <Chart points={sampleData.map(([x, y]): Point => [x, y])} {...sampleNames} /> : <Chart bars={bars} {...sampleNames} />}</div>
);
