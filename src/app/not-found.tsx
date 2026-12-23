import Link from 'next/link';
import { Trio } from '@/components/art/students';
import { Band } from '@/components/ui/band';
import { t } from '@/i18n/vi';

export default function NotFound() {
  const n = t.notFound;
  return (
    <Band tone="sky" tall art={<Trio className="stand" />}>
      <h1>{n.title}</h1>
      <p className="band-lead">{n.text}</p>
      <Link href="/" className="btn mt-8">
        {n.action}
      </Link>
    </Band>
  );
}
