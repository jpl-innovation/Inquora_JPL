import type { Metadata } from 'next';
import { EvidenceExercise } from '@/components/evidence-challenge/evidence-lesson';
import { InBrowser } from '@/components/ui/browser';

export const metadata: Metadata = { title: 'Claim & Evidence Workspace' };

export default function EvidenceWorkspacePage() {
  return (
    <InBrowser tone="green">
      <EvidenceExercise />
    </InBrowser>
  );
}
