import type { Metadata } from 'next';
import { Legal } from '@/components/ui/legal';
import { legal } from '#content/legal';

export const metadata: Metadata = { title: legal.terms.title, description: legal.terms.lead };

export default function Page() {
  return <Legal id="terms" />;
}
