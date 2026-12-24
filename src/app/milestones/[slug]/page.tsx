import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { ComponentType } from 'react';
import { CitationLesson } from '@/components/citation-clinic/citation-lesson';
import { EvidenceLesson } from '@/components/evidence-challenge/evidence-lesson';
import { BriefLesson } from '@/components/knowledge-brief/brief-lesson';
import { QuestionLesson } from '@/components/lesson/question-lesson';
import { PosterPath } from '@/components/project/poster-path';
import { ReportPath } from '@/components/project/report-path';
import { SourceLesson } from '@/components/source-detective/source-lesson';
import { InBrowser } from '@/components/ui/browser';
import { looks } from '@/components/ui/shelf';
import { milestones, stageTwo } from '@/content/milestones';
import type { MilestoneSlug } from '@/lib/types';

const all = [...milestones, ...stageTwo];
const lessons: Record<MilestoneSlug, ComponentType> = {
  'question-builder': QuestionLesson,
  'source-detective': SourceLesson,
  'evidence-challenge': EvidenceLesson,
  'citation-clinic': CitationLesson,
  'knowledge-brief': BriefLesson,
  'research-report': ReportPath,
  'research-poster': PosterPath,
};

export const dynamicParams = false;
export const generateStaticParams = () => all.map(({ slug }) => ({ slug }));

const find = async (params: PageProps<'/milestones/[slug]'>['params']) => {
  const { slug } = await params;
  return all.find((m) => m.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<'/milestones/[slug]'>): Promise<Metadata> {
  const { title, skill } = await find(params);
  return { title, description: skill };
}

export default async function MilestonePage({ params }: PageProps<'/milestones/[slug]'>) {
  const { slug } = await find(params);
  const Lesson = lessons[slug];
  return (
    <InBrowser tone={looks[slug]!.tone}>
      <Lesson />
    </InBrowser>
  );
}
