import type { NextConfig } from 'next';

// scripts/build.mjs builds the site once for each language. `next dev` shows Vietnamese, or English with SITE_LANGUAGE=en.
const folder = process.env.BASE_PATH ?? ''; // GitHub Pages serves the site from a folder named after the repo
const english = process.env.SITE_LANGUAGE === 'en';
const missions = ['question-mission', 'paper-detective', 'evidence-mission', 'citation-mission', 'brief-mission', 'report-explorer', 'question-lab', 'literature-studio', 'method-designer', 'data-lab', 'poster-explorer', 'findings-selector', 'chart-studio'];
const lessons = [...missions.map((id) => `missions/${id}`), 'paper', 'legal', 'milestones', 'simulations', 'question-builder/case-study', 'question-builder/lesson', 'question-builder/topics', 'question-builder/vague-words', 'source-detective/lesson', 'source-detective/sources', 'evidence-challenge/lesson', 'citation-clinic/lesson', 'knowledge-brief/lesson', 'stage-two/guide', 'stage-two/rubric', 'stage-two/sample'];

const nextConfig: NextConfig = {
  output: 'export', // plain files, so any free host can serve them
  basePath: `${folder}${english ? '/en' : ''}` || undefined,
  trailingSlash: true, // folder/index.html works on every static host
  env: { SITE_FOLDER: folder, SITE_LANGUAGE: english ? 'en' : 'vi', SITE_LANGUAGES: process.env.SITE_LANGUAGES ?? '1' },
  turbopack: {
    root: import.meta.dirname,
    rules: { '*.css': { loaders: ['./scripts/touch-styles.mjs', '@tailwindcss/turbopack'], as: '*.css' } },
    // The words of the language being built. Vietnamese is what package.json gives without this.
    resolveAlias: english ? { '#words': './src/i18n/en.ts', ...Object.fromEntries(lessons.map((name) => [`#content/${name}`, `./src/content/${name}.en.ts`])) } : {},
  },
};

export default nextConfig;
