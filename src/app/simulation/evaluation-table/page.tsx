import type { Metadata } from 'next';
import { SourceExercise } from '@/components/source-detective/source-exercise';
import { InBrowser } from '@/components/ui/browser';

export const metadata: Metadata = { title: 'Interactive Evaluation Table' };

export default function EvaluationTablePage() {
  return (
    <InBrowser tone="green">
      <SourceExercise />
    </InBrowser>
  );
}
