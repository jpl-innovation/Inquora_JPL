import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { QuestionLesson } from '@/components/lesson/question-lesson';
import { InBrowser } from '@/components/ui/browser';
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
      <InBrowser>
        <QuestionLesson />
      </InBrowser>
    );
  }
  const m = t.milestoneSoon;
  return (
    <div className="page pt-8 pb-16">
      <p lang="en" className="text-soft">
        {t.soon}
      </p>
      <h1 lang="en" className="voice-3 text-[clamp(2.4rem,1.6rem+3.4vw,4rem)] leading-none">
        {title}
      </h1>
      <p className="mt-6 max-w-[60ch]">{m.text}</p>
      <p className="max-w-[60ch] text-lg font-semibold">{skill}</p>
      <p className="mt-3">{m.exercise(exercise)}</p>
      <Link href="/home/" className="btn btn-quiet mt-8">
        {m.back}
      </Link>
    </div>
  );
}
