import type { QuestionCriterion, Rubric, Score } from '../../lib/types.ts';
import type { Word } from '../lesson-type.ts';

export const example = {
  topic: 'Social media',
  problem: 'Chưa rõ việc dùng mạng xã hội trước khi ngủ liên quan thế nào đến giấc ngủ của học sinh THPT.',
  question: 'How is social media use before bedtime related to sleep quality among high school students?',
  questionVi: 'Việc dùng mạng xã hội trước khi ngủ liên quan thế nào đến chất lượng giấc ngủ của học sinh THPT?',
};

export const goals = [
  'Phân biệt topic (chủ đề), research problem (vấn đề nghiên cứu) và Research Question (câu hỏi nghiên cứu)',
  'Thu hẹp một chủ đề theo population, context và specific issue',
  'Tự viết một Research Question mà bạn có thể trả lời',
];

/** The explanation that opens the reading, before the ideas one by one. */
export const opening = {
  text: [
    'Trong nghiên cứu, một ý tưởng ban đầu thường cần trải qua nhiều bước phát triển trước khi trở thành một câu hỏi cụ thể. Ở bài học này, bạn sẽ tìm hiểu cách chuyển từ một chủ đề rộng, nhận diện vấn đề đáng quan tâm và xây dựng Research Question (câu hỏi nghiên cứu).',
    'Hãy bắt đầu với một chủ đề quen thuộc: social media (mạng xã hội).',
    'Đây là một Research Topic (chủ đề nghiên cứu), một lĩnh vực rộng mà bạn muốn tìm hiểu. Tuy nhiên, chỉ với hai chữ “social media”, bạn vẫn chưa xác định được mình muốn khám phá khía cạnh nào. Bạn có thể tìm thấy hàng nghìn tài liệu về chủ đề này mà vẫn chưa có một hướng nghiên cứu cụ thể.',
    'Bây giờ, hãy tưởng tượng bạn nhận thấy một số bạn trong lớp thường sử dụng điện thoại đến khuya và có vẻ mệt mỏi vào sáng hôm sau. Từ quan sát đó, bạn bắt đầu thắc mắc liệu việc sử dụng mạng xã hội trước khi ngủ có liên quan đến chất lượng giấc ngủ hay không.',
    'Đây chính là điểm khởi đầu của một Research Problem (vấn đề nghiên cứu): một khía cạnh chưa được làm rõ, đặt ra điều đáng tìm hiểu và cần được khám phá thêm.',
    'Từ vấn đề đó, bạn có thể phát triển một Research Question (câu hỏi nghiên cứu) cụ thể: How is social media use before bedtime related to sleep quality among high school students? Việc sử dụng mạng xã hội trước khi ngủ có mối liên hệ như thế nào với chất lượng giấc ngủ của học sinh trung học phổ thông?',
    'Khác với một chủ đề rộng hay một vấn đề mới chỉ được xác định, câu hỏi nghiên cứu chỉ rõ điều bạn muốn tìm hiểu và định hướng cách thu thập, phân tích dữ liệu để tìm câu trả lời.',
  ],
  points: [
    'Chủ đề còn rộng. Vấn đề nghiên cứu là điều chưa rõ. Research Question là câu hỏi bạn có thể trả lời bằng dữ liệu.',
    'Thu hẹp theo ba yếu tố: population, context và specific issue.',
    '“Có liên quan” khác với “gây ra”.',
  ],
};

export const concepts = [
  {
    term: 'Research topic',
    meaning: 'Chủ đề: một lĩnh vực rộng mà bạn quan tâm.',
    example: example.topic,
    lang: 'en' as const,
    more: 'Dấu hiệu nhận biết: nó chỉ là một cụm từ. Chưa có gì để trả lời, nên bạn chưa biết phải tìm cái gì.',
  },
  {
    term: 'Research problem',
    meaning: 'Vấn đề nghiên cứu: một điều trong chủ đề đó còn chưa rõ và đáng tìm hiểu.',
    example: example.problem,
    lang: 'vi' as const,
    more: 'Dấu hiệu nhận biết: bạn nói ra được điều gì chưa biết và vì sao nên biết. Nó vẫn chưa phải là câu hỏi.',
  },
  {
    term: 'Research Question',
    meaning: 'Câu hỏi nghiên cứu: một câu hỏi cụ thể mà bạn trả lời được bằng dữ liệu.',
    example: example.question,
    lang: 'en' as const,
    more: 'Dấu hiệu nhận biết: đọc lên là biết cần hỏi ai, hỏi điều gì, ở đâu hoặc khi nào. Câu trả lời không nằm sẵn trong câu hỏi.',
  },
];

export const narrowing = [
  { term: 'Population', meaning: 'Đối tượng nghiên cứu', text: 'Nhóm người hoặc đối tượng mà bạn muốn tìm hiểu.', example: 'học sinh lớp 10' },
  { term: 'Context', meaning: 'Bối cảnh nghiên cứu', text: 'Không gian, thời gian hoặc hoàn cảnh mà nghiên cứu được thực hiện.', example: 'trong tuần thi' },
  { term: 'Specific Issue', meaning: 'Khía cạnh cụ thể', text: 'Vấn đề hoặc mối quan hệ cụ thể mà bạn muốn khám phá.', example: 'dùng mạng xã hội trước khi ngủ và chất lượng giấc ngủ' },
];

export const scoreNames: Record<Score, { en: string; vi: string }> = {
  1: { en: 'Needs Improvement', vi: 'Cần cải thiện' },
  2: { en: 'Developing', vi: 'Đang tiến bộ' },
  3: { en: 'Proficient', vi: 'Vững' },
  4: { en: 'Excellent', vi: 'Xuất sắc' },
};

/** Hard words of the practice that are not ideas of the lesson themselves. */
export const words: Word[] = [
  { term: 'Variable', vi: 'yếu tố', meaning: 'Điều có thể khác nhau giữa mọi người, ví dụ số giờ ngủ.' },
  { term: 'Outcome', vi: 'kết quả', meaning: 'Kết quả bạn theo dõi để xem có liên quan đến biến số đang xét hay không.' },
  { term: 'Survey', vi: 'khảo sát', meaning: 'Hỏi nhiều người cùng một bộ câu hỏi.' },
  { term: 'Data', vi: 'dữ liệu', meaning: 'Những gì bạn ghi lại được: con số, câu trả lời, điều quan sát thấy.' },
  { term: 'Related to', vi: 'có liên quan', meaning: 'Hai điều thay đổi cùng nhau. Chưa nói điều nào gây ra điều nào.' },
];

export const rubric: Rubric<QuestionCriterion> = {
  'topic-specificity': {
    name: 'Topic Specificity',
    meaning: 'Độ cụ thể của chủ đề',
    levels: {
      1: 'Câu hỏi chỉ nêu một chủ đề rộng, ví dụ “mạng xã hội”.',
      2: 'Câu hỏi đã nêu một khía cạnh, nhưng còn thiếu nhóm người, hoàn cảnh hoặc kết quả cụ thể.',
      3: 'Câu hỏi nêu rõ một yếu tố, một kết quả và một nhóm người. Hoàn cảnh còn hơi chung.',
      4: 'Câu hỏi nêu rõ yếu tố, kết quả, nhóm người và hoàn cảnh. Người đọc không phải đoán thêm.',
    },
  },
  researchability: {
    name: 'Researchability',
    meaning: 'Khả năng nghiên cứu được',
    levels: {
      1: 'Mình chưa biết cần dữ liệu gì, hoặc câu hỏi chỉ yêu cầu người trả lời nêu ý kiến xem một việc là đúng hay sai.',
      2: 'Mình biết loại dữ liệu cần có, nhưng khó thu thập trong thời gian và điều kiện của mình.',
      3: 'Mình thu thập được phần lớn dữ liệu bằng khảo sát, phỏng vấn hoặc quan sát ở nơi mình đến được.',
      4: 'Mình biết sẽ hỏi ai, đo điều gì, bằng cách nào. Việc đó an toàn và kịp thời gian.',
    },
  },
  'question-clarity': {
    name: 'Question Clarity',
    meaning: 'Độ rõ ràng của câu hỏi',
    levels: {
      1: 'Người đọc không biết mình đang hỏi điều gì.',
      2: 'Người đọc hiểu ý chính, nhưng câu hỏi còn từ mơ hồ như “tốt”, “xấu” hay “mọi người”.',
      3: 'Người đọc hiểu đúng ý sau một lần đọc. Còn một chỗ viết gọn hơn được.',
      4: 'Một bạn cùng lớp đọc một lần rồi nói lại đúng điều mình muốn hỏi.',
    },
  },
};
