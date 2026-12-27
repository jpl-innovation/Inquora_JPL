import { caseQuestion as viCaseQuestion, type CaseParts } from './case-study.ts';

export type { CaseParts } from './case-study.ts';

/** Minh's question, with each part either still vague or made specific. */
export function caseQuestion(parts: CaseParts): ReturnType<typeof viCaseQuestion> {
  const { issue, population, context } = parts;
  return {
    ...viCaseQuestion(parts),
    asks: [issue ? null : 'Which aspect of social media?', issue ? null : 'In what way?', population ? null : 'Which students?', context ? null : 'When?'],
    axes: ['social media use before bedtime', 'sleep quality'],
  };
}
