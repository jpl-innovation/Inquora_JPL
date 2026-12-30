import type { StepId } from '../lib/types.ts';
import { projectTools as viProjectTools } from './simulations.ts';

export { exercises, missionSkills } from './simulations.ts';
export type { Skill } from './simulations.ts';

const texts: Partial<Record<StepId, string>> = {
  'read-report': 'See what each part of a sample report does.',
  ask: 'Go from a topic, to a problem, to a question you can answer.',
  literature: 'Put studies side by side to find the research gap.',
  method: 'Choose your method, participants, tools and steps.',
  data: 'Enter your numbers and look for trends in the charts.',
  write: 'Write a report from the work you have done.',
  'read-poster': 'See what each area of a sample poster does.',
  findings: 'Choose and order the three to five most important findings.',
  chart: 'Turn your numbers into a chart that is easy to read.',
  design: 'Drag and drop blocks into a poster, then print it.',
  present: 'Practise answering common questions from the audience.',
};

export const projectTools: typeof viProjectTools = viProjectTools.map((tool) => ({ ...tool, text: texts[tool.step]! }));
