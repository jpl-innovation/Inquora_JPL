import type { Metadata } from 'next';
import { BriefExercise } from '@/components/knowledge-brief/brief-lesson';
import { InBrowser } from '@/components/ui/browser';

export const metadata: Metadata = { title: 'Knowledge Brief Editor' };

export default function BriefEditorPage() {
  return (
    <InBrowser tone="green">
      <BriefExercise />
    </InBrowser>
  );
}
