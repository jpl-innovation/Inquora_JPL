import type { Metadata } from 'next';
import { CitationExercise } from '@/components/citation-clinic/citation-lesson';
import { InBrowser } from '@/components/ui/browser';

export const metadata: Metadata = { title: 'Citation Builder' };

export default function CitationBuilderPage() {
  return (
    <InBrowser tone="green">
      <CitationExercise />
    </InBrowser>
  );
}
