import Link from 'next/link';
import { t } from '@/i18n/vi';

export default function NotFound() {
  const n = t.notFound;
  return (
    <div className="page pt-8 pb-16">
      <h1 className="text-4xl">{n.title}</h1>
      <p className="mt-3">{n.text}</p>
      <Link href="/" className="btn btn-quiet mt-8">
        {n.action}
      </Link>
    </div>
  );
}
