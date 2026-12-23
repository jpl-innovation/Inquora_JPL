import { rubric, scoreNames } from '../content/question-builder/lesson.ts';
import { rubric as sourceRubric } from '../content/source-detective/lesson.ts';
import { CRAAP, craap, question, sources } from '../content/source-detective/sources.ts';
import { showPath } from './profile.ts';
import type { InquiryProfile, QuestionDraft, Rubric, Score, SourceDraft } from './types.ts';

const or = (text: string) => text.trim() || '(chưa viết)';
const rubricText = <C extends string>(rubric: Rubric<C>) =>
  [
    'Rubric:',
    ...(Object.keys(rubric) as C[]).map((c) =>
      [`${rubric[c].name} (${rubric[c].meaning})`, ...([1, 2, 3, 4] as Score[]).map((n) => `  ${n} ${scoreNames[n].en}: ${rubric[c].levels[n]}`)].join('\n'),
    ),
  ].join('\n');

/** The text a student copies into an AI chat of their choice. Nothing is sent from here. */
export function aiPrompt(draft: QuestionDraft): string {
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
    rubricText(rubric),
    [
      'Hãy làm đúng ba việc:',
      '1. Với mỗi tiêu chí, nói câu hỏi của mình đang ở mức nào và trích đúng những chữ khiến bạn nghĩ vậy.',
      '2. Đề xuất một chỗ sửa cụ thể, chỉ một chỗ quan trọng nhất. Đừng viết lại cả câu hỏi thay mình.',
      '3. Đặt cho mình một câu hỏi để mình tự nghĩ tiếp.',
    ].join('\n'),
  ].join('\n\n');
}

/** The same for two sources. It gives the AI the lines the student read, so it has something to check against. */
export function aiSourcePrompt(draft: SourceDraft): string {
  const name = (id: SourceDraft['picked'][number]) => `Nguồn ${'AB'[draft.picked.indexOf(id)]}`;
  return [
    'Bạn là người góp ý cho một học sinh THPT ở Việt Nam đang tập đánh giá nguồn tài liệu bằng CRAAP Test. Hãy trả lời bằng tiếng Việt đơn giản, giữ các thuật ngữ tiếng Anh.',
    `Câu hỏi nghiên cứu: ${question.en}`,
    'Các nguồn dưới đây là nguồn giả định để luyện tập. Đừng đi tìm chúng trên mạng.',
    ...draft.picked.map((id) =>
      [
        `${name(id)}: ${sources[id].title} (${sources[id].kind}, ${sources[id].publisher}, ${sources[id].year})`,
        ...CRAAP.map((c) => `- ${craap[c].name}: ${sources[id].clues[c].text} Mình chấm: ${draft.ratings[id]?.[c] ?? '(chưa chấm)'}/4`),
      ].join('\n'),
    ),
    [
      'Bài của mình:',
      `- Mình chọn: ${draft.chosen ? name(draft.chosen) : '(chưa chọn)'}`,
      `- Vì sao chọn: ${or(draft.why)}`,
      `- Vì sao không chọn nguồn kia: ${or(draft.doubt)}`,
      `- Nguồn mình chọn còn thiếu: ${or(draft.tradeOff)}`,
    ].join('\n'),
    rubricText(sourceRubric),
    [
      'Hãy làm đúng ba việc:',
      '1. Với mỗi tiêu chí trong rubric, nói bài của mình đang ở mức nào và trích đúng những chữ khiến bạn nghĩ vậy.',
      '2. Chỉ ra một chi tiết quan trọng trong hai nguồn mà mình đã bỏ qua. Chỉ một chi tiết, đừng viết lại lời giải thích thay mình.',
      '3. Đặt cho mình một câu hỏi để mình tự nghĩ tiếp.',
    ].join('\n'),
  ].join('\n\n');
}
