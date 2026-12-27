import type { Metadata } from 'next';
import { SimulationLibrary } from '@/components/lesson/simulation-library';
import { Fan } from '@/components/art/cover';
import { Band } from '@/components/ui/band';
import { t } from '#words';

export const metadata: Metadata = { title: t.simulationList.title };

export default function Simulations() {
  const s = t.simulationList;
  return (
    <>
      <Band tone="green" art={<Fan covers={[['sky', 'tree'], ['coral', 'evidence'], ['yellow', 'ask']]} />}>
        <h1 lang="en">{s.title}</h1>
        <p className="band-lead">{s.lead}</p>
      </Band>
      <SimulationLibrary />
    </>
  );
}
