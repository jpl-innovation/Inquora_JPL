import type { QuestionCriterion, Rubric, Score } from '../../lib/types.ts';
import type { Opening, Word } from '../lesson-type.ts';

export const example = {
  topic: 'Social media',
  problem: 'Chưa rõ việc sử dụng mạng xã hội trước khi ngủ có liên hệ như thế nào với chất lượng giấc ngủ của học sinh THPT.',
  question: 'How is social media use before bedtime related to sleep quality among high school students?',
  questionVi: 'Việc sử dụng mạng xã hội trước khi ngủ có mối liên hệ như thế nào với chất lượng giấc ngủ của học sinh THPT?',
};

export const goals = [
  'Phân biệt chủ đề (topic), vấn đề nghiên cứu (research problem) và câu hỏi nghiên cứu (Research Question)',
  'Thu hẹp một chủ đề theo đối tượng nghiên cứu, bối cảnh và khía cạnh nghiên cứu',
  'Tự viết một câu hỏi nghiên cứu mà bạn có thể trả lời',
];

/** The explanation that opens the reading, before the ideas one by one. */
export const opening: Opening = {
  title: 'Chủ đề, vấn đề và câu hỏi nghiên cứu',
  lead: 'Một ý tưởng nghiên cứu thường cần được phát triển qua nhiều bước trước khi trở thành một câu hỏi cụ thể và có thể trả lời bằng dữ liệu. Hãy bắt đầu với một chủ đề quen thuộc: mạng xã hội (social media).',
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
      note: 'Chưa. Chủ đề chỉ là một lĩnh vực rộng. Bạn cần thêm vấn đề và câu hỏi nghiên cứu.',
    },
    {
      title: 'Vấn đề nghiên cứu (Research Problem)',
      said: [
        'Vấn đề là một khía cạnh trong chủ đề còn chưa được làm rõ và cần được tìm hiểu thêm. Vấn đề thường bắt đầu từ một điều bạn để ý thấy.',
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
        'Từ vấn đề đó, bạn phát triển một câu hỏi cụ thể. Câu hỏi nghiên cứu giúp xác định chính xác điều bạn muốn tìm hiểu và loại dữ liệu cần thu thập.',
        [
          { term: 'Ví dụ', text: 'Việc sử dụng mạng xã hội trước khi ngủ có mối liên hệ như thế nào với chất lượng giấc ngủ của học sinh THPT?' },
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
          { term: 'Có thể trả lời bằng dữ liệu', text: 'Bạn biết cần thu thập thông tin gì để trả lời.' },
          { term: 'Phù hợp với thời gian và nguồn lực', text: 'Bạn làm được với những gì mình đang có.' },
          { term: 'Không chỉ để trả lời “có” hoặc “không”', text: 'Hãy hỏi “như thế nào” để tìm hiểu sâu hơn.' },
        ],
      ],
      ask: '“Mạng xã hội có hại không?” đã là một câu hỏi nghiên cứu tốt chưa?',
      note: 'Chưa. Câu này chưa nói hại điều gì, hại cho ai và cần dữ liệu nào để trả lời.',
    },
    {
      title: '“Có mối liên hệ” khác với “gây ra”',
      said: [
        [
          { term: 'Có mối liên hệ', text: 'Hai điều thường thay đổi cùng nhau.' },
          { term: 'Gây ra (quan hệ nhân quả)', text: 'Điều này làm cho điều kia thay đổi.' },
        ],
        'Một khảo sát chỉ hỏi một lần có thể cho thấy hai điều có mối liên hệ, nhưng chưa cho biết điều nào gây ra điều nào. Vì vậy, câu hỏi ở phần III dùng cụm “có mối liên hệ như thế nào” thay vì “gây ra”.',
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
    meaning: 'Một khía cạnh trong chủ đề nghiên cứu chưa được làm rõ và cần được tìm hiểu thêm.',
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
  { term: 'Population', meaning: 'Đối tượng nghiên cứu', text: 'Nhóm người hoặc đối tượng mà nghiên cứu hướng đến.', example: 'học sinh lớp 10' },
  { term: 'Context', meaning: 'Bối cảnh nghiên cứu', text: 'Không gian, thời gian hoặc hoàn cảnh mà nghiên cứu được thực hiện.', example: 'trong tuần thi' },
  { term: 'Specific Issue', meaning: 'Khía cạnh nghiên cứu', text: 'Vấn đề hoặc mối quan hệ cụ thể mà bạn muốn tìm hiểu.', example: 'dùng mạng xã hội trước khi ngủ và chất lượng giấc ngủ' },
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
  'topic-specificity': {
    name: 'Độ cụ thể của chủ đề',
    meaning: 'Câu hỏi đã xác định rõ nội dung, đối tượng và phạm vi nghiên cứu chưa?',
    tip: 'Gạch chân yếu tố, kết quả, đối tượng và bối cảnh trong câu hỏi của bạn. Thiếu hoặc còn chung chung ở phần nào thì sửa phần đó.',
    levels: {
      1: 'Câu hỏi mới chỉ đề cập đến một chủ đề rộng, chưa xác định khía cạnh cụ thể muốn tìm hiểu.',
      2: 'Câu hỏi đã xác định được khía cạnh muốn tìm hiểu, nhưng còn thiếu một hoặc nhiều yếu tố như đối tượng, bối cảnh hoặc kết quả nghiên cứu.',
      3: 'Câu hỏi đã xác định rõ yếu tố, kết quả và đối tượng nghiên cứu, nhưng phạm vi hoặc bối cảnh vẫn chưa đủ cụ thể.',
      4: 'Câu hỏi xác định rõ yếu tố cần tìm hiểu, kết quả, đối tượng và bối cảnh nghiên cứu. Phạm vi đủ cụ thể để người đọc hiểu chính xác nghiên cứu hướng đến điều gì.',
    },
  },
  researchability: {
    name: 'Khả năng nghiên cứu',
    meaning: 'Bạn có thể thu thập đủ dữ liệu phù hợp để trả lời câu hỏi trong điều kiện hiện có không?',
    tip: 'Ghi ra bạn sẽ hỏi ai, hỏi điều gì và trong bao lâu. Nếu kế hoạch quá sức, hãy chọn nhóm người dễ gặp hơn hoặc thu hẹp phạm vi.',
    levels: {
      1: 'Chưa xác định được cần thu thập loại dữ liệu nào, hoặc câu hỏi chủ yếu yêu cầu đưa ra nhận định mà không có hướng kiểm chứng bằng dữ liệu.',
      2: 'Đã xác định được loại dữ liệu cần thiết, nhưng việc tiếp cận đối tượng hoặc thu thập dữ liệu còn vượt quá thời gian, nguồn lực hay điều kiện hiện có.',
      3: 'Có thể thu thập dữ liệu cần thiết bằng các phương pháp phù hợp như khảo sát, phỏng vấn hoặc quan sát, nhưng vẫn còn một số hạn chế về phạm vi hoặc khả năng tiếp cận.',
      4: 'Đã xác định rõ đối tượng, thông tin cần thu thập và phương pháp thực hiện. Kế hoạch thu thập dữ liệu khả thi, an toàn và phù hợp với thời gian, nguồn lực hiện có.',
    },
  },
  'question-clarity': {
    name: 'Độ rõ ràng của câu hỏi',
    meaning: 'Người đọc có thể hiểu chính xác câu hỏi đang muốn tìm hiểu điều gì không?',
    tip: 'Nhờ một bạn đọc câu hỏi rồi nói lại bằng lời của bạn ấy. Chỗ nào bạn ấy hiểu khác thì viết lại chỗ đó.',
    levels: {
      1: 'Câu hỏi diễn đạt chưa rõ mục đích, khiến người đọc khó xác định nội dung nghiên cứu.',
      2: 'Người đọc có thể hiểu ý chính, nhưng câu hỏi còn sử dụng những từ ngữ chưa được xác định rõ như “tốt”, “xấu” hoặc “mọi người”.',
      3: 'Câu hỏi diễn đạt tương đối rõ ràng và người đọc có thể hiểu đúng ý sau một lần đọc, dù một số cách diễn đạt vẫn có thể được tinh chỉnh.',
      4: 'Người đọc chỉ cần đọc một lần là diễn đạt lại được chính xác nội dung nghiên cứu mà không cần giải thích thêm.',
    },
  },
};
