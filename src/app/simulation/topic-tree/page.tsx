import type { Metadata } from 'next';
import { TopicTreeExercise } from '@/components/question-builder/topic-tree-exercise';
import { InBrowser } from '@/components/ui/browser';

export const metadata: Metadata = { title: 'Topic Narrowing Tree' };

export default function TopicTreePage() {
  return (
    <InBrowser tone="green">
      <TopicTreeExercise />
    </InBrowser>
  );
}
