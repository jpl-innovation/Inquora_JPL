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
  lead: 'Một nhận định nghe có lý chưa chắc đã được bằng chứng chứng minh. Bài học giúp bạn đánh giá bằng chứng có liên quan và đủ sức hỗ trợ nhận định đến mức nào.',
  goals: [
    'Phân biệt sự thật (fact), ý kiến (opinion) và nhận định (Claim) trong một lập luận',
    'Lựa chọn bằng chứng phù hợp và đánh giá liệu bằng chứng đã đủ để hỗ trợ một nhận định hay chưa',
    'Phân biệt mối tương quan (correlation) và quan hệ nhân quả (causation), tránh kết luận nguyên nhân khi bằng chứng chưa đủ',
    'Xây dựng một lập luận theo mô hình Claim, Evidence, Reasoning (CER), trong đó giải thích rõ bằng chứng hỗ trợ nhận định như thế nào',
  ],
  parts: [
    { term: 'Claim', vi: 'Nhận định', text: 'Học sinh sử dụng mạng xã hội trước khi ngủ có xu hướng tự đánh giá chất lượng giấc ngủ thấp hơn.', tone: 'coral' },
    { term: 'Evidence', vi: 'Bằng chứng', text: 'Một khảo sát (ví dụ giả định) ghi nhận rằng nhóm học sinh sử dụng mạng xã hội trước khi ngủ có mức tự đánh giá chất lượng giấc ngủ thấp hơn nhóm không sử dụng.', tone: 'sky' },
    { term: 'Reasoning', vi: 'Giải thích lập luận', text: 'Khảo sát xem xét đúng hai yếu tố trong nhận định, ở đúng nhóm học sinh, nên kết quả có liên quan trực tiếp. Tuy nhiên, kết quả chỉ cho thấy hai yếu tố có mối liên hệ, chưa chứng minh mạng xã hội là nguyên nhân khiến chất lượng giấc ngủ giảm.', tone: 'yellow' },
  ],
  first: { label: 'Ngủ lâu hơn có làm bạn học tốt hơn không?', hint: 'Viết suy nghĩ ban đầu và lý do khiến bạn đưa ra nhận định đó. Cuối bài, bạn sẽ quay lại để xem cách hiểu của mình đã thay đổi như thế nào. Có thể bỏ qua.', placeholder: 'Ví dụ: Có, vì ngủ đủ thì tỉnh táo hơn.', tips: ['Bạn nghĩ vậy vì đã thấy điều gì?'] },
  opening: {
    title: 'Claim, Evidence, Reasoning',
    lead: 'Bạn đã có câu hỏi nghiên cứu và tìm được nguồn thông tin. Nhưng liệu những bằng chứng ấy có đủ để bảo vệ kết luận của bạn?',
    parts: [
      {
        title: 'Ba loại câu bạn sẽ gặp',
        said: [
          [
            { term: 'Sự thật (fact)', text: 'Thông tin có thể được kiểm tra và xác minh bằng bằng chứng.' },
            { term: 'Ý kiến (opinion)', text: 'Đánh giá riêng của một người.' },
            { term: 'Nhận định (Claim)', text: 'Khẳng định hoặc kết luận mà bạn đưa ra và cần bảo vệ bằng bằng chứng cùng lập luận.' },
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
            { term: 'Reasoning (giải thích lập luận)', text: 'Phần giải thích vì sao bằng chứng ấy ủng hộ nhận định của bạn.' },
          ],
        ],
        ask: 'Chỉ có bằng chứng thôi đã đủ chưa?',
        note: 'Chưa. Nhận định cần bằng chứng, và bằng chứng cần lời giải thích.',
      },
      {
        title: 'Hai điều cần ở bằng chứng',
        said: [
          [
            { term: 'Liên quan', text: 'Đúng nhóm người, đúng biến số và đúng điều đang bàn.' },
            { term: 'Đủ', text: 'Một con số hoặc một ví dụ riêng lẻ thường chưa đủ để bảo vệ một kết luận rộng.' },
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
        { term: 'Sự thật (fact)', text: 'Thông tin có thể được kiểm tra và xác minh bằng bằng chứng.' },
        { term: 'Ý kiến (opinion)', text: 'Niềm tin hoặc đánh giá riêng của một người.' },
        { term: 'Nhận định (Claim)', text: 'Khẳng định hoặc kết luận mà người nghiên cứu đưa ra và cần bảo vệ bằng bằng chứng cùng lập luận.' },
      ],
      'Ba ví dụ:',
      [
        { term: '“Học sinh dùng mạng xã hội trung bình ba giờ mỗi ngày”', text: 'Là sự thật nếu có số liệu đáng tin cậy.' },
        { term: '“Lướt mạng xã hội trước khi ngủ thật phí thời gian”', text: 'Là ý kiến, vì “phí thời gian” là đánh giá riêng của mỗi người.' },
        { term: '“Mạng xã hội làm giảm chất lượng giấc ngủ của học sinh”', text: 'Là nhận định, vì đây là khẳng định cần được kiểm chứng bằng bằng chứng.' },
      ],
    ], ask: '“Học thêm buổi tối làm học sinh ngủ ít hơn” là loại câu nào?', note: 'Nhận định. Câu này khẳng định một điều cần có bằng chứng thì mới bảo vệ được.' },
    { term: 'Claim', vi: 'nhận định', said: [
      'Nhận định (Claim) nêu ý chính hoặc kết luận mà bạn muốn người đọc xem xét. Claim cần cụ thể và liên quan đến câu hỏi nghiên cứu.',
      'Hãy so sánh hai câu:',
      [
        { term: 'Còn mơ hồ', text: '“Mạng xã hội ảnh hưởng đến học sinh.” Câu này chưa nói rõ ảnh hưởng đến điều gì, ở nhóm học sinh nào.' },
        { term: 'Cụ thể hơn', text: '“Việc sử dụng mạng xã hội trước khi ngủ có mối liên hệ với chất lượng giấc ngủ thấp hơn ở học sinh THPT.”' },
      ],
    ], ask: 'Bạn sẽ sửa câu “Điện thoại không tốt cho học sinh” thế nào?', note: 'Nói rõ dùng điện thoại lúc nào, liên hệ với điều gì và ở nhóm học sinh nào.' },
    { term: 'Evidence', vi: 'bằng chứng', said: [
      'Bằng chứng (Evidence) là thông tin dùng để bảo vệ nhận định. Đó có thể là số liệu thống kê, kết quả nghiên cứu, quan sát, phỏng vấn hoặc ví dụ đã được ghi lại.',
      'Bằng chứng phải nói đúng điều mà Claim nêu. Ví dụ, hai số liệu dưới đây nghe giống nhau nhưng không tương đương:',
      [
        { term: 'Thời gian sử dụng màn hình', text: 'Gồm cả học trực tuyến, xem phim và chơi game.' },
        { term: 'Thời gian sử dụng mạng xã hội', text: 'Chỉ là một phần trong số đó.' },
      ],
    ], ask: 'Claim nói về mạng xã hội. Dùng số giờ nhìn màn hình làm bằng chứng được không?', note: 'Chưa đủ. Số giờ đó gồm cả nhiều việc khác. Bạn cần số liệu riêng về thời gian dùng mạng xã hội.' },
    { term: 'Reasoning', vi: 'giải thích lập luận', said: [
      'Phần giải thích lập luận (Reasoning) cho biết bằng chứng ủng hộ nhận định như thế nào và vì sao. Nếu thiếu phần này, người đọc có thể không thấy bằng chứng liên quan gì đến nhận định.',
      'Ví dụ, một nghiên cứu cho thấy học sinh dùng mạng xã hội trước khi ngủ thường có chất lượng giấc ngủ thấp hơn. Phần Reasoning cần nói rõ hai điều:',
      [
        { term: 'Vì sao kết quả này ủng hộ Claim', text: 'Kết quả cho thấy mối liên hệ giữa đúng hai yếu tố đang được nghiên cứu.' },
        { term: 'Điều chưa thể kết luận', text: 'Kết quả chưa cho biết yếu tố này có gây ra yếu tố kia hay không.' },
      ],
    ], ask: 'Đã có số liệu rồi, vì sao vẫn cần giải thích?', note: 'Để người đọc thấy số liệu ủng hộ Claim ở điểm nào, và chưa chứng minh được điều gì.' },
    { term: 'Relevance', vi: 'mức độ liên quan', said: [
      'Bằng chứng có liên quan khi nó nói trực tiếp đến Claim đang xét. Hãy kiểm tra ba điều:',
      [
        { term: 'Nhóm người', text: 'Số liệu về người lớn có thể không đúng với thanh thiếu niên, dù chủ đề giống nhau.' },
        { term: 'Biến số', text: 'Số liệu có đo đúng điều mà Claim nói tới không?' },
        { term: 'Bối cảnh', text: 'Nơi chốn và hoàn cảnh có giống với Claim không? Ví dụ, nghiên cứu tại một trường học chưa chắc đại diện cho học sinh trên toàn quốc.' },
      ],
    ], ask: 'Claim nói về học sinh THPT. Khảo sát sinh viên đại học có phù hợp không?', note: 'Chưa phù hợp, vì khác nhóm người. Hãy tìm khảo sát về học sinh THPT.' },
    { term: 'Sufficiency', vi: 'mức độ đầy đủ', said: [
      'Bằng chứng đầy đủ khi có đủ thông tin phù hợp để đưa ra kết luận. Một con số hoặc một nghiên cứu có thể chưa đủ để bảo vệ một Claim rộng.',
      'Hãy xem xét:',
      [
        { text: 'Số lượng bằng chứng.' },
        { text: 'Chất lượng nghiên cứu.' },
        { text: 'Các nghiên cứu khác nhau có cho kết quả nhất quán không.' },
        { text: 'Có bằng chứng trái chiều nào không.' },
      ],
      'Liên quan và đầy đủ là hai điều khác nhau. Hãy so sánh hai khảo sát cho một Claim về học sinh THPT cả nước:',
      [
        { term: 'Liên quan nhưng chưa đủ', text: 'Khảo sát 30 học sinh của một lớp 10. Đúng nhóm người, nhưng quá ít để nói về học sinh cả nước.' },
        { term: 'Nhiều nhưng không liên quan', text: 'Khảo sát 5.000 người đi làm. Số người rất lớn, nhưng không phải học sinh THPT.' },
      ],
    ], ask: 'Bạn hỏi 30 bạn cùng lớp. Đã kết luận được về mọi học sinh THPT chưa?', note: 'Chưa. Bằng chứng này có liên quan nhưng chưa đủ. Bạn chỉ nên nói về 30 bạn đã trả lời.' },
    { term: 'Correlation, Causation', vi: 'tương quan, nhân quả', said: [
      [
        { term: 'Tương quan (correlation)', text: 'Hai biến số có xu hướng thay đổi cùng nhau.' },
        { term: 'Quan hệ nhân quả (causation)', text: 'Thay đổi ở biến số này làm biến số kia thay đổi.' },
      ],
      'Khi so sánh hai biến số, bạn có thể gặp ba trường hợp:',
      [
        { term: 'Tương quan thuận', text: 'Hai biến số có xu hướng cùng tăng hoặc cùng giảm.' },
        { term: 'Tương quan nghịch', text: 'Một biến số tăng thì biến số kia có xu hướng giảm.' },
        { term: 'Không có tương quan', text: 'Khi biến số này thay đổi, biến số kia không tăng hay giảm theo một xu hướng rõ ràng.' },
      ],
      'Có tương quan chưa chứng minh được có quan hệ nhân quả. Ví dụ, học sinh dùng mạng xã hội nhiều trước khi ngủ có thể ngủ kém hơn. Nhưng những yếu tố khác cũng có thể ảnh hưởng đến cả hai:',
      [
        { text: 'Căng thẳng.' },
        { text: 'Lịch học.' },
        { text: 'Thói quen sinh hoạt của gia đình.' },
      ],
    ], ask: 'Học sinh ngủ lâu hơn có điểm cao hơn. Ngủ lâu đã là nguyên nhân chưa?', note: 'Chưa kết luận được. Hai điều có mối liên hệ, nhưng mức căng thẳng hay thói quen học cũng có thể ảnh hưởng đến cả hai.' },
    { term: 'Evidence-based Argument', vi: 'lập luận dựa trên bằng chứng', said: [
      'Một lập luận học thuật tốt nối ba phần: Claim, Evidence và Reasoning. Dưới đây là một ví dụ hoàn chỉnh, với số liệu giả định:',
      [
        { term: 'Claim (nhận định)', text: 'Ở trường được khảo sát, học sinh sử dụng mạng xã hội trước khi ngủ có xu hướng tự đánh giá chất lượng giấc ngủ thấp hơn.' },
        { term: 'Evidence (bằng chứng)', text: 'Trong 200 học sinh của trường, nhóm dùng mạng xã hội trước khi ngủ tự chấm giấc ngủ trung bình 5,8 trên 10. Nhóm không dùng chấm 7,1.' },
        { term: 'Reasoning (giải thích lập luận)', text: 'Khảo sát hỏi đúng nhóm học sinh và đúng hai yếu tố trong Claim, nên chênh lệch này cho thấy một mối liên hệ. Kết quả chưa chứng minh mạng xã hội gây ra ngủ kém, vì căng thẳng cũng có thể ảnh hưởng đến cả hai.' },
      ],
      'Cả ba phần phải đi cùng nhau. Có bằng chứng mà không giải thích thì người đọc khó thấy bằng chứng liên quan đến nhận định thế nào. Có nhận định mà thiếu bằng chứng thì đó chỉ là lời khẳng định chưa có căn cứ.',
    ], ask: 'Trong ví dụ này, vì sao Claim chỉ nói về “trường được khảo sát”?', note: 'Vì bằng chứng chỉ đến từ trường đó. Claim không nên rộng hơn bằng chứng.' },
  ],
  words: [
    { term: 'Survey', vi: 'khảo sát', meaning: 'Hỏi nhiều người cùng một bộ câu hỏi.' },
    { term: 'Average', vi: 'số trung bình', meaning: 'Cộng các giá trị lại rồi chia cho số giá trị. Nếu chỉ nhìn số trung bình, bạn có thể bỏ qua những khác biệt lớn giữa từng người.' },
    { term: 'Trend', vi: 'xu hướng', meaning: 'Hướng đi chung của các số liệu, ví dụ càng ngủ lâu điểm càng cao.' },
    { term: 'Limitation', vi: 'giới hạn', meaning: 'Điều nghiên cứu chưa làm được, hoặc chưa trả lời được.' },
  ],
  rubric: {
    'evidence-relevance': { name: 'Mức độ liên quan của bằng chứng', meaning: 'Bằng chứng có nói đúng điều Claim nêu không?', tip: 'So từng bằng chứng với Claim: có đúng nhóm người, đúng biến số và đúng bối cảnh không? Bỏ bằng chứng không khớp.', levels: { 1: 'Chưa nêu bằng chứng liên quan đến Claim ở điểm nào.', 2: 'Bằng chứng cùng chủ đề nhưng chưa đúng nhóm người hoặc chưa đúng điều Claim nêu.', 3: 'Bằng chứng nói đúng nhóm người và đúng điều Claim nêu.', 4: 'Bằng chứng phù hợp, kèm lời giải thích vì sao không dùng những bằng chứng khác.' } },
    sufficiency: { name: 'Mức độ đầy đủ của bằng chứng', meaning: 'Bằng chứng có đủ để kết luận không?', tip: 'Đọc lại Claim và tìm chữ nói rộng hơn số liệu, như “mọi học sinh” hay “luôn luôn”. Thu hẹp câu đó, hoặc tìm thêm bằng chứng.', levels: { 1: 'Chỉ dựa vào một ví dụ hoặc một câu chuyện.', 2: 'Có số liệu, nhưng kết luận rộng hơn những gì số liệu cho thấy.', 3: 'Kết luận tương xứng với số liệu hiện có.', 4: 'Kết luận tương xứng với số liệu và nêu rõ cần thêm bằng chứng nào.' } },
    'logical-reasoning': { name: 'Tính chặt chẽ của lập luận', meaning: 'Lập luận có nối được bằng chứng với Claim không?', tip: 'Viết thêm một câu bắt đầu bằng “Bằng chứng này ủng hộ Claim vì…”, rồi một câu nêu yếu tố khác có thể ảnh hưởng đến kết quả.', levels: { 1: 'Nhắc lại Claim mà chưa giải thích.', 2: 'Có giải thích, nhưng xem mối tương quan là quan hệ nhân quả.', 3: 'Nối được Evidence với Claim và không khẳng định quá mức về nguyên nhân.', 4: 'Nối được Evidence với Claim và nêu một yếu tố khác có thể ảnh hưởng đến kết quả.' } },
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
  { id: 'support', name: 'Ủng hộ', vi: 'Claim', meaning: 'Cho thấy Claim có thể đúng.' },
  { id: 'careful', name: 'Cần cẩn thận', vi: 'với Claim', meaning: 'Cho thấy có thể còn lý do khác.' },
  { id: 'off', name: 'Không liên quan', vi: 'để bên ngoài', meaning: 'Sai nhóm người, hoặc nói chuyện khác.' },
];
export type EvidenceItem = Item & { short: string; show?: 'table' | 'chart' };
export const evidence: EvidenceItem[] = [
  { id: 'table', short: 'Bảng điểm', show: 'table', text: 'Bảng: giờ ngủ và điểm trung bình của 120 học sinh.', answer: 'support', why: 'Đúng nhóm người, đúng hai điều mà Claim nói. Nhóm ngủ lâu hơn có điểm trung bình cao hơn.' },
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
  { id: 'one', text: 'Bạn mình ngủ 9 tiếng và được 9 điểm. Vậy ngủ nhiều thì điểm cao.', answer: 'short', why: 'Một trường hợp cá nhân không đủ để khái quát thành kết luận chung.' },
  { id: 'link', text: 'Trong 120 học sinh, nhóm ngủ lâu hơn có điểm trung bình cao hơn. Vậy ở nhóm này, giờ ngủ và điểm số có liên quan với nhau.', answer: 'enough', why: 'Kết luận giới hạn trong nhóm được khảo sát và chỉ khẳng định mối liên hệ.' },
  { id: 'cause', text: 'Trong 120 học sinh, nhóm ngủ lâu hơn có điểm trung bình cao hơn. Vậy ngủ thêm một giờ sẽ làm điểm tăng.', answer: 'short', why: 'Khảo sát này không chứng minh được quan hệ nhân quả, cũng không cho biết điểm sẽ tăng bao nhiêu khi ngủ thêm một giờ.' },
];

/** The quiz of the reading: two things that rise together, and the third one behind them. */
export const months = [
  { name: 'T1', sun: 18, ice: 14, burn: 6 }, { name: 'T3', sun: 34, ice: 27, burn: 16 }, { name: 'T5', sun: 70, ice: 64, burn: 52 },
  { name: 'T7', sun: 92, ice: 88, burn: 74 }, { name: 'T9', sun: 56, ice: 50, burn: 38 }, { name: 'T11', sun: 26, ice: 22, burn: 10 },
];
export const guesses: Kind[] = [
  { id: 'ice', name: 'Kem gây cháy nắng', vi: '', meaning: 'Chưa hợp lý. Hai con số cùng tăng chỉ cho thấy chúng có tương quan, chưa đủ để kết luận kem là nguyên nhân. Da bị cháy là do tia cực tím trong ánh nắng.' },
  { id: 'burn', name: 'Cháy nắng làm người ta ăn kem', vi: '', meaning: 'Đây mới là một giả thuyết, chưa được chứng minh. Số liệu theo tháng không cho biết người bị cháy nắng có ăn kem nhiều hơn sau đó hay không.' },
  { id: 'third', name: 'Thời tiết nắng nóng có thể làm tăng cả nhu cầu mua kem và nguy cơ cháy nắng', vi: '', meaning: 'Hợp lý nhất! Hãy xem biểu đồ thứ ba: những tháng nắng mạnh cũng là những tháng bán nhiều kem và có nhiều ca cháy nắng. Thời tiết có thể là yếu tố thứ ba, ảnh hưởng đến cả hai điều còn lại.' },
];
/** A new case to try the idea on: does each sentence speak of a link, or of a cause? shortcut: written by INQUORA, the team replaces it with its own. */
export const linkKinds: Kind[] = [
  { id: 'link', name: 'Mối liên hệ', vi: 'tương quan', meaning: 'Hai điều thường đi cùng nhau.' },
  { id: 'cause', name: 'Nguyên nhân', vi: 'nhân quả', meaning: 'Điều này làm điều kia thay đổi.' },
];
export const linkOrCause: Item[] = [
  { id: 'tend', text: 'Ở trường này, học sinh đến thư viện nhiều hơn có xu hướng đạt điểm Ngữ văn cao hơn.', answer: 'link', why: '“Có xu hướng” chỉ nói hai điều thường đi cùng nhau. Khảo sát này đủ để bạn viết như vậy.' },
  { id: 'raise', text: 'Đến thư viện giúp học sinh tăng điểm Ngữ văn.', answer: 'cause', why: '“Giúp tăng” nói về nguyên nhân. Khảo sát này chưa đủ: bạn nào thích đọc sách có thể vừa hay đến thư viện, vừa học tốt môn Ngữ văn.' },
  { id: 'together', text: 'Số lần đến thư viện và điểm Ngữ văn có tương quan thuận.', answer: 'link', why: '“Tương quan thuận” nghĩa là hai điều có xu hướng cùng tăng hoặc cùng giảm. Câu này không nói điều nào gây ra điều nào.' },
  { id: 'force', text: 'Nếu trường yêu cầu mọi học sinh đến thư viện, điểm Ngữ văn sẽ tăng.', answer: 'cause', why: 'Câu này dự đoán rằng việc đến thư viện sẽ làm điểm tăng, nên vẫn nói về nguyên nhân. Khảo sát này chưa kiểm tra điều đó.' },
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
