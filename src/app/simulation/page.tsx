import type { Metadata } from 'next';
import { SimulationLibrary } from '@/components/lesson/simulation-library';
import { Band } from '@/components/ui/band';
import { t } from '@/i18n/vi';

export const metadata: Metadata = { title: t.simulationList.title };

export default function Simulations() {
  const s = t.simulationList;
  return (
    <>
      <Band tone="green">
        <h1 lang="en">{s.title}</h1>
        <p className="band-lead">{s.lead}</p>
      </Band>
      <SimulationLibrary />
    </>
  );
}
