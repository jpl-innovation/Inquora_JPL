import { rubric, scoreNames } from '../content/question-builder/lesson.ts';
import { criteria, showPath } from './profile.ts';
import type { InquiryProfile, QuestionDraft, Score } from './types.ts';

/** The text a student copies into an AI chat of their choice. Nothing is sent from here. */
export function aiPrompt(draft: QuestionDraft): string {
  const or = (text: string) => text.trim() || '(chưa viết)';
  const levels = ([1, 2, 3, 4] as Score[]);
  return [
    'Bạn là người góp ý cho một học sinh THPT ở Việt Nam đang tập viết research question. Hãy trả lời bằng tiếng Việt đơn giản, giữ các thuật ngữ tiếng Anh.',
    [
      'Bài của mình:',
      `- Các bước thu hẹp: ${draft.path.length ? showPath(draft.path as InquiryProfile['path']).join(' > ') : '(chưa chọn)'}`,
      `- Population: ${or(draft.population)}`,
      `- Context: ${or(draft.context)}`,
      `- Specific issue: ${or(draft.issue)}`,
      `- Research question: ${or(draft.question)}`,
    ].join('\n'),
    [
      'Rubric:',
      ...criteria.map((c) => [`${rubric[c].name} (${rubric[c].meaning})`, ...levels.map((n) => `  ${n} ${scoreNames[n].en}: ${rubric[c].levels[n]}`)].join('\n')),
    ].join('\n'),
    [
      'Hãy làm đúng ba việc:',
      '1. Với mỗi tiêu chí, nói câu hỏi của mình đang ở mức nào và trích đúng những chữ khiến bạn nghĩ vậy.',
      '2. Đề xuất một chỗ sửa cụ thể, chỉ một chỗ quan trọng nhất. Đừng viết lại cả câu hỏi thay mình.',
      '3. Đặt cho mình một câu hỏi để mình tự nghĩ tiếp.',
    ].join('\n'),
  ].join('\n\n');
}
