import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Cover } from '@/components/art/cover';
import { QuestionLesson } from '@/components/lesson/question-lesson';
import { Band } from '@/components/ui/band';
import { SourceLesson } from '@/components/source-detective/source-lesson';
import { InBrowser } from '@/components/ui/browser';
import { looks } from '@/components/ui/shelf';
import { Opens } from '@/components/ui/turn';
import { milestones } from '@/content/milestones';
import { t } from '@/i18n/vi';

export const dynamicParams = false;
export const generateStaticParams = () => milestones.map(({ slug }) => ({ slug }));

const find = async (params: PageProps<'/milestones/[slug]'>['params']) => {
  const { slug } = await params;
  return milestones.find((m) => m.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: PageProps<'/milestones/[slug]'>): Promise<Metadata> {
  const { title, skill } = await find(params);
  return { title, description: skill };
}

export default async function MilestonePage({ params }: PageProps<'/milestones/[slug]'>) {
  const { slug, title, skill, exercise } = await find(params);
  if (slug === 'question-builder') {
    return (
      <InBrowser tone="yellow">
        <QuestionLesson />
      </InBrowser>
    );
  }
  if (slug === 'source-detective') {
    return (
      <InBrowser tone="green">
        <SourceLesson />
      </InBrowser>
    );
  }
  const m = t.milestoneSoon;
  return (
    <Band
      tone="mint"
      tall
      art={
        <Opens name={slug}>
          <Cover {...looks[slug]!}>
            <span lang="en" className="voice-3 plate-title">
              {title}
            </span>
            <span lang="en" className="plate-line">
              {t.soon}
            </span>
          </Cover>
        </Opens>
      }
    >
      <h1 lang="en">{title}</h1>
      <p className="band-lead">{m.text}</p>
      <p className="mt-2 max-w-[34em] text-xl font-semibold">{skill}</p>
      <p className="mt-4">{m.exercise(exercise)}</p>
      <Link href="/home/" transitionTypes={['back']} className="btn mt-8">
        {m.back}
      </Link>
    </Band>
  );
}
