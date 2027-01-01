import { marked, type Piece } from '../../lib/question.ts';
import type { Asks } from '../../lib/types.ts';

export type CaseParts = { issue: boolean; population: boolean; context: boolean };

/** Minh's question, with each part either still vague or made specific. */
export function caseQuestion({ issue, population, context }: CaseParts): { en: Piece[]; vi: Piece[]; asks: Asks; axes: [string, string] } {
  return {
    en: marked(
      (issue ? 'How is social media use before bedtime related to sleep quality among ' : 'Is {social media} {bad} for ') +
        (population ? 'Grade\u00a010 students' : '{students}') +
        (context ? ' during exam weeks?' : '?'),
    ),
    vi: marked(
      (issue ? 'Việc sử dụng mạng xã hội trước khi ngủ có mối liên hệ như thế nào với chất lượng giấc ngủ của ' : '{Mạng xã hội} có {hại} cho ') +
        (population ? 'học sinh lớp\u00a010' : '{học sinh}') +
        (context ? ' trong tuần thi' : '') +
        (issue ? '?' : ' không?'),
    ),
    asks: [issue ? null : 'Khía cạnh nào?', issue ? null : 'Hại thế nào?', population ? null : 'Học sinh nào?', context ? null : 'Khi nào?'],
    axes: ['sử dụng mạng xã hội trước khi ngủ', 'chất lượng giấc ngủ'],
  };
}
