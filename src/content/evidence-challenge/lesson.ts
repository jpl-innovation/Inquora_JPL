import type { Item, Kind, LessonContent, Suggestion } from '../lesson-type.ts';

export const claim = {
  en: 'Students who sleep longer perform better academically.',
  vi: 'Học sinh ngủ lâu hơn thì có kết quả học tập tốt hơn.',
};

export const lesson: LessonContent = {
  titles: {
    intro: 'Bằng chứng nói được đến đâu?', video: 'Claim, Evidence, Reasoning', concepts: 'Tám ý cần nắm', 'case-study': 'Kem có gây cháy nắng không?',
    simulation: 'Claim & Evidence Workspace', 'self-assessment': 'Tự chấm lập luận của bạn', reflection: 'Nhìn lại lập luận của bạn', save: 'Lưu lập luận',
  },
  lead: 'Một nhận định nghe có lý chưa chắc đã đúng. Bài này giúp bạn xem bằng chứng có thật sự ủng hộ nhận định đó không.',
  goals: [
    'phân biệt fact, opinion và claim',
    'chọn bằng chứng liên quan và biết khi nào là đủ',
    'phân biệt tương quan với quan hệ nhân quả',
    'viết một lập luận có Claim, Evidence và Reasoning',
  ],
  parts: [
    { term: 'Claim', vi: 'nhận định', text: 'Dùng mạng xã hội nhiều đi cùng với giấc ngủ kém hơn.', tone: 'coral' },
    { term: 'Evidence', vi: 'bằng chứng', text: 'Trong một khảo sát, học sinh lướt mạng trước khi ngủ thường chấm giấc ngủ của mình thấp hơn.', tone: 'sky' },
    { term: 'Reasoning', vi: 'lập luận nối hai phần', text: 'Khảo sát hỏi đúng nhóm người và đúng hai điều mà claim nói tới, nên nó cho thấy một mối liên hệ.', tone: 'yellow' },
  ],
  first: { label: 'Ngủ lâu hơn có làm bạn học tốt hơn không?', hint: 'Viết điều bạn đang nghĩ và lý do. Cuối bài bạn sẽ đọc lại. Có thể bỏ qua.', placeholder: 'Ví dụ: Có, vì ngủ đủ thì tỉnh táo hơn.', tips: ['Bạn nghĩ vậy vì đã thấy điều gì?'] },
  video: {
    recorded: null,
    transcript: [
      'Chào bạn. Bạn đã có câu hỏi, và đã có nguồn. Giờ là lúc hỏi: những gì mình đọc được có đủ để kết luận không?',
      'Fact là điều kiểm tra được. Opinion là ý kiến riêng. Claim là điều bạn cho là đúng và phải dùng bằng chứng để bảo vệ.',
      'Một lập luận tốt có ba phần. Claim là nhận định bạn đưa ra. Evidence là bằng chứng bạn dùng để bảo vệ nhận định đó. Reasoning là phần giải thích vì sao bằng chứng ấy ủng hộ nhận định của bạn.',
      'Bằng chứng phải liên quan: đúng nhóm người, đúng điều đang bàn. Và phải đủ: một con số hay một câu chuyện thường là chưa đủ.',
      'Hãy cẩn thận với chỗ dễ nhầm nhất. Khi hai yếu tố thay đổi cùng nhau, ta nói chúng có tương quan (correlation). Khi yếu tố này làm yếu tố kia thay đổi, đó là quan hệ nhân quả (causation). Chỉ dựa vào tương quan thì chưa thể kết luận có quan hệ nhân quả.',
      'Ở bước Simulation, bạn sẽ đặt bằng chứng lên cân, rồi viết lập luận của riêng mình.',
    ],
    keyPoints: ['Claim cần bằng chứng, và bằng chứng cần lời giải thích.', 'Liên quan chưa chắc đã đủ.', 'Đi cùng nhau không có nghĩa là gây ra nhau.'],
  },
  concepts: [
    { term: 'Fact, Opinion, Claim', vi: 'sự thật, ý kiến, nhận định', text: 'Fact kiểm tra được bằng bằng chứng đáng tin. Opinion là niềm tin hoặc đánh giá của một người. Claim là điều người nghiên cứu đưa ra và cố gắng bảo vệ bằng bằng chứng.', example: '“Mạng xã hội có hại” là opinion. “Dùng mạng xã hội quá nhiều đi cùng với giấc ngủ kém hơn” là claim.', note: 'Kiểm tra được, ý riêng, hay điều cần bảo vệ?' },
    { term: 'Claim', vi: 'nhận định', text: 'Claim là ý chính bạn muốn người đọc xem xét. Nó cần cụ thể và liên quan đến câu hỏi nghiên cứu.', example: '“Mạng xã hội ảnh hưởng học sinh” quá mơ hồ: ảnh hưởng gì, tới ai?', note: 'Bạn đang muốn nói điều gì?' },
    { term: 'Evidence', vi: 'bằng chứng', text: 'Evidence là thông tin bạn dùng để bảo vệ claim, chẳng hạn như số liệu, kết quả nghiên cứu hay thông tin thu được khi quan sát hoặc phỏng vấn.', example: 'Số giờ dùng điện thoại cho biết thói quen, nhưng tự nó không chứng minh điện thoại làm ngủ kém.', note: 'Thông tin nào ủng hộ claim này?' },
    { term: 'Reasoning', vi: 'lập luận', text: 'Reasoning giải thích bằng chứng đỡ cho claim như thế nào và vì sao. Nếu thiếu phần này, người đọc sẽ khó thấy Evidence liên quan thế nào đến Claim.', note: 'Vì sao bằng chứng này ủng hộ claim?' },
    { term: 'Relevance', vi: 'mức độ liên quan', text: 'Bằng chứng liên quan khi nói đúng nhóm người, đúng yếu tố và đúng bối cảnh của claim.', example: 'Số liệu về người lớn chưa chắc đúng với học sinh, dù cùng chủ đề.', note: 'Nó có nói đúng điều claim nói không?' },
    { term: 'Sufficiency', vi: 'mức độ đầy đủ', text: 'Để biết bằng chứng đã đủ chưa, bạn cần xem cả số lượng lẫn chất lượng bằng chứng. Một con số hoặc một nghiên cứu thường chưa đủ để bảo vệ một claim có phạm vi rộng.', note: 'Đã đủ để kết luận chưa?' },
    { term: 'Correlation, Causation', vi: 'tương quan, nhân quả', text: 'Correlation (tương quan) là khi hai biến số có xu hướng thay đổi cùng nhau. Causation (quan hệ nhân quả) là khi một biến số làm biến số kia thay đổi.', example: 'Học sinh ngủ lâu hơn có thể cũng được điểm cao hơn. Nhưng thói quen học, căng thẳng hay môi trường học có thể ảnh hưởng tới cả hai.', note: 'Đi cùng nhau chưa phải là gây ra nhau.' },
    { term: 'Evidence-based Argument', vi: 'lập luận dựa trên bằng chứng', text: 'Ba phần phải đi cùng nhau. Có Evidence mà thiếu Reasoning thì khó hiểu. Có Claim mà thiếu Evidence thì chỉ là lời khẳng định.', note: 'Claim + Evidence + Reasoning' },
  ],
  words: [
    { term: 'Survey', vi: 'khảo sát', meaning: 'Hỏi nhiều người cùng một bộ câu hỏi.' },
    { term: 'Average', vi: 'số trung bình', meaning: 'Cộng các giá trị lại rồi chia cho số giá trị. Nếu chỉ nhìn số trung bình, bạn có thể bỏ qua những khác biệt lớn giữa từng người.' },
    { term: 'Trend', vi: 'xu hướng', meaning: 'Hướng đi chung của các số liệu, ví dụ càng ngủ lâu điểm càng cao.' },
    { term: 'Limitation', vi: 'hạn chế', meaning: 'Điều nghiên cứu chưa làm được, hoặc chưa trả lời được.' },
  ],
  rubric: {
    'evidence-relevance': { name: 'Evidence Relevance', meaning: 'Bằng chứng có liên quan không', levels: { 1: 'Mình chưa nói bằng chứng liên quan tới claim ở chỗ nào.', 2: 'Bằng chứng cùng chủ đề, nhưng chưa đúng nhóm người hoặc đúng điều claim nói.', 3: 'Bằng chứng nói đúng nhóm người và đúng điều claim nói.', 4: 'Bằng chứng nói đúng, và mình giải thích được vì sao đã bỏ những bằng chứng khác.' } },
    sufficiency: { name: 'Sufficiency', meaning: 'Bằng chứng có đủ không', levels: { 1: 'Mình dựa vào một ví dụ hoặc một câu chuyện.', 2: 'Mình có số liệu, nhưng kết luận rộng hơn số liệu.', 3: 'Kết luận của mình vừa với số liệu mình có.', 4: 'Kết luận vừa với số liệu, và mình nói rõ cần thêm gì để chắc hơn.' } },
    'logical-reasoning': { name: 'Logical Reasoning', meaning: 'Lập luận có chặt không', levels: { 1: 'Mình nhắc lại claim chứ chưa giải thích.', 2: 'Mình có giải thích, nhưng coi việc đi cùng nhau là nguyên nhân.', 3: 'Mình nối được evidence với claim và không nói quá thành nguyên nhân.', 4: 'Mình nối được, và nêu một yếu tố khác có thể ảnh hưởng tới kết quả.' } },
  },
  reflection: { label: 'Lần tới nghe một nhận định, bạn sẽ hỏi gì trước?', hint: 'Viết một câu hỏi bạn thật sự sẽ dùng, khi đọc báo hoặc lướt mạng.' },
};

export const statementKinds: Kind[] = [
  { id: 'fact', name: 'Fact', vi: 'sự thật', meaning: 'Kiểm tra được bằng số liệu.' },
  { id: 'opinion', name: 'Opinion', vi: 'ý kiến', meaning: 'Đánh giá riêng của một người.' },
  { id: 'claim', name: 'Claim', vi: 'nhận định', meaning: 'Cần bằng chứng để bảo vệ.' },
];
export const statements: Item[] = [
  { id: 'count', text: 'Trong 120 học sinh được hỏi, 28 bạn ngủ dưới 6 giờ mỗi đêm.', answer: 'fact', why: 'Mở bảng khảo sát ra là kiểm tra được.' },
  { id: 'best', text: 'Ngủ sớm là thói quen đẹp nhất của học sinh.', answer: 'opinion', why: '“Đẹp nhất” là đánh giá riêng, không có số liệu nào kiểm tra được.' },
  { id: 'main', text: claim.vi, answer: 'claim', why: 'Đây là điều cần bằng chứng để bảo vệ. Bạn sẽ làm việc với nó ngay bên dưới.' },
  { id: 'phone', text: 'Dùng điện thoại trước khi ngủ đi cùng với việc ngủ ít hơn.', answer: 'claim', why: 'Có thể đúng, nhưng phải có số liệu mới bảo vệ được.' },
];

/** Hours of sleep and marks of a made-up survey of 120 students. The chart draws one dot for some of them. */
export const survey = [
  { hours: 'Dưới 6 giờ', students: 28, mark: '6,4' },
  { hours: '6 đến 7 giờ', students: 41, mark: '7,0' },
  { hours: '7 đến 8 giờ', students: 34, mark: '7,5' },
  { hours: 'Trên 8 giờ', students: 17, mark: '7,7' },
];
export const dots = [[5, 5.6], [5.2, 7], [5.4, 6.1], [5.5, 6.9], [5.8, 5.9], [5.9, 7.4], [6.1, 6.4], [6.2, 7.8], [6.3, 6.8], [6.5, 6.2], [6.6, 7.4], [6.8, 7.1], [6.9, 8], [7, 6.7], [7.1, 7.9], [7.2, 7.3], [7.4, 8.4], [7.5, 6.9], [7.7, 7.8], [7.9, 7.2], [8.1, 8.3], [8.3, 7.3], [8.5, 8.6], [8.8, 7.6]] as const;

export const trays: Kind[] = [
  { id: 'support', name: 'Ủng hộ', vi: 'claim', meaning: 'Cho thấy claim có thể đúng.' },
  { id: 'careful', name: 'Cần cẩn thận', vi: 'với claim', meaning: 'Cho thấy có thể còn lý do khác.' },
  { id: 'off', name: 'Không liên quan', vi: 'để bên ngoài', meaning: 'Sai nhóm người, hoặc nói chuyện khác.' },
];
export type EvidenceItem = Item & { short: string; show?: 'table' | 'chart' };
export const evidence: EvidenceItem[] = [
  { id: 'table', short: 'Bảng điểm', show: 'table', text: 'Bảng: giờ ngủ và điểm trung bình của 120 học sinh.', answer: 'support', why: 'Đúng nhóm người, đúng hai điều mà claim nói. Nhóm ngủ lâu hơn có điểm trung bình cao hơn.' },
  { id: 'chart', short: 'Biểu đồ', show: 'chart', text: 'Biểu đồ: mỗi chấm là một học sinh.', answer: 'support', why: 'Các chấm đi lên về bên phải, nên hai điều có xu hướng đi cùng nhau. Nhưng nhiều chấm nằm lệch, nên không phải ai cũng vậy.' },
  { id: 'factors', short: 'Yếu tố khác', text: 'Đoạn trích: “Trong khảo sát này, những bạn ngủ lâu hơn cũng ít học thêm buổi tối và ít căng thẳng hơn.”', answer: 'careful', why: 'Những bạn ít căng thẳng hơn có thể vừa ngủ lâu hơn vừa đạt điểm cao hơn.' },
  { id: 'adults', short: 'Người đi làm', text: 'Khảo sát 900 người đi làm: ai ngủ đủ giấc thì thấy mình làm việc hiệu quả hơn.', answer: 'off', why: 'Người đi làm không phải học sinh, và hiệu quả công việc không phải kết quả học tập.' },
  { id: 'phones', short: 'Giờ dùng điện thoại', text: 'Học sinh trong khảo sát dùng điện thoại trung bình 3 giờ mỗi ngày.', answer: 'off', why: 'Con số này nói về điện thoại. Claim nói về giấc ngủ và kết quả học tập.' },
];

export const verdicts: Kind[] = [
  { id: 'enough', name: 'Đủ', vi: 'kết luận vừa với bằng chứng', meaning: 'Bằng chứng đủ để bạn đưa ra kết luận này.' },
  { id: 'short', name: 'Chưa đủ', vi: 'kết luận đi quá xa', meaning: 'Câu kết luận nói nhiều hơn bằng chứng.' },
];
export const reasonings: Item[] = [
  { id: 'one', text: 'Bạn mình ngủ 9 tiếng và được 9 điểm. Vậy ngủ nhiều thì điểm cao.', answer: 'short', why: 'Chỉ có một người. Một ví dụ không nói thay được cho mọi học sinh.' },
  { id: 'link', text: 'Trong 120 học sinh, nhóm ngủ lâu hơn có điểm trung bình cao hơn. Vậy ở nhóm này, giờ ngủ và điểm số có liên quan với nhau.', answer: 'enough', why: 'Câu kết luận chỉ nói về nhóm đã khảo sát, và chỉ nói “có liên quan”.' },
  { id: 'cause', text: 'Trong 120 học sinh, nhóm ngủ lâu hơn có điểm trung bình cao hơn. Vậy ngủ thêm một giờ sẽ làm điểm tăng.', answer: 'short', why: 'Cùng một bằng chứng, nhưng câu này nói về nguyên nhân. Tương quan không chứng minh được quan hệ nhân quả.' },
];

/** The case study: two things that rise together, and the third one behind them. */
export const months = [
  { name: 'T1', sun: 18, ice: 14, burn: 6 }, { name: 'T3', sun: 34, ice: 27, burn: 16 }, { name: 'T5', sun: 70, ice: 64, burn: 52 },
  { name: 'T7', sun: 92, ice: 88, burn: 74 }, { name: 'T9', sun: 56, ice: 50, burn: 38 }, { name: 'T11', sun: 26, ice: 22, burn: 10 },
];
export const guesses: Kind[] = [
  { id: 'ice', name: 'Kem gây cháy nắng', vi: '', meaning: 'Vậy ăn kem trong phòng máy lạnh cũng cháy nắng à? Có vẻ thiếu một điều gì đó.' },
  { id: 'burn', name: 'Cháy nắng làm người ta ăn kem', vi: '', meaning: 'Có thể có vài người như vậy. Nhưng vì sao người không cháy nắng cũng ăn kem?' },
  { id: 'third', name: 'Có điều thứ ba đứng phía sau', vi: '', meaning: 'Đúng rồi. Tháng nắng nóng, người ta vừa ăn kem nhiều hơn, vừa dễ cháy nắng hơn.' },
];
/** For the three boxes of the workspace, with the numbers of its own table. shortcut: written by INQUORA, the team replaces it with its own. */
export const suggested: Suggestion = {
  parts: [
    { term: 'Claim', text: 'Trong 120 học sinh được hỏi, nhóm ngủ lâu hơn thường có điểm trung bình cao hơn.' },
    { term: 'Evidence', text: 'Nhóm ngủ trên 8 giờ có điểm trung bình 7,7. Nhóm ngủ dưới 6 giờ có điểm trung bình 6,4.' },
    { term: 'Reasoning', text: 'Điểm tăng dần qua cả bốn nhóm giờ ngủ, nên hai điều này đi cùng nhau. Nhưng một khảo sát chưa cho biết ngủ lâu có làm điểm cao hơn hay không: bạn nào ít căng thẳng có thể vừa ngủ lâu, vừa học tốt.' },
  ],
  why: ['Claim chỉ nói về 120 bạn được hỏi, không nói về mọi học sinh.', 'Evidence so hai nhóm và nói rõ số nào của nhóm nào.', 'Reasoning nói cả điều số liệu cho thấy lẫn điều nó chưa cho thấy.'],
};
export const worked = [
  { term: 'Claim', text: 'Học sinh ngủ lâu hơn thường có kết quả học tập tốt hơn.' },
  { term: 'Evidence', text: 'Một bộ số liệu cho thấy học sinh có giờ ngủ trung bình dài hơn cũng thường có điểm cao hơn.' },
  { term: 'Reasoning', text: 'Xu hướng này gợi ý một mối liên hệ giữa giờ ngủ và kết quả học tập. Nhưng yếu tố khác có thể ảnh hưởng tới cả hai.' },
  { term: 'Limitation', text: 'Số liệu cho thấy hai yếu tố có tương quan, nhưng chưa đủ để kết luận có quan hệ nhân quả.' },
  { term: 'Conclusion', text: 'Số liệu cho thấy thời lượng ngủ và điểm số có liên quan với nhau. Cần nghiên cứu thêm để biết liệu ngủ lâu hơn có giúp học sinh đạt điểm cao hơn không.' },
];
