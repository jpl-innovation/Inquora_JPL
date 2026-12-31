import type { QuestionCriterion, Rubric, Score } from '../../lib/types.ts';
import type { Opening, Word } from '../lesson-type.ts';

export const example = {
  topic: 'Social media',
  problem: 'Chưa rõ việc dùng mạng xã hội trước khi ngủ liên quan thế nào đến giấc ngủ của học sinh THPT.',
  question: 'How is social media use before bedtime related to sleep quality among high school students?',
  questionVi: 'Việc dùng mạng xã hội trước khi ngủ liên quan thế nào đến chất lượng giấc ngủ của học sinh THPT?',
};

export const goals = [
  'Phân biệt chủ đề (topic), vấn đề nghiên cứu (research problem) và câu hỏi nghiên cứu (Research Question)',
  'Thu hẹp một chủ đề theo đối tượng nghiên cứu, bối cảnh và khía cạnh cụ thể',
  'Tự viết một câu hỏi nghiên cứu mà bạn có thể trả lời',
];

/** The explanation that opens the reading, before the ideas one by one. */
export const opening: Opening = {
  title: 'Chủ đề, vấn đề và câu hỏi nghiên cứu',
  lead: 'Một ý tưởng ban đầu thường đi qua ba bước: chủ đề, vấn đề, rồi mới đến câu hỏi nghiên cứu. Ta đi thử ba bước đó với một chủ đề quen thuộc: mạng xã hội.',
  parts: [
    {
      title: 'Chủ đề nghiên cứu (Research Topic)',
      said: [
        'Chủ đề là một lĩnh vực rộng mà bạn muốn tìm hiểu.',
        [
          { term: 'Ví dụ', text: 'Mạng xã hội.' },
          { term: 'Vì sao chưa đủ', text: 'Có hàng nghìn tài liệu về mạng xã hội. Nếu chỉ có chủ đề, bạn vẫn chưa biết mình muốn tìm hiểu khía cạnh nào.' },
        ],
      ],
      ask: 'Có chủ đề rồi đã nghiên cứu được chưa?',
      note: 'Chưa. Chủ đề còn quá rộng.',
    },
    {
      title: 'Vấn đề nghiên cứu (Research Problem)',
      said: [
        'Vấn đề là một điều trong chủ đề còn chưa rõ và đáng tìm hiểu. Vấn đề thường bắt đầu từ một điều bạn để ý thấy.',
        [
          { term: 'Bạn quan sát', text: 'Một số bạn trong lớp dùng điện thoại đến khuya và có vẻ mệt mỏi vào sáng hôm sau.' },
          { term: 'Bạn thắc mắc', text: 'Việc dùng mạng xã hội trước khi ngủ có liên quan đến chất lượng giấc ngủ không?' },
        ],
      ],
      ask: 'Tìm vấn đề nghiên cứu ở đâu?',
      note: 'Ở một điều bạn quan sát thấy mà chưa giải thích được.',
    },
    {
      title: 'Câu hỏi nghiên cứu (Research Question)',
      said: [
        'Câu hỏi nghiên cứu nói rõ bạn muốn tìm hiểu điều gì. Nhờ đó, bạn biết cần thu thập và phân tích dữ liệu nào.',
        [
          { term: 'Ví dụ', text: 'Việc sử dụng mạng xã hội trước khi ngủ có mối liên hệ như thế nào với chất lượng giấc ngủ của học sinh trung học phổ thông?' },
        ],
      ],
      ask: 'Câu hỏi nghiên cứu khác chủ đề ở đâu?',
      note: 'Câu hỏi nghiên cứu cụ thể, và bạn trả lời được bằng dữ liệu.',
    },
    {
      title: 'Một câu hỏi nghiên cứu tốt',
      said: [
        [
          { term: 'Cụ thể và rõ ràng', text: 'Người đọc biết bạn hỏi về ai và về điều gì.' },
          { term: 'Vừa sức', text: 'Bạn trả lời được trong thời gian mình có.' },
          { term: 'Không chỉ để trả lời “có” hoặc “không”', text: 'Hãy hỏi “như thế nào” để tìm hiểu sâu hơn.' },
          { term: 'Không vội nói “gây ra”', text: 'Một khảo sát chỉ hỏi một lần cho biết hai điều có liên hệ với nhau hay không, chưa cho biết điều nào gây ra điều nào. Vì vậy, câu hỏi ở trên dùng cụm “có mối liên hệ như thế nào”.' },
        ],
      ],
      ask: '“Có liên quan” có giống “gây ra” không?',
      note: 'Không. Hai điều có liên quan chưa chắc điều này gây ra điều kia.',
    },
  ],
};

export const concepts = [
  {
    term: 'Chủ đề nghiên cứu (Research Topic)',
    meaning: 'Một lĩnh vực rộng mà bạn quan tâm.',
    example: 'Mạng xã hội',
    lang: 'vi' as const,
    more: 'Dấu hiệu nhận biết: nó chỉ là một cụm từ. Chưa có gì để trả lời, nên bạn chưa biết phải tìm cái gì.',
  },
  {
    term: 'Vấn đề nghiên cứu (Research Problem)',
    meaning: 'Một điều trong chủ đề đó còn chưa rõ và đáng tìm hiểu.',
    example: example.problem,
    lang: 'vi' as const,
    more: 'Dấu hiệu nhận biết: bạn nói ra được điều gì chưa biết và vì sao nên biết. Nó vẫn chưa phải là câu hỏi.',
  },
  {
    term: 'Câu hỏi nghiên cứu (Research Question)',
    meaning: 'Một câu hỏi cụ thể mà bạn trả lời được bằng dữ liệu.',
    example: example.questionVi,
    lang: 'vi' as const,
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
  2: { en: 'Developing', vi: 'Đang phát triển' },
  3: { en: 'Proficient', vi: 'Đạt chuẩn' },
  4: { en: 'Excellent', vi: 'Xuất sắc' },
};

/** Hard words of the practice that are not ideas of the lesson themselves. */
export const words: Word[] = [
  { term: 'Variable', vi: 'biến số', meaning: 'Yếu tố có thể khác nhau giữa mọi người, ví dụ số giờ ngủ.' },
  { term: 'Outcome', vi: 'kết quả', meaning: 'Kết quả bạn theo dõi để xem có liên quan đến biến số đang xét hay không.' },
  { term: 'Survey', vi: 'khảo sát', meaning: 'Hỏi nhiều người cùng một bộ câu hỏi.' },
  { term: 'Data', vi: 'dữ liệu', meaning: 'Những gì bạn ghi lại được: con số, câu trả lời, điều quan sát thấy.' },
  { term: 'Related to', vi: 'có liên quan', meaning: 'Hai điều thay đổi cùng nhau. Chưa nói điều nào gây ra điều nào.' },
];

export const rubric: Rubric<QuestionCriterion> = {
  'topic-specificity': { name: 'Độ cụ thể của chủ đề', meaning: 'Câu hỏi đã đủ cụ thể chưa?', levels: { 1: 'Câu hỏi chỉ nêu một chủ đề rộng, ví dụ “mạng xã hội”.', 2: 'Câu hỏi đã nêu một khía cạnh, nhưng còn thiếu đối tượng, bối cảnh hoặc kết quả cụ thể.', 3: 'Câu hỏi nêu rõ yếu tố, kết quả và đối tượng, nhưng bối cảnh còn chung chung.', 4: 'Câu hỏi nêu rõ yếu tố, kết quả, đối tượng và bối cảnh. Người đọc không phải đoán thêm.' } },
  researchability: { name: 'Khả năng nghiên cứu', meaning: 'Bạn có thể thu thập dữ liệu để trả lời câu hỏi không?', levels: { 1: 'Chưa xác định được loại dữ liệu cần thu thập, hoặc câu hỏi chỉ yêu cầu nêu ý kiến đúng hay sai.', 2: 'Xác định được loại dữ liệu nhưng khó thu thập với thời gian và điều kiện hiện có.', 3: 'Thu thập được phần lớn dữ liệu bằng khảo sát, phỏng vấn hoặc quan sát ở nơi bạn đến được.', 4: 'Xác định rõ đối tượng, nội dung cần đo và cách thực hiện; việc thu thập an toàn và kịp thời gian.' } },
  'question-clarity': { name: 'Độ rõ ràng của câu hỏi', meaning: 'Người đọc có hiểu đúng ý câu hỏi không?', levels: { 1: 'Người đọc chưa biết câu hỏi muốn tìm hiểu điều gì.', 2: 'Người đọc hiểu ý chính, nhưng câu hỏi còn từ mơ hồ như “tốt”, “xấu” hay “mọi người”.', 3: 'Người đọc hiểu đúng ý sau một lần đọc, nhưng câu hỏi còn có thể viết gọn hơn.', 4: 'Một bạn cùng lớp đọc một lần là nêu lại được đúng điều câu hỏi muốn tìm hiểu.' } },
};
