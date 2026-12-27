import type { Milestone, MilestoneSlug } from '../lib/types.ts';
import { milestones as viMilestones, stageTwo as viStageTwo } from './milestones.ts';

const skills: Partial<Record<MilestoneSlug, string>> = {
  'question-builder': 'Spot a problem, narrow your topic and build a clear research question.',
  'source-detective': 'Find sources and judge how reliable and relevant they are.',
  'evidence-challenge': 'Tell claims from evidence, and use data to make well-supported points.',
  'citation-clinic': 'Cite sources, paraphrase information and use materials ethically.',
  'knowledge-brief': 'Bring together information from several sources and explain it clearly.',
  'research-report': 'Read a sample report, then do your own research and write your report.',
  'research-poster': 'Choose your main results, design a poster and practise answering questions.',
};

const english = (list: Milestone[]): Milestone[] => list.map((m) => ({ ...m, skill: skills[m.slug]! }));

export const milestones = english(viMilestones);
export const stageTwo = english(viStageTwo);
