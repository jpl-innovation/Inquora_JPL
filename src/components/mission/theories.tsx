import { theory as question } from '@/components/lesson/reading';
import { theories } from '@/components/project/path-frame';
import { theory as source } from '@/components/source-detective/reading';
import type { Theory } from '@/components/ui/theory-book';
import { theoryOf } from '@/components/worksheet/reading';
import { lesson as citation } from '#content/citation-clinic/lesson';
import { lesson as evidence } from '#content/evidence-challenge/lesson';
import { lesson as brief } from '#content/knowledge-brief/lesson';
import type { MilestoneSlug } from '@/lib/types';

/** What each mission lets the student look up: the ideas of its lesson. */
export const theoryFor: Record<MilestoneSlug, Theory> = {
  'question-builder': question, 'source-detective': source, 'evidence-challenge': theoryOf(evidence), 'citation-clinic': theoryOf(citation), 'knowledge-brief': theoryOf(brief), ...theories,
};
