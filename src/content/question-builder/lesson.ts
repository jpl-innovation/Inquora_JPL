import type { QuestionCriterion, Rubric, Score } from '../../lib/types.ts';
import type { Word } from '../lesson-type.ts';

export const example = {
  topic: 'Social media',
  problem: 'Chưa rõ việc dùng mạng xã hội trước khi ngủ liên quan thế nào đến giấc ngủ của học sinh THPT.',
  question: 'How is social media use before bedtime related to sleep quality among high school students?',
  questionVi: 'Việc dùng mạng xã hội trước khi ngủ liên quan thế nào đến chất lượng giấc ngủ của học sinh THPT?',
};

export const goals = [
  'phân biệt topic (chủ đề), research problem (vấn đề nghiên cứu) và Research Question (câu hỏi nghiên cứu)',
  'thu hẹp một chủ đề theo population, context và specific issue',
  'tự viết một Research Question mà bạn có thể trả lời',
];

export const video = {
  recorded: null as string | null, // the address of the video once it exists
  transcript: [
    'Chào bạn. Trong bài này, bạn sẽ bắt đầu từ điều bạn tò mò và đặt một Research Question (câu hỏi nghiên cứu).',
    'Hãy bắt đầu với hai chữ: social media, tức là mạng xã hội. Đó là một topic, một chủ đề. Nó rất rộng. Bạn có thể đọc rất lâu mà vẫn chưa biết mình đang tìm gì.',
    'Bây giờ, giả sử bạn thấy vài bạn trong lớp hay lướt điện thoại đến khuya, rồi sáng hôm sau trông rất mệt. Bạn tự hỏi hai việc đó có liên quan không. Đó là research problem: một điều chưa rõ và đáng tìm hiểu.',
    'Cuối cùng là Research Question, câu hỏi bạn có thể trả lời bằng dữ liệu. Ví dụ: How is social media use before bedtime related to sleep quality among high school students? Nghĩa là: việc dùng mạng xã hội trước khi ngủ liên quan thế nào đến chất lượng giấc ngủ của học sinh THPT?',
    'Để đi từ chủ đề đến câu hỏi, bạn cần xác định rõ ba yếu tố. Population là nhóm người bạn muốn tìm hiểu. Context là nơi chốn, thời điểm hoặc hoàn cảnh nghiên cứu. Specific issue là vấn đề cụ thể bạn xem xét.',
    'Một lưu ý nhỏ. Câu hỏi này dùng chữ related to, nghĩa là có liên quan. Một khảo sát có thể cho thấy hai điều đi cùng nhau, nhưng chưa chứng minh được điều này gây ra điều kia.',
    'Ở bước Simulation, bạn sẽ tự thu hẹp chủ đề của mình. Một lớp học giả định sẽ cho bạn biết chỗ nào còn mơ hồ.',
  ],
  keyPoints: [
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
  { term: 'Population', meaning: 'đối tượng nghiên cứu', question: 'Bạn tìm hiểu ai?', example: 'học sinh lớp 10' },
  { term: 'Context', meaning: 'bối cảnh', question: 'Ở đâu, khi nào, trong hoàn cảnh nào?', example: 'trong tuần thi' },
  { term: 'Specific issue', meaning: 'vấn đề cụ thể', question: 'Bạn xem xét đúng điều gì?', example: 'dùng mạng xã hội trước khi ngủ và chất lượng giấc ngủ' },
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
