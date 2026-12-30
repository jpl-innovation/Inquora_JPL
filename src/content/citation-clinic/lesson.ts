import type { Item, Kind, LessonContent } from '../lesson-type.ts';

/** Made up for practice. The same article as in The Source Detective. */
export const original = 'Khi ngủ đủ giấc, học sinh tập trung tốt hơn trong lớp và ghi nhớ bài lâu hơn. Ngược lại, thiếu ngủ nhiều ngày liền khiến các em dễ mệt và khó theo kịp bài giảng.';
export const originalRef = {
  type: 'article', authors: 'Nguyễn, Minh An\nTrần, Thu Hà', year: '2024', title: 'Dùng mạng xã hội trước khi ngủ và chất lượng giấc ngủ của học sinh THPT',
  place: 'Tạp chí Giấc ngủ Học đường', volume: '12', issue: '2', pages: '45-60', link: '',
};

export const lesson: LessonContent = {
  titles: {
    intro: 'Trích dẫn và tài liệu tham khảo học thuật', concepts: 'Trích dẫn thế nào cho đúng',
    simulation: 'Citation Builder', 'self-assessment': 'Tự chấm cách bạn ghi nguồn', reflection: 'Nhìn lại cách bạn ghi nguồn', save: 'Lưu phần trích dẫn',
  },
  tryIt: 'Thử phân biệt ba cách viết',
  lead: 'Khi sử dụng thông tin, ý tưởng hoặc lập luận từ tài liệu của người khác, bạn cần ghi rõ nguồn. Việc trích dẫn giúp người đọc kiểm tra thông tin và ghi nhận đóng góp của tác giả.',
  goals: [
    'Giải thích vì sao cần trích dẫn trong nghiên cứu học thuật.',
    'Phân biệt trích dẫn trong văn bản (in-text citation) và danh mục tài liệu tham khảo (reference list).',
    'Phân biệt trích dẫn trực tiếp (direct quotation) và diễn giải (paraphrasing).',
    'Nhận biết đạo văn (plagiarism) và các lỗi trích dẫn thường gặp.',
    'Thực hiện trích dẫn và lập danh mục tài liệu tham khảo theo chuẩn APA 7th edition.',
  ],
  parts: [
    { term: 'In-text citation', vi: 'Trích dẫn trong bài', text: 'Đặt ngay chỗ bạn dùng ý của người khác, gồm họ tác giả và năm. Có hai dạng:', tone: 'yellow', samples: [
      { name: 'Parenthetical', text: 'Ngủ đủ giúp học sinh nhớ bài lâu hơn (Nguyễn & Trần, 2024).' },
      { name: 'Narrative', text: 'Theo Nguyễn và Trần (2024), ngủ đủ giúp học sinh nhớ bài lâu hơn.' },
    ] },
    { term: 'Reference list', vi: 'Danh mục ở cuối bài', text: 'Đặt ở cuối bài, ghi đầy đủ để ai cũng tìm lại được nguồn. Mỗi nguồn đã trích trong bài có một mục:', tone: 'green', samples: [{ name: 'Nguyễn & Trần, 2024', text: originalRef }] },
  ],
  first: { label: 'Lần gần nhất làm bài, bạn ghi nguồn thế nào?', hint: 'Ghi lại cách làm thực tế của bạn để đối chiếu ở cuối bài (tùy chọn).', placeholder: 'Ví dụ: Mình dán đường link ở cuối bài.', tips: ['Bạn ghi gì: đường dẫn, tên bài, hay không ghi?'] },
  opening: {
    title: 'Vai trò và nguyên tắc của trích dẫn học thuật',
    text: [
      'Trong quá trình viết học thuật, việc kế thừa và phát triển ý tưởng từ các nghiên cứu đi trước là điều tất yếu, với điều kiện người viết phải ghi nhận rõ ràng nguồn gốc của những ý tưởng đó.',
      'Hoạt động này bao gồm hai phần luôn song hành: trích dẫn trong bài (Citation) để ghi nhận nguồn ngay tại vị trí sử dụng thông tin, và lập danh mục tài liệu tham khảo (Referencing) để cung cấp đầy đủ thông tin xuất bản ở cuối bài.',
      'Có hai phương thức chính để đưa ý tưởng của tác giả khác vào bài viết:',
      'Trích dẫn trực tiếp (Quotation): Sao chép nguyên văn từ ngữ của nguồn gốc, đặt trong dấu ngoặc kép và kèm theo thông tin trích dẫn.',
      'Diễn giải (Paraphrasing): Trình bày lại ý tưởng của tác giả khác bằng ngôn từ và cấu trúc câu của riêng bạn, đồng thời vẫn bắt buộc phải ghi nhận nguồn gốc.',
      'Lưu ý rằng việc chỉ thay thế một vài từ bằng từ đồng nghĩa không được xem là diễn giải hợp lệ. Để diễn giải hiệu quả, bạn cần đọc hiểu thấu đáo nội dung gốc, tạm đóng tài liệu và trình bày lại ý tưởng một cách tự nhiên, mạch lạc theo cách hiểu của bản thân.',
      'Việc sử dụng từ ngữ, ý tưởng hoặc công trình nghiên cứu của người khác mà không ghi nhận nguồn phù hợp được xem là đạo văn (Plagiarism).',
    ],
    points: [
      'Luôn trích dẫn nguồn khi sử dụng ý tưởng hoặc thông tin từ nghiên cứu của người khác.',
      'Bắt buộc phải ghi nguồn ngay cả khi đã diễn giải (paraphrase) bằng ngôn từ của bản thân.',
      'Đảm bảo sự thống nhất và đối chiếu khớp nhau giữa trích dẫn trong bài và danh mục tài liệu tham khảo ở cuối bài.',
    ],
  },
  concepts: [
    { term: 'Citation', vi: 'trích dẫn', text: 'Citation (trích dẫn) là việc ghi nhận nguồn gốc của thông tin, ý tưởng hoặc lập luận được dùng trong một bài viết học thuật.', more: 'Nhờ trích dẫn, người đọc biết thông tin đến từ đâu và kiểm tra được bằng chứng đứng sau mỗi ý. Trích dẫn cũng ghi nhận đóng góp của các nhà nghiên cứu khác.', ask: 'Vì sao cần trích dẫn?', note: 'Để ghi nhận nguồn, củng cố lập luận và giúp người đọc kiểm tra thông tin.' },
    { term: 'Citation vs. Referencing', vi: 'trong bài và cuối bài', text: 'Citation là ghi nhận nguồn ngay trong nội dung bài viết. Referencing là cung cấp đầy đủ thông tin xuất bản của nguồn đó để người đọc tìm lại được.', more: 'Hai việc này luôn đi cùng nhau và giúp bài viết học thuật minh bạch.', ask: 'Citation khác Referencing thế nào?', note: 'Citation: ghi nhận trong bài. Referencing: thông tin đầy đủ của nguồn.' },
    { term: 'In-text citation', vi: 'trích dẫn trong bài', text: 'In-text citation nằm ngay trong câu hoặc đoạn có dùng thông tin từ một nguồn khác.', more: 'Theo APA, phần này thường gồm họ tác giả và năm xuất bản, ví dụ: (Smith, 2022). Nhờ đó, người đọc nối được một ý trong bài với đúng mục của nó trong danh mục tài liệu tham khảo.', ask: 'Trích dẫn trong bài đặt ở đâu?', note: 'Ngay trong nội dung bài viết (Tác giả, Năm).' },
    { term: 'Reference list', vi: 'danh mục tài liệu tham khảo', text: 'Reference list nằm ở cuối bài viết và cung cấp thông tin đầy đủ của các nguồn đã được trích dẫn trong bài.', more: 'Tùy loại nguồn, thông tin có thể gồm tên tác giả, năm xuất bản, tên bài, tên tạp chí hoặc sách, và DOI hoặc URL nếu có.', ask: 'Người đọc tìm thông tin đầy đủ của nguồn ở đâu?', note: 'Trong danh mục tài liệu tham khảo ở cuối bài.' },
    { term: 'Direct quotation', vi: 'trích dẫn trực tiếp', text: 'Direct quotation là chép lại đúng từng chữ của nguồn gốc. Với đoạn trích ngắn, bạn đặt phần trích trong dấu ngoặc kép và phải ghi nguồn, kèm số trang nếu có.', more: 'Cách này hữu ích khi từ ngữ gốc đặc biệt quan trọng. Nhưng nếu trích nguyên văn quá nhiều, phần phân tích của chính bạn sẽ yếu đi.', ask: 'Bạn có chép đúng từng chữ của bản gốc không?', note: 'Nếu có, hãy dùng dấu ngoặc kép và ghi nguồn.' },
    { term: 'Paraphrasing', vi: 'diễn giải', text: 'Paraphrasing là trình bày ý của tác giả khác bằng từ ngữ và cấu trúc câu của bạn, đồng thời giữ nguyên ý nghĩa ban đầu.', more: 'Để diễn giải tốt, bạn cần hiểu đoạn gốc trước khi viết lại. Chỉ thay vài từ bằng từ đồng nghĩa là chưa đủ. Bạn vẫn phải ghi nguồn, vì ý tưởng đó thuộc về tác giả khác.', ask: 'Ý đó đã được viết lại bằng lời của bạn chưa?', note: 'Nếu rồi, đó là diễn giải, và bạn vẫn phải ghi nguồn.' },
    { term: 'Plagiarism', vi: 'đạo văn', text: 'Plagiarism là trình bày từ ngữ, ý tưởng hoặc công trình của người khác như của mình mà không ghi nhận nguồn phù hợp.', more: 'Đó có thể là chép nguyên văn mà không dùng dấu ngoặc kép và ghi nguồn, diễn giải mà không trích dẫn, hoặc dùng công trình của người khác mà không ghi công. Trích dẫn đúng và diễn giải có trách nhiệm giúp bạn tránh đạo văn.', ask: 'Đạo văn là gì?', note: 'Dùng công trình của người khác mà không ghi nhận đúng cách.' },
    { term: 'APA 7th edition', vi: 'chuẩn trích dẫn', text: 'APA 7th edition là một chuẩn trích dẫn học thuật thường dùng trong khoa học xã hội và nhiều lĩnh vực nghiên cứu khác. Chuẩn này đưa ra quy tắc thống nhất cho trích dẫn trong bài và danh mục tài liệu tham khảo.', more: 'Có hai dạng trích dẫn trong bài cơ bản. Parenthetical citation đặt cả họ tác giả và năm trong ngoặc đơn: (Smith, 2022). Narrative citation đưa tên tác giả vào câu: Smith (2022) cho rằng…', ask: 'Bài học này dùng chuẩn trích dẫn nào?', note: 'APA 7th edition.' },
    { term: 'Source information', vi: 'thông tin nguồn', text: 'Source information là những thông tin cần có để ghi một tài liệu tham khảo chính xác: tên tác giả, năm xuất bản, tên bài, tên nhà xuất bản hoặc tạp chí, và DOI hoặc URL nếu có.', more: 'Nếu thông tin bị thiếu hoặc sai, người đọc sẽ khó tìm lại nguồn gốc.', ask: 'Cần ghi lại những thông tin nào?', note: 'Tác giả, năm, tên bài, thông tin xuất bản, DOI hoặc URL.' },
  ],
  words: [
    { term: 'Author', vi: 'tác giả', meaning: 'Người viết. Có khi là cả một tổ chức.' },
    { term: 'Volume, Issue', vi: 'quyển, số', meaning: 'Nhiều tạp chí gom các số xuất bản trong một năm thành một quyển. Mỗi quyển thường có nhiều số.' },
    { term: 'DOI', vi: 'mã của bài báo', meaning: 'Mã định danh cố định giúp bạn tìm lại bài báo ngay cả khi địa chỉ trang web thay đổi.' },
    { term: 'n.d.', vi: 'không rõ năm', meaning: 'Viết tắt của “no date”, dùng khi nguồn không ghi năm.' },
  ],
  rubric: {
    completeness: { name: 'Source Details', meaning: 'Thông tin nguồn có đủ không', levels: { 1: 'Mình ghi thiếu nhiều thông tin nên người khác khó tìm lại nguồn.', 2: 'Thông tin nguồn thiếu một phần quan trọng, như năm hoặc nơi đăng.', 3: 'Mình đã ghi đủ thông tin để người khác tìm lại nguồn.', 4: 'Mình đã ghi đầy đủ thông tin về nguồn và đối chiếu từng mục với bản gốc.' } },
    paraphrase: { name: 'Paraphrasing', meaning: 'Diễn giải bằng lời của mình', levels: { 1: 'Mình chép gần như nguyên văn.', 2: 'Mình đổi vài chữ, cấu trúc câu vẫn như cũ.', 3: 'Mình viết bằng từ và cấu trúc câu của mình, giữ đúng nghĩa.', 4: 'Mình viết lại đúng nghĩa, có ghi nguồn, và câu văn hợp với bài của mình.' } },
    integrity: { name: 'Academic Integrity', meaning: 'Trung thực với nguồn', levels: { 1: 'Người đọc không biết ý nào là của mình.', 2: 'Mình có ghi nguồn, nhưng bỏ sót vài chỗ.', 3: 'Mọi ý mượn đều có in-text citation.', 4: 'Mọi ý mượn đều có nguồn, và trong bài khớp với danh sách cuối bài.' } },
  },
  reflection: { label: 'Từ bài tập tới, bạn sẽ cải thiện cách ghi nguồn thế nào?', hint: 'Ghi một hành động cụ thể bạn có thể áp dụng ngay khi đọc tài liệu.' },
};

export const judgements: Kind[] = [
  { id: 'ok', name: 'Đúng', vi: 'dùng được', meaning: 'Người đọc biết rõ ý và lời là của ai.' },
  { id: 'no', name: 'Chưa đúng', vi: 'cần sửa', meaning: 'Người đọc có thể hiểu nhầm ý hoặc lời là của bạn.' },
];
/** The same sentence used in three ways, from the team's lecture. */
export const compare = {
  source: '“Sleep plays an important role in students’ cognitive functioning and academic performance.”',
  rows: [
    { term: 'Direct quotation', vi: 'trích dẫn trực tiếp', text: '“Sleep plays an important role in students’ cognitive functioning and academic performance” (Smith, 2022, p. 4).', why: 'Đúng từng chữ, có dấu ngoặc kép và có nguồn.' },
    { term: 'Paraphrasing', vi: 'diễn giải', text: 'Adequate sleep contributes to students’ ability to process information and perform academically (Smith, 2022).', why: 'Từ ngữ và cấu trúc câu đều mới, giữ đúng nghĩa và có nguồn.' },
    { term: 'Incorrect paraphrasing', vi: 'diễn giải chưa đúng', text: 'Sleep is important for students’ thinking and school results.', why: 'Không có trích dẫn, dù câu này dùng ý của tác giả gốc.' },
  ],
};
/** Another sentence, so that the quiz does not repeat the table right above it. */
export const caseSource = '“Regular exercise helps teenagers manage stress and improves their mood.”';
export const cases: Item[] = [
  { id: 'bare', text: 'Being active makes teenagers less stressed and happier.', answer: 'no', why: 'Câu đã được viết lại, nhưng ý vẫn là của Lee mà không ghi nguồn.' },
  { id: 'quote', text: '“Regular exercise helps teenagers manage stress and improves their mood” (Lee, 2021, p. 12).', answer: 'ok', why: 'Đây là trích dẫn trực tiếp: đúng từng chữ, có dấu ngoặc kép, có nguồn.' },
  { id: 'own', text: 'Teenagers who stay active often cope better with pressure and feel more positive (Lee, 2021).', answer: 'ok', why: 'Đây là diễn giải: từ ngữ và cấu trúc câu đều mới, giữ đúng nghĩa, có nguồn.' },
];

export const mistakes: Kind[] = [
  { id: 'quotes', name: 'Thiếu ngoặc kép', vi: '', meaning: 'Chép nguyên văn mà không cho người đọc biết đó là lời của tác giả.' },
  { id: 'source', name: 'Chưa ghi nguồn', vi: '', meaning: 'Ý của người khác mà không có tên tác giả và năm.' },
  { id: 'few', name: 'Chỉ thay vài từ', vi: '', meaning: 'Câu vẫn giữ cấu trúc cũ, chỉ thay vài từ đồng nghĩa.' },
  { id: 'info', name: 'Ghi nguồn chưa đủ', vi: '', meaning: 'Tài liệu tham khảo thiếu thông tin cần để tìm lại nguồn.' },
  { id: 'fine', name: 'Không có lỗi', vi: '', meaning: 'Lời của người viết, ý có nguồn rõ ràng.' },
];
export const samples: Item[] = [
  { id: 'a', text: 'Khi ngủ đủ giấc, học sinh tập trung tốt hơn trong lớp và ghi nhớ bài lâu hơn (Nguyễn & Trần, 2024).', answer: 'quotes', why: 'Câu này chép nguyên văn bản gốc. Dù đã ghi nguồn, bạn vẫn cần đặt trong dấu ngoặc kép hoặc tự diễn đạt lại.' },
  { id: 'b', text: 'Bạn nào ngủ đủ thì dễ chú ý nghe giảng và nhớ bài được lâu.', answer: 'source', why: 'Dù đã viết lại bằng lời của mình, ý tưởng vẫn thuộc về Nguyễn và Trần nên bạn vẫn phải ghi nguồn.' },
  { id: 'c', text: 'Khi ngủ đủ, học sinh chú ý tốt hơn trong lớp và nhớ bài lâu hơn (Nguyễn & Trần, 2024).', answer: 'few', why: 'Người viết chỉ bỏ từ “giấc”, thay “tập trung” bằng “chú ý” và rút gọn “ghi nhớ” thành “nhớ”, nhưng vẫn giữ nguyên cấu trúc câu gốc.' },
  { id: 'd', text: 'Nguyễn, M. A., & Trần, T. H. Giấc ngủ của học sinh. Tạp chí Giấc ngủ Học đường.', answer: 'info', why: 'Tài liệu tham khảo này đang thiếu các thông tin cần thiết (như năm xuất bản, số tập/kỳ, số trang hoặc đường dẫn/DOI).' },
  { id: 'e', text: 'Theo Nguyễn và Trần (2024), chuyện nhớ bài và theo kịp lớp học bắt đầu từ những đêm ngủ đủ.', answer: 'fine', why: 'Câu đã được diễn đạt lại hoàn toàn, giữ đúng ý gốc và có ghi nguồn lồng ghép trong câu (narrative citation).' },
];
