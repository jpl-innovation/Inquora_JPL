import type { Metadata } from 'next';
import { Mission } from '@/components/mission/mission';
import { InBrowser } from '@/components/ui/browser';
import { t } from '#words';
import { MISSIONS, type MissionId } from '@/lib/missions/ids';

type Props = { params: Promise<{ mission: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => MISSIONS.map((mission) => ({ mission }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: t.works[(await params).mission as MissionId].name };
}

export default async function MissionPage({ params }: Props) {
  const id = (await params).mission as MissionId;
  return (
    <InBrowser tone="green">
      <Mission key={id} id={id} />
    </InBrowser>
  );
}
