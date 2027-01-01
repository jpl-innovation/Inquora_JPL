import type { Item, Kind, LessonContent } from '../lesson-type.ts';

/** Made up. The same article as in The Source Detective. */
export const exampleRef = {
  type: 'article', authors: 'Nguyễn, Minh An\nTrần, Thu Hà', year: '2024', title: 'Dùng mạng xã hội trước khi ngủ và chất lượng giấc ngủ của học sinh THPT',
  place: 'Tạp chí Giấc ngủ Học đường', volume: '12', issue: '2', pages: '45-60', link: '',
};
/** Three real papers, chosen by the team. Every quoted sentence was compared with the paper itself on 2026-12-30. */
export const sourcesVi = {
  quiz: {
    type: 'article', authors: 'Buckhalt, Joseph A.', year: '2011', title: 'Insufficient sleep and the socioeconomic status achievement gap',
    place: 'Child Development Perspectives', volume: '5', issue: '1', pages: '59-65', link: 'https://doi.org/10.1111/j.1750-8606.2010.00151.x',
  },
  rewrite: {
    type: 'article', authors: 'Nguyễn, Tuấn Anh\nDương, Quý Sỹ\nĐào, Xuân Vinh', year: '2024', title: 'Đặc điểm chất lượng giấc ngủ ở sinh viên Trường Cao đẳng Y tế Lâm Đồng trong năm học 2023 - 2024',
    place: 'Tạp chí Nghiên cứu Y học', volume: '178', issue: '5', pages: '276-285', link: 'https://doi.org/10.52852/tcncyh.v178i5.2351',
  },
  find: {
    type: 'article', authors: 'Trần, Ngọc Trúc Quỳnh\nKim, Xuân Loan\nMai, Thị Thanh Thúy', year: '2016', title: 'Chất lượng giấc ngủ và các yếu tố liên quan ở sinh viên ngành Y học dự phòng, Đại học Y Dược Thành phố Hồ Chí Minh',
    place: 'Tạp chí Y học Thành phố Hồ Chí Minh', volume: '20', issue: 'Phụ bản 1', pages: '261-267', link: 'https://tapchiyhoctphcm.vn/upload/2016/20%201y%20te%20cong%20cong/261.pdf',
  },
};
/** Word for word from the discussion of the paper `sourcesVi.rewrite`. */
export const original = 'Nhiều nghiên cứu cho thấy rằng tình trạng thiếu ngủ ở sinh viên y khoa dẫn đến buồn ngủ vào ban ngày và đã góp phần gây ra sai sót y khoa, tai nạn giao thông đường bộ và giảm kết quả học tập.';
/** What work saved before 2026-12-30 was rewritten from. */
export const oldOriginal = 'Khi ngủ đủ giấc, học sinh tập trung tốt hơn trong lớp và ghi nhớ bài lâu hơn. Ngược lại, thiếu ngủ nhiều ngày liền khiến các em dễ mệt và khó theo kịp bài giảng.';
/** Word for word from page 262 of the paper `sourcesVi.find`. */
export const findOriginal = 'Đối với sinh viên, giấc ngủ đóng vai trò quan trọng trong việc củng cố trí nhớ và học tập.';

export const lesson: LessonContent = {
  titles: {
    intro: 'Trích dẫn và tài liệu tham khảo học thuật', concepts: 'Trích dẫn thế nào cho đúng',
    simulation: 'Citation Builder', 'self-assessment': 'Tự đánh giá cách bạn ghi nguồn', reflection: 'Nhìn lại cách bạn ghi nguồn', save: 'Lưu phần trích dẫn',
  },
  tryIt: 'Thử phân biệt ba cách viết',
  lead: 'Khi sử dụng thông tin, ý tưởng hoặc lập luận từ tài liệu của người khác, bạn cần ghi rõ nguồn. Việc trích dẫn giúp người đọc kiểm tra thông tin và ghi nhận đóng góp của tác giả.',
  goals: [
    'Giải thích vì sao cần trích dẫn trong nghiên cứu học thuật.',
    'Phân biệt trích dẫn trong bài (in-text citation) và danh mục tài liệu tham khảo (reference list).',
    'Phân biệt trích dẫn trực tiếp (direct quotation) và diễn giải (paraphrasing).',
    'Nhận biết đạo văn (plagiarism) và các lỗi trích dẫn thường gặp.',
    'Thực hiện trích dẫn và lập danh mục tài liệu tham khảo theo chuẩn APA 7th edition.',
  ],
  parts: [
    { term: 'In-text citation', vi: 'Trích dẫn trong bài', text: 'Đặt ngay chỗ bạn dùng ý của người khác, gồm họ tác giả và năm. Có hai dạng (nguồn trong ví dụ là nguồn giả định):', tone: 'yellow', samples: [
      { name: 'Trích dẫn trong ngoặc đơn (Parenthetical)', text: 'Học sinh dùng mạng xã hội nhiều trước khi ngủ thường tự đánh giá giấc ngủ thấp hơn (Nguyễn & Trần, 2024).' },
      { name: 'Trích dẫn tường thuật (Narrative)', text: 'Theo Nguyễn và Trần (2024), học sinh dùng mạng xã hội nhiều trước khi ngủ thường tự đánh giá giấc ngủ thấp hơn.' },
    ] },
    { term: 'Reference list', vi: 'Danh mục ở cuối bài', text: 'Đặt ở cuối bài, ghi đầy đủ để ai cũng tìm lại được nguồn. Mỗi nguồn đã trích trong bài có một mục:', tone: 'green', samples: [{ name: 'Nguyễn & Trần, 2024', text: exampleRef }] },
  ],
  first: { label: 'Lần gần nhất làm bài, bạn ghi nguồn thế nào?', hint: 'Ghi lại cách làm thực tế của bạn để đối chiếu ở cuối bài (tùy chọn).', placeholder: 'Ví dụ: Mình dán đường link ở cuối bài.', tips: ['Bạn ghi gì: đường dẫn, nhan đề, hay không ghi?'] },
  opening: {
    title: 'Vai trò và nguyên tắc của trích dẫn học thuật',
    lead: 'Trong quá trình viết học thuật, việc kế thừa và phát triển ý tưởng từ các nghiên cứu đi trước là điều tất yếu, với điều kiện người viết phải ghi nhận rõ ràng nguồn gốc của những ý tưởng đó.',
    parts: [
      {
        title: 'Hai phần luôn song hành',
        said: [
          [
            { term: 'Trích dẫn trong bài (Citation)', text: 'Ghi nhận nguồn ngay tại vị trí sử dụng thông tin.' },
            { term: 'Danh mục tài liệu tham khảo (Referencing)', text: 'Cung cấp đầy đủ thông tin xuất bản ở cuối bài.' },
          ],
        ],
        ask: 'Hai phần này cần khớp nhau thế nào?',
        note: 'Nguồn nào đã trích trong bài thì phải có trong danh mục ở cuối bài, và ngược lại.',
      },
      {
        title: 'Hai cách đưa ý tưởng của tác giả khác vào bài',
        said: [
          [
            { term: 'Trích dẫn trực tiếp (Quotation)', text: 'Sao chép nguyên văn từ ngữ của tài liệu gốc, đặt trong dấu ngoặc kép và ghi nguồn kèm số trang nếu có. Đoạn từ 40 từ trở lên được tách thành khối riêng, không dùng ngoặc kép.' },
            { term: 'Diễn giải (Paraphrasing)', text: 'Trình bày lại ý tưởng của tác giả khác bằng ngôn từ và cấu trúc câu của riêng bạn, đồng thời vẫn bắt buộc phải ghi nhận nguồn gốc.' },
          ],
        ],
        ask: 'Đã diễn giải rồi thì có cần ghi nguồn không?',
        note: 'Có. Bắt buộc phải ghi nguồn ngay cả khi đã diễn giải bằng ngôn từ của bản thân.',
      },
      {
        title: 'Diễn giải thế nào cho hiệu quả',
        said: [
          'Việc chỉ thay thế một vài từ bằng từ đồng nghĩa không được xem là diễn giải hợp lệ. Bạn cần:',
          [
            { text: 'Đọc hiểu thấu đáo nội dung gốc.' },
            { text: 'Tạm đóng tài liệu.' },
            { text: 'Trình bày lại ý tưởng một cách tự nhiên, mạch lạc theo cách hiểu của bản thân.' },
          ],
        ],
        ask: 'Đổi vài từ đã là diễn giải chưa?',
        note: 'Chưa. Hãy hiểu trước, rồi viết lại theo cách của bạn.',
      },
      {
        title: 'Đạo văn (Plagiarism)',
        said: [
          'Đạo văn là sử dụng một trong những điều sau của người khác mà không ghi nhận nguồn phù hợp:',
          [
            { text: 'Từ ngữ.' },
            { text: 'Ý tưởng.' },
            { text: 'Công trình nghiên cứu.' },
          ],
        ],
        ask: 'Làm sao để tránh đạo văn?',
        note: 'Luôn trích dẫn nguồn khi sử dụng từ ngữ, ý tưởng hoặc thông tin của người khác.',
      },
    ],
  },
  concepts: [
    { term: 'Citation', vi: 'trích dẫn', said: ['Trích dẫn (citation) là việc ghi nhận nguồn gốc của thông tin, ý tưởng hoặc lập luận được dùng trong một bài viết học thuật.', 'Nhờ trích dẫn, người đọc biết thông tin đến từ đâu và kiểm tra được bằng chứng đứng sau mỗi ý. Trích dẫn cũng ghi nhận đóng góp của các nhà nghiên cứu khác.'], ask: 'Vì sao cần trích dẫn?', note: 'Để ghi nhận nguồn, củng cố lập luận và giúp người đọc kiểm tra thông tin.' },
    { term: 'Citation vs. Referencing', vi: 'trích dẫn trong bài và lập danh mục', said: [
      [
        { term: 'Trích dẫn trong bài (citation)', text: 'Ghi nhận nguồn ngay trong nội dung bài viết.' },
        { term: 'Lập danh mục tài liệu tham khảo (referencing)', text: 'Cung cấp đầy đủ thông tin xuất bản của nguồn đó để người đọc tìm lại được.' },
      ],
      'Hai việc này luôn đi cùng nhau và giúp bài viết học thuật minh bạch.',
    ], ask: 'Trích dẫn trong bài khác danh mục tài liệu tham khảo thế nào?', note: 'Trích dẫn: ghi nhận ngay trong bài. Danh mục: thông tin đầy đủ của nguồn, đặt ở cuối bài.' },
    { term: 'In-text citation', vi: 'trích dẫn trong bài', said: ['Trích dẫn trong bài (in-text citation) nằm ngay trong câu hoặc đoạn có dùng thông tin từ một nguồn khác.', 'Theo APA, phần này thường gồm họ tác giả và năm xuất bản, ví dụ: (Smith, 2022). Nhờ đó, người đọc nối được một ý trong bài với đúng mục của nó trong danh mục tài liệu tham khảo.'], ask: 'Trích dẫn trong bài đặt ở đâu?', note: 'Ngay trong nội dung bài viết (Tác giả, Năm).' },
    { term: 'Reference list', vi: 'danh mục tài liệu tham khảo', said: [
      'Danh mục tài liệu tham khảo (reference list) nằm ở cuối bài viết và cung cấp thông tin đầy đủ của các nguồn đã được trích dẫn trong bài.',
      'Tùy loại nguồn, thông tin có thể gồm:',
      [
        { text: 'Tên tác giả.' },
        { text: 'Năm xuất bản.' },
        { text: 'Nhan đề.' },
        { text: 'Tên tạp chí hoặc nhà xuất bản.' },
        { text: 'DOI hoặc URL nếu có.' },
      ],
    ], ask: 'Người đọc tìm thông tin đầy đủ của nguồn ở đâu?', note: 'Trong danh mục tài liệu tham khảo ở cuối bài.' },
    { term: 'Direct quotation', vi: 'trích dẫn trực tiếp', said: [
      'Trích dẫn trực tiếp (direct quotation) là chép lại nguyên văn một phần của tài liệu gốc.',
      [
        { term: 'Đoạn dưới 40 từ', text: 'Đặt phần trích trong dấu ngoặc kép và ghi nguồn, kèm số trang nếu có.' },
        { term: 'Đoạn từ 40 từ trở lên', text: 'Tách thành một khối riêng, lùi lề, không dùng dấu ngoặc kép, và vẫn ghi nguồn.' },
      ],
      'Cách này hữu ích khi từ ngữ gốc đặc biệt quan trọng. Nhưng nếu trích nguyên văn quá nhiều, phần phân tích của chính bạn sẽ yếu đi.',
    ], ask: 'Bạn có chép đúng từng chữ của bản gốc không?', note: 'Nếu có, hãy ghi nguồn. Dưới 40 từ thì dùng dấu ngoặc kép, từ 40 từ trở lên thì tách thành khối riêng.' },
    { term: 'Paraphrasing', vi: 'diễn giải', said: ['Diễn giải (paraphrasing) là trình bày ý của tác giả khác bằng từ ngữ và cấu trúc câu của bạn, đồng thời giữ nguyên ý nghĩa ban đầu.', 'Để diễn giải tốt, bạn cần hiểu đoạn gốc trước khi viết lại. Chỉ thay vài từ bằng từ đồng nghĩa là chưa đủ. Bạn vẫn phải ghi nguồn, vì ý tưởng đó thuộc về tác giả khác.'], ask: 'Ý đó đã được viết lại bằng lời của bạn chưa?', note: 'Nếu rồi, đó là diễn giải, và bạn vẫn phải ghi nguồn.' },
    { term: 'Plagiarism', vi: 'đạo văn', said: [
      'Đạo văn (plagiarism) là trình bày từ ngữ, ý tưởng hoặc công trình của người khác như của mình mà không ghi nhận nguồn phù hợp.',
      'Đó có thể là:',
      [
        { text: 'Chép nguyên văn mà không dùng dấu ngoặc kép và ghi nguồn.' },
        { text: 'Diễn giải mà không trích dẫn.' },
        { text: 'Dùng công trình của người khác mà không ghi công.' },
      ],
      'Trích dẫn đúng và diễn giải có trách nhiệm giúp bạn tránh đạo văn.',
    ], ask: 'Đạo văn là gì?', note: 'Dùng công trình của người khác mà không ghi nhận đúng cách.' },
    { term: 'APA 7th edition', vi: 'chuẩn trích dẫn', said: [
      'APA 7th edition là một chuẩn trích dẫn học thuật thường dùng trong khoa học xã hội và nhiều lĩnh vực nghiên cứu khác. Chuẩn này đưa ra quy tắc thống nhất cho trích dẫn trong bài và danh mục tài liệu tham khảo.',
      'Có hai dạng trích dẫn trong bài cơ bản:',
      [
        { term: 'Trích dẫn trong ngoặc đơn (parenthetical citation)', text: 'Đặt cả họ tác giả và năm trong ngoặc đơn, ví dụ (Smith, 2022).' },
        { term: 'Trích dẫn tường thuật (narrative citation)', text: 'Đưa tên tác giả vào câu, ví dụ: Smith (2022) cho rằng…' },
      ],
    ], ask: 'Bài học này dùng chuẩn trích dẫn nào?', note: 'APA 7th edition.' },
    { term: 'Source information', vi: 'thông tin nguồn', said: [
      'Thông tin nguồn (source information) là những thông tin cần có để ghi một tài liệu tham khảo chính xác:',
      [
        { text: 'Tên tác giả.' },
        { text: 'Năm xuất bản.' },
        { text: 'Nhan đề.' },
        { text: 'Tên nhà xuất bản hoặc tạp chí.' },
        { text: 'DOI hoặc URL nếu có.' },
      ],
      'Nếu thông tin bị thiếu hoặc sai, người đọc sẽ khó tìm lại nguồn gốc.',
    ], ask: 'Cần ghi lại những thông tin nào?', note: 'Tác giả, năm, nhan đề, thông tin xuất bản, DOI hoặc URL.' },
  ],
  words: [
    { term: 'Author', vi: 'tác giả', meaning: 'Người viết. Có khi là cả một tổ chức.' },
    { term: 'Volume, Issue', vi: 'tập, số', meaning: 'Nhiều tạp chí gom các số xuất bản trong một năm thành một tập. Mỗi tập thường có nhiều số.' },
    { term: 'DOI', vi: 'mã của bài báo', meaning: 'Mã định danh cố định giúp bạn tìm lại bài báo ngay cả khi địa chỉ trang web thay đổi.' },
    { term: 'n.d.', vi: 'không rõ năm', meaning: 'Viết tắt của “no date”, dùng khi nguồn không ghi năm.' },
  ],
  rubric: {
    completeness: { name: 'Thông tin nguồn', meaning: 'Thông tin nguồn đã đầy đủ chưa?', tip: 'Mở lại tài liệu gốc và kiểm tra từng mục: tác giả, năm, nhan đề, nơi xuất bản và đường dẫn. Bổ sung mục còn thiếu.', levels: { 1: 'Thiếu nhiều thông tin xuất bản quan trọng, khiến người đọc không thể tra cứu lại tài liệu gốc.', 2: 'Thông tin nguồn còn thiếu một số yếu tố thiết yếu (như năm xuất bản hoặc tên tạp chí, nhà xuất bản).', 3: 'Cung cấp đầy đủ các thông tin cơ bản theo đúng định dạng, giúp người đọc dễ dàng tìm lại tài liệu.', 4: 'Cung cấp đầy đủ, chính xác mọi thông tin xuất bản, tuân thủ chuẩn APA 7 và đã đối chiếu kỹ lưỡng với bản gốc.' } },
    paraphrase: { name: 'Kỹ năng diễn giải', meaning: 'Ý gốc đã được viết lại bằng lời của bạn chưa?', tip: 'Đọc đoạn gốc, che lại, rồi viết ý đó theo cách bạn sẽ kể cho một người bạn. Sau đó so với bản gốc.', levels: { 1: 'Sao chép gần như nguyên văn từ ngữ của nguồn gốc mà không có dấu ngoặc kép.', 2: 'Chỉ thay thế một vài từ đồng nghĩa trong khi vẫn giữ nguyên cấu trúc câu của văn bản gốc.', 3: 'Diễn đạt lại ý tưởng bằng từ vựng và cấu trúc câu của bản thân nhưng vẫn bảo toàn ý nghĩa gốc.', 4: 'Diễn giải chuẩn xác ý nghĩa gốc, câu văn tự nhiên, mạch lạc với bài viết và ghi nhận nguồn đầy đủ.' } },
    integrity: { name: 'Tính liêm chính học thuật', meaning: 'Mọi ý lấy từ nguồn khác đã được ghi nguồn chưa?', tip: 'Đọc từng câu trong bài và tự hỏi: ý này của mình hay của nguồn nào? Nếu là của nguồn, hãy thêm trích dẫn ngay ở đó.', levels: { 1: 'Không phân định rõ ràng giữa lập luận của người viết và ý tưởng trích dẫn từ nguồn khác.', 2: 'Có trích dẫn nguồn nhưng vẫn còn bỏ sót ở một số vị trí sử dụng tài liệu tham khảo.', 3: 'Mọi ý tưởng tham khảo từ nguồn khác đều được gắn trích dẫn trong bài (in-text citation) đầy đủ.', 4: 'Mọi ý tưởng tham khảo đều có trích dẫn trong bài và khớp hoàn toàn với danh mục tài liệu tham khảo ở cuối bài.' } },
  },
  reflection: { label: 'Từ bài tập tới, bạn sẽ cải thiện cách ghi nguồn thế nào?', hint: 'Ghi một hành động cụ thể bạn có thể áp dụng ngay khi đọc tài liệu.' },
};

export const judgements: Kind[] = [
  { id: 'ok', name: 'Hợp lệ', vi: 'đúng quy chuẩn', meaning: 'Người đọc biết rõ ý và lời là của ai.' },
  { id: 'no', name: 'Chưa hợp lệ', vi: 'cần điều chỉnh', meaning: 'Người đọc có thể hiểu nhầm ý hoặc lời là của bạn.' },
];
/** The same sentence used in three ways, from the team's lecture. */
export const compare = {
  source: '“Sleep plays an important role in students’ cognitive functioning and academic performance.”',
  sourceVi: 'Giấc ngủ đóng vai trò quan trọng đối với khả năng nhận thức và kết quả học tập của học sinh.',
  rows: [
    { term: 'Direct quotation', vi: 'trích dẫn trực tiếp', text: '“Sleep plays an important role in students’ cognitive functioning and academic performance” (Smith, 2022, p. 4).', textVi: '“Giấc ngủ đóng vai trò quan trọng đối với khả năng nhận thức và kết quả học tập của học sinh” (Smith, 2022, tr. 4).', why: 'Đúng từng chữ, có dấu ngoặc kép và có nguồn.' },
    { term: 'Paraphrasing', vi: 'diễn giải', text: 'Adequate sleep contributes to students’ ability to process information and perform academically (Smith, 2022).', textVi: 'Ngủ đủ giúp học sinh xử lý thông tin và học tập tốt hơn (Smith, 2022).', why: 'Từ ngữ và cấu trúc câu đều mới, giữ đúng nghĩa và có nguồn.' },
    { term: 'Incorrect paraphrasing', vi: 'diễn giải chưa đúng', text: 'Sleep is important for students’ thinking and school results.', textVi: 'Giấc ngủ quan trọng đối với tư duy và kết quả học tập của học sinh.', why: 'Không có trích dẫn, dù câu này dùng ý của tác giả gốc.' },
  ],
};
/** Word for word from the abstract of the paper `sourcesVi.quiz`, page 59. The sentence goes on after this. */
export const caseSource = '“Research with adults and children has shown that sleep plays a vital and complex role in multiple physiological systems…”';
export const caseSourceVi = 'Các nghiên cứu ở trẻ em và người lớn cho thấy giấc ngủ có vai trò thiết yếu và phức tạp đối với nhiều hệ thống sinh lý…';
export const cases: Item[] = [
  { id: 'quote', text: '“Research with adults and children has shown that sleep plays a vital and complex role in multiple physiological systems” (Buckhalt, 2011, p. 59).', vi: '“Các nghiên cứu ở trẻ em và người lớn cho thấy giấc ngủ có vai trò thiết yếu và phức tạp đối với nhiều hệ thống sinh lý” (Buckhalt, 2011, tr. 59).', answer: 'ok', why: 'Đây là trích dẫn trực tiếp (direct quotation): nội dung giữ nguyên văn từ tài liệu gốc, đặt trong dấu ngoặc kép và ghi rõ thông tin trích dẫn.' },
  { id: 'own', text: 'Adequate sleep is essential for maintaining various physiological functions in both young people and adults (Buckhalt, 2011).', vi: 'Ngủ đủ là điều thiết yếu để duy trì nhiều chức năng sinh lý ở cả người trẻ và người lớn (Buckhalt, 2011).', answer: 'ok', why: 'Đây là diễn giải (paraphrasing): người viết đã viết lại ý tưởng bằng ngôn từ và cấu trúc câu mới, giữ nguyên ý nghĩa cốt lõi và ghi nhận nguồn đầy đủ.' },
  { id: 'bare', text: 'Sleep is essential for maintaining various physiological functions in both young people and adults.', vi: 'Giấc ngủ là điều thiết yếu để duy trì nhiều chức năng sinh lý ở cả người trẻ và người lớn.', answer: 'no', why: 'Dù câu văn đã được diễn đạt lại bằng từ ngữ mới, việc thiếu thông tin trích dẫn khiến người đọc hiểu nhầm đây là phát hiện của người viết, dẫn đến lỗi đạo văn (plagiarism).' },
];

export const mistakes: Kind[] = [
  { id: 'quotes', name: 'Thiếu ngoặc kép', vi: '', meaning: 'Chép nguyên văn mà không cho người đọc biết đó là lời của tác giả.' },
  { id: 'source', name: 'Chưa ghi nguồn', vi: '', meaning: 'Ý của người khác mà không có tên tác giả và năm.' },
  { id: 'few', name: 'Chỉ thay vài từ', vi: '', meaning: 'Câu vẫn giữ cấu trúc cũ, chỉ thay vài từ đồng nghĩa.' },
  { id: 'info', name: 'Ghi nguồn chưa đủ', vi: '', meaning: 'Tài liệu tham khảo thiếu thông tin cần để tìm lại nguồn.' },
  { id: 'fine', name: 'Không có lỗi', vi: '', meaning: 'Lời của người viết, ý có nguồn rõ ràng.' },
];
export const samples: Item[] = [
  { id: 'a', text: 'Đối với sinh viên, giấc ngủ đóng vai trò quan trọng trong việc củng cố trí nhớ và học tập (Trần và cộng sự, 2016, tr. 262).', answer: 'quotes', why: 'Câu này chép nguyên văn bản gốc. Dù đã ghi nguồn và số trang, bạn vẫn cần đặt câu trong dấu ngoặc kép, hoặc tự diễn đạt lại.' },
  { id: 'b', text: 'Ở bậc đại học, giấc ngủ là yếu tố thiết yếu giúp sinh viên tăng cường khả năng lưu giữ kiến thức và nâng cao hiệu quả học tập.', answer: 'source', why: 'Dù đã viết lại bằng lời của mình, ý tưởng vẫn thuộc về nhóm tác giả của bài báo nên bạn vẫn phải ghi nguồn.' },
  { id: 'c', text: 'Đối với sinh viên, giấc ngủ giữ vị trí quan trọng trong việc tăng cường trí nhớ và học hành (Trần và cộng sự, 2016).', answer: 'few', why: 'Người viết chỉ thay “đóng vai trò” bằng “giữ vị trí”, “củng cố” bằng “tăng cường” và “học tập” bằng “học hành”, nhưng vẫn giữ nguyên cấu trúc câu gốc.' },
  { id: 'd', text: 'Trần, N. T. Q., Kim, X. L., & Mai, T. T. T. Chất lượng giấc ngủ và các yếu tố liên quan ở sinh viên ngành Y học dự phòng, Đại học Y Dược Thành phố Hồ Chí Minh. Tạp chí Y học Thành phố Hồ Chí Minh.', answer: 'info', why: 'Tài liệu tham khảo này còn thiếu năm xuất bản, tập, số và số trang (kèm DOI hoặc đường dẫn nếu có).' },
  { id: 'e', text: 'Theo Trần và cộng sự (2016), nhờ có giấc ngủ, sinh viên ghi nhớ kiến thức và học tập tốt hơn.', answer: 'fine', why: 'Câu đã được diễn đạt lại hoàn toàn, giữ đúng ý gốc và có ghi nguồn lồng ghép trong câu (narrative citation).' },
];
