import type { Item, Kind, LessonContent, Suggestion } from '../lesson-type.ts';

export const claim = {
  en: 'Students who sleep longer perform better academically.',
  vi: 'Học sinh ngủ lâu hơn thì có kết quả học tập tốt hơn.',
};

export const lesson: LessonContent = {
  titles: {
    intro: 'Bằng chứng nói được đến đâu?', concepts: 'Từ nhận định đến lập luận',
    simulation: 'Claim & Evidence Workspace', 'self-assessment': 'Tự đánh giá lập luận của bạn', reflection: 'Nhìn lại lập luận của bạn', save: 'Lưu lập luận',
  },
  tryIt: 'Kem có gây cháy nắng không?',
  lead: 'Một nhận định nghe có lý chưa chắc đã đúng. Bài này giúp bạn xem bằng chứng có thật sự ủng hộ nhận định đó không.',
  goals: [
    'Phân biệt sự thật (fact), ý kiến (opinion) và nhận định (claim)',
    'Chọn bằng chứng liên quan và biết khi nào là đủ',
    'Phân biệt tương quan với quan hệ nhân quả',
    'Viết một lập luận có Claim, Evidence và Reasoning',
  ],
  parts: [
    { term: 'Claim', vi: 'Nhận định', text: 'Học sinh dùng mạng xã hội trước khi ngủ thường ngủ kém hơn.', tone: 'coral' },
    { term: 'Evidence', vi: 'Bằng chứng', text: 'Trong một khảo sát, học sinh dùng mạng xã hội trước khi ngủ thường chấm giấc ngủ của mình thấp hơn.', tone: 'sky' },
    { term: 'Reasoning', vi: 'Lập luận nối hai phần', text: 'Khảo sát hỏi đúng nhóm người và đúng hai điều mà claim nói tới, nên nó cho thấy một mối liên hệ.', tone: 'yellow' },
  ],
  first: { label: 'Ngủ lâu hơn có làm bạn học tốt hơn không?', hint: 'Viết điều bạn đang nghĩ và lý do. Cuối bài bạn sẽ đọc lại. Có thể bỏ qua.', placeholder: 'Ví dụ: Có, vì ngủ đủ thì tỉnh táo hơn.', tips: ['Bạn nghĩ vậy vì đã thấy điều gì?'] },
  opening: {
    title: 'Claim, Evidence, Reasoning',
    lead: 'Bạn đã có câu hỏi, và đã có nguồn. Giờ là lúc hỏi: những gì mình đọc được có đủ để kết luận không?',
    parts: [
      {
        title: 'Ba loại câu bạn sẽ gặp',
        said: [
          [
            { term: 'Sự thật (fact)', text: 'Điều đã được kiểm chứng bằng bằng chứng đáng tin cậy.' },
            { term: 'Ý kiến (opinion)', text: 'Đánh giá riêng của một người.' },
            { term: 'Nhận định (claim)', text: 'Điều bạn cho là đúng và phải dùng bằng chứng để bảo vệ.' },
          ],
        ],
        ask: 'Khi đọc một câu, bạn hỏi điều gì trước?',
        note: 'Đây là sự thật, ý kiến hay nhận định?',
      },
      {
        title: 'Ba phần của một lập luận tốt',
        said: [
          [
            { term: 'Claim (nhận định)', text: 'Điều bạn muốn khẳng định.' },
            { term: 'Evidence (bằng chứng)', text: 'Thông tin bạn dùng để bảo vệ nhận định đó.' },
            { term: 'Reasoning (lập luận)', text: 'Phần giải thích vì sao bằng chứng ấy ủng hộ nhận định của bạn.' },
          ],
        ],
        ask: 'Chỉ có bằng chứng thôi đã đủ chưa?',
        note: 'Chưa. Nhận định cần bằng chứng, và bằng chứng cần lời giải thích.',
      },
      {
        title: 'Hai điều cần ở bằng chứng',
        said: [
          [
            { term: 'Liên quan', text: 'Đúng nhóm người và đúng điều đang bàn.' },
            { term: 'Đủ', text: 'Một con số hay một câu chuyện thường là chưa đủ.' },
          ],
        ],
        ask: 'Bằng chứng liên quan thì đã đủ chưa?',
        note: 'Liên quan chưa chắc đã đủ.',
      },
      {
        title: 'Chỗ dễ nhầm nhất',
        said: [
          [
            { term: 'Tương quan (correlation)', text: 'Hai yếu tố thay đổi cùng nhau.' },
            { term: 'Quan hệ nhân quả (causation)', text: 'Yếu tố này làm yếu tố kia thay đổi.' },
          ],
          'Chỉ dựa vào tương quan thì chưa thể kết luận có quan hệ nhân quả.',
        ],
        ask: 'Hai điều đi cùng nhau thì sao?',
        note: 'Đi cùng nhau không có nghĩa là gây ra nhau.',
      },
    ],
  },
  concepts: [
    { term: 'Fact, Opinion, Claim', vi: 'sự thật, ý kiến, nhận định', said: [
      [
        { term: 'Sự thật (fact)', text: 'Thông tin kiểm tra được bằng bằng chứng đáng tin cậy.' },
        { term: 'Ý kiến (opinion)', text: 'Niềm tin hoặc đánh giá riêng của một người.' },
        { term: 'Nhận định (claim)', text: 'Điều người nghiên cứu khẳng định và cố gắng bảo vệ bằng bằng chứng và lập luận.' },
      ],
      'Ba ví dụ:',
      [
        { term: '“Học sinh dùng mạng xã hội trung bình ba giờ mỗi ngày”', text: 'Là sự thật nếu có số liệu đáng tin cậy.' },
        { term: '“Mạng xã hội có hại”', text: 'Là ý kiến, trừ khi câu này được định nghĩa rõ và có bằng chứng.' },
        { term: '“Dùng mạng xã hội quá nhiều đi cùng với chất lượng giấc ngủ kém hơn”', text: 'Là nhận định, và cần bằng chứng.' },
      ],
    ], ask: 'Câu này là sự thật, ý kiến hay nhận định?', note: 'Sự thật: kiểm tra được. Ý kiến: đánh giá riêng. Nhận định: khẳng định cần được bảo vệ.' },
    { term: 'Claim', vi: 'nhận định', said: ['Nhận định (claim) nêu ý chính hoặc kết luận mà bạn muốn người đọc xem xét. Claim cần cụ thể và liên quan đến câu hỏi nghiên cứu.', 'Một câu mơ hồ như “Mạng xã hội ảnh hưởng đến học sinh” không cho biết nhiều. Một claim rõ hơn chỉ ra đúng mối quan hệ đang được bàn tới.'], ask: 'Ý chính đang được bảo vệ là gì?', note: 'Một khẳng định cụ thể, liên quan đến câu hỏi nghiên cứu.' },
    { term: 'Evidence', vi: 'bằng chứng', said: ['Bằng chứng (evidence) là thông tin dùng để bảo vệ nhận định. Đó có thể là số liệu thống kê, kết quả nghiên cứu, quan sát, phỏng vấn hoặc ví dụ đã được ghi lại.', 'Tuy nhiên, bằng chứng phải liên quan đến claim. Ví dụ, số liệu về thời gian học sinh dùng màn hình có ích khi bàn về thói quen dùng mạng xã hội, nhưng tự nó không chứng minh mạng xã hội làm giấc ngủ kém đi.'], ask: 'Thông tin nào bảo vệ claim?', note: 'Số liệu, kết quả nghiên cứu, quan sát, phỏng vấn hoặc ví dụ.' },
    { term: 'Reasoning', vi: 'lập luận', said: ['Lập luận (reasoning) giải thích bằng chứng ủng hộ nhận định như thế nào và vì sao. Nếu thiếu phần này, người đọc có thể không thấy bằng chứng liên quan gì đến nhận định.', 'Ví dụ, nếu nghiên cứu cho thấy học sinh dùng mạng xã hội trước khi ngủ thường có chất lượng giấc ngủ thấp hơn, phần lập luận cần giải thích vì sao phát hiện này liên quan đến mối quan hệ đang tìm hiểu.'], ask: 'Bằng chứng ủng hộ claim như thế nào?', note: 'Phần giải thích nối bằng chứng với claim.' },
    { term: 'Relevance', vi: 'mức độ liên quan', said: [
      'Bằng chứng có liên quan khi nó nói trực tiếp đến claim đang xét. Hãy kiểm tra ba điều:',
      [
        { term: 'Nhóm người', text: 'Số liệu về người lớn có thể không đúng với thanh thiếu niên, dù chủ đề giống nhau.' },
        { term: 'Biến số', text: 'Số liệu có đo đúng điều mà claim nói tới không?' },
        { term: 'Bối cảnh', text: 'Nơi chốn và hoàn cảnh có giống với claim không?' },
      ],
    ], ask: 'Bằng chứng có thật sự nói về claim không?', note: 'Đúng nhóm người, đúng biến số, đúng bối cảnh.' },
    { term: 'Sufficiency', vi: 'mức độ đầy đủ', said: [
      'Bằng chứng đầy đủ khi có đủ thông tin phù hợp để đưa ra kết luận. Một con số hoặc một nghiên cứu có thể chưa đủ để bảo vệ một claim rộng.',
      'Hãy xem xét:',
      [
        { text: 'Số lượng bằng chứng.' },
        { text: 'Chất lượng nghiên cứu.' },
        { text: 'Các phát hiện khác ủng hộ hay phản bác lập luận.' },
      ],
    ], ask: 'Đã đủ bằng chứng đáng tin cậy để kết luận chưa?', note: 'Xem số lượng, chất lượng và cả những phát hiện khác.' },
    { term: 'Correlation, Causation', vi: 'tương quan, nhân quả', said: [
      [
        { term: 'Tương quan (correlation)', text: 'Hai biến số thay đổi hoặc xuất hiện cùng nhau theo một cách nào đó.' },
        { term: 'Quan hệ nhân quả (causation)', text: 'Thay đổi ở biến số này làm biến số kia thay đổi.' },
      ],
      'Có tương quan chưa chứng minh được có quan hệ nhân quả. Ví dụ, học sinh ngủ lâu hơn cũng có thể có điểm cao hơn. Nhưng điều đó không chứng minh rằng ngủ lâu làm kết quả học tập tốt hơn.',
      'Những yếu tố khác có thể ảnh hưởng đến cả hai:',
      [
        { text: 'Thói quen học.' },
        { text: 'Căng thẳng.' },
        { text: 'Môi trường học.' },
      ],
    ], ask: 'Tương quan khác nhân quả ở đâu?', note: 'Đi cùng nhau chưa chứng minh được điều này gây ra điều kia.' },
    { term: 'Evidence-based Argument', vi: 'lập luận dựa trên bằng chứng', said: [
      'Một lập luận học thuật tốt nối ba yếu tố:',
      [
        { term: 'Claim (nhận định)', text: 'Điều bạn khẳng định.' },
        { term: 'Evidence (bằng chứng)', text: 'Điều bảo vệ khẳng định đó.' },
        { term: 'Reasoning (lập luận)', text: 'Lý do bằng chứng ấy ủng hộ nhận định của bạn.' },
      ],
      'Cả ba phải đi cùng nhau. Có bằng chứng mà thiếu lập luận thì người đọc khó thấy hai phần liên quan thế nào. Có nhận định mà thiếu bằng chứng thì đó chỉ là một lời khẳng định chưa có căn cứ.',
    ], ask: 'Một lập luận dựa trên bằng chứng gồm những gì?', note: 'Claim + Evidence + Reasoning' },
  ],
  words: [
    { term: 'Survey', vi: 'khảo sát', meaning: 'Hỏi nhiều người cùng một bộ câu hỏi.' },
    { term: 'Average', vi: 'số trung bình', meaning: 'Cộng các giá trị lại rồi chia cho số giá trị. Nếu chỉ nhìn số trung bình, bạn có thể bỏ qua những khác biệt lớn giữa từng người.' },
    { term: 'Trend', vi: 'xu hướng', meaning: 'Hướng đi chung của các số liệu, ví dụ càng ngủ lâu điểm càng cao.' },
    { term: 'Limitation', vi: 'giới hạn', meaning: 'Điều nghiên cứu chưa làm được, hoặc chưa trả lời được.' },
  ],
  rubric: {
    'evidence-relevance': { name: 'Mức độ liên quan của bằng chứng', meaning: 'Bằng chứng có nói đúng điều Claim nêu không?', levels: { 1: 'Chưa nêu bằng chứng liên quan đến Claim ở điểm nào.', 2: 'Bằng chứng cùng chủ đề nhưng chưa đúng nhóm người hoặc chưa đúng điều Claim nêu.', 3: 'Bằng chứng nói đúng nhóm người và đúng điều Claim nêu.', 4: 'Bằng chứng phù hợp, kèm lời giải thích vì sao không dùng những bằng chứng khác.' } },
    sufficiency: { name: 'Mức độ đầy đủ của bằng chứng', meaning: 'Bằng chứng có đủ để kết luận không?', levels: { 1: 'Chỉ dựa vào một ví dụ hoặc một câu chuyện.', 2: 'Có số liệu, nhưng kết luận rộng hơn những gì số liệu cho thấy.', 3: 'Kết luận tương xứng với số liệu hiện có.', 4: 'Kết luận tương xứng với số liệu và nêu rõ cần thêm bằng chứng nào.' } },
    'logical-reasoning': { name: 'Tính chặt chẽ của lập luận', meaning: 'Lập luận có nối được bằng chứng với Claim không?', levels: { 1: 'Nhắc lại Claim mà chưa giải thích.', 2: 'Có giải thích, nhưng xem mối tương quan là quan hệ nhân quả.', 3: 'Nối được Evidence với Claim và không khẳng định quá mức về nguyên nhân.', 4: 'Nối được Evidence với Claim và nêu một yếu tố khác có thể ảnh hưởng đến kết quả.' } },
  },
  reflection: { label: 'Lần tới nghe một nhận định, bạn sẽ hỏi gì trước?', hint: 'Viết một câu hỏi bạn thật sự sẽ dùng, khi đọc báo hoặc lướt mạng.' },
};

export const statementKinds: Kind[] = [
  { id: 'fact', name: 'Sự thật (Fact)', vi: '', meaning: 'Đã được xác nhận bằng bằng chứng đáng tin cậy.' },
  { id: 'opinion', name: 'Ý kiến (Opinion)', vi: '', meaning: 'Đánh giá riêng của một người.' },
  { id: 'claim', name: 'Nhận định (Claim)', vi: '', meaning: 'Cần bằng chứng để bảo vệ.' },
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
  { id: 'chart', short: 'Biểu đồ', show: 'chart', text: 'Biểu đồ: 24 học sinh trong khảo sát, mỗi chấm là một học sinh.', answer: 'support', why: 'Các chấm đi lên về bên phải, nên hai điều có xu hướng đi cùng nhau. Nhưng nhiều chấm nằm lệch, nên không phải ai cũng vậy.' },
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

/** The quiz of the reading: two things that rise together, and the third one behind them. */
export const months = [
  { name: 'T1', sun: 18, ice: 14, burn: 6 }, { name: 'T3', sun: 34, ice: 27, burn: 16 }, { name: 'T5', sun: 70, ice: 64, burn: 52 },
  { name: 'T7', sun: 92, ice: 88, burn: 74 }, { name: 'T9', sun: 56, ice: 50, burn: 38 }, { name: 'T11', sun: 26, ice: 22, burn: 10 },
];
export const guesses: Kind[] = [
  { id: 'ice', name: 'Kem gây cháy nắng', vi: '', meaning: 'Chưa chính xác. Hai con số cùng tăng chưa đủ để kết luận kem là nguyên nhân. Da bị cháy là do ánh nắng.' },
  { id: 'burn', name: 'Cháy nắng làm người ta ăn kem', vi: '', meaning: 'Chưa chính xác. Số liệu này không cho biết người bị cháy nắng có ăn kem nhiều hơn sau đó hay không.' },
  { id: 'third', name: 'Có một yếu tố thứ ba ảnh hưởng đến cả hai', vi: '', meaning: 'Chính xác! Tháng nắng nóng, người ta vừa ăn kem nhiều hơn, vừa dễ cháy nắng hơn.' },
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
