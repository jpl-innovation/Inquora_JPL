import type { Item, Kind, LessonContent } from '../lesson-type.ts';

/** Made up for practice. The same article as in The Source Detective. */
export const original = 'Khi ngủ đủ giấc, học sinh tập trung tốt hơn trong lớp và ghi nhớ bài lâu hơn. Ngược lại, thiếu ngủ nhiều ngày liền khiến các em dễ mệt và khó theo kịp bài giảng.';
export const originalRef = {
  type: 'article', authors: 'Nguyễn, Minh An\nTrần, Thu Hà', year: '2024', title: 'Dùng mạng xã hội trước khi ngủ và chất lượng giấc ngủ của học sinh THPT',
  place: 'Tạp chí Giấc ngủ Học đường', volume: '12', issue: '2', pages: '45-60', link: '',
};

export const lesson: LessonContent = {
  titles: {
    intro: 'Mượn ý thì phải ghi nguồn', video: 'Trích dẫn để làm gì?', concepts: 'Chín ý cần nắm', 'case-study': 'Ba cách dùng cùng một câu',
    simulation: 'Citation Builder', 'self-assessment': 'Tự chấm cách bạn ghi nguồn', reflection: 'Nhìn lại cách bạn ghi nguồn', save: 'Lưu phần trích dẫn',
  },
  lead: 'Khi ghi nguồn, bạn vừa giúp người đọc kiểm tra thông tin, vừa ghi nhận công sức của tác giả.',
  goals: ['giải thích vì sao cần trích dẫn', 'phân biệt in-text citation và reference list', 'diễn giải một đoạn bằng lời của mình', 'nhận ra đạo văn và các lỗi trích dẫn hay gặp', 'ghi nguồn theo APA 7th edition'],
  parts: [
    { term: 'In-text citation', vi: 'trích dẫn trong bài', text: 'Đặt ngay chỗ bạn dùng ý của người khác. Ngắn: họ tác giả và năm. Ví dụ: (Nguyễn & Trần, 2024).', tone: 'yellow' },
    { term: 'Reference list', vi: 'danh sách tài liệu', text: 'Đặt ở cuối bài. Đầy đủ: tác giả, năm, tên bài, nơi đăng, đường dẫn, để ai cũng tìm lại được.', tone: 'green' },
  ],
  first: { label: 'Lần gần nhất làm bài, bạn ghi nguồn thế nào?', hint: 'Cứ viết thật. Cuối bài bạn sẽ so lại. Có thể bỏ qua.', placeholder: 'Ví dụ: Mình dán đường link ở cuối bài.', tips: ['Bạn ghi gì: đường dẫn, tên bài, hay không ghi?'] },
  video: {
    recorded: null,
    transcript: [
      'Chào bạn. Khi viết bài, hầu như ai cũng dùng ý của người khác. Điều đó hoàn toàn bình thường, miễn là bạn nói rõ ý đó của ai.',
      'Citation là ghi nhận nguồn ngay trong bài. Referencing là ghi đầy đủ thông tin nguồn ở cuối bài. Hai phần này luôn đi cùng nhau.',
      'Bạn có hai cách dùng ý của người khác. Quotation là trích nguyên văn, đặt trong ngoặc kép và ghi nguồn. Paraphrase là diễn đạt lại ý đó bằng lời của bạn. Bạn vẫn phải ghi nguồn.',
      'Chỉ thay vài từ bằng từ đồng nghĩa thì chưa phải là Paraphrase. Hãy đọc đến khi hiểu ý, tạm đóng tài liệu lại rồi viết như thể bạn đang giải thích cho một người bạn.',
      'Dùng lời, ý hoặc công sức của người khác như của mình gọi là plagiarism, tức là đạo văn.',
      'Ở bước Simulation, bạn sẽ tạo trích dẫn theo APA 7, viết lại một đoạn văn, rồi đi tìm lỗi.',
    ],
    keyPoints: ['Dùng ý của người khác thì luôn ghi nguồn.', 'Viết lại bằng lời mình vẫn phải ghi nguồn.', 'Trong bài và cuối bài phải khớp nhau.'],
  },
  concepts: [
    { term: 'Citation', vi: 'trích dẫn', text: 'Ghi nhận nơi bạn lấy thông tin, ý tưởng hoặc lập luận. Người đọc nhờ đó biết ý nào là của bạn, ý nào của người khác, và kiểm tra lại được.', note: 'Ghi công tác giả, củng cố lập luận và giúp người đọc kiểm tra nguồn.' },
    { term: 'Citation, Referencing', vi: 'trong bài, cuối bài', text: 'Citation nằm trong bài viết. Referencing là ghi đầy đủ thông tin của nguồn để người đọc tìm được nó.', note: 'Ngắn ở trong bài, đầy đủ ở cuối bài.' },
    { term: 'In-text citation', vi: 'trích dẫn trong bài', text: 'Nằm ngay trong câu hoặc đoạn có dùng thông tin. APA ghi họ tác giả và năm xuất bản.', example: '(Smith, 2022)', note: 'Ở ngay chỗ dùng ý.' },
    { term: 'Reference list', vi: 'danh sách tài liệu tham khảo', text: 'Nằm ở cuối bài, xếp theo thứ tự chữ cái. Mỗi nguồn được trích trong bài đều có mặt ở đây.', note: 'Người đọc tìm nguồn đầy đủ ở đây.' },
    { term: 'Direct quotation', vi: 'trích nguyên văn', text: 'Chép đúng từng chữ, đặt trong ngoặc kép và ghi nguồn. Chỉ nên dùng khi cách nói gốc thật sự quan trọng.', note: 'Đúng từng chữ thì có ngoặc kép.' },
    { term: 'Paraphrasing', vi: 'diễn giải', text: 'Nói lại ý của tác giả bằng từ ngữ và cấu trúc câu của bạn, giữ nguyên nghĩa. Vẫn phải ghi nguồn, vì ý đó là của người khác.', note: 'Lời của mình, ý của tác giả.' },
    { term: 'Plagiarism', vi: 'đạo văn', text: 'Dùng lời, ý hoặc sản phẩm của người khác như của mình. Chép không ngoặc kép và diễn giải không ghi nguồn đều là đạo văn.', note: 'Dùng mà không ghi nhận.' },
    { term: 'APA 7th edition', vi: 'chuẩn trích dẫn', text: 'Chuẩn hay dùng trong khoa học xã hội. Có hai dạng trong bài: parenthetical đặt tất cả trong ngoặc, narrative đưa tên tác giả vào câu.', example: '(Smith, 2022) hoặc Smith (2022) cho rằng…', note: 'Bài này dùng APA 7.' },
    { term: 'Source information', vi: 'thông tin nguồn', text: 'Hãy ghi lại ngay khi đọc: tác giả, năm, tên bài, nơi xuất bản, DOI hoặc đường dẫn. Thiếu một phần là người đọc khó tìm lại.', note: 'Tác giả, năm, tên bài, nơi đăng, đường dẫn.' },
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
  reflection: { label: 'Từ bài tập sau, bạn sẽ ghi nguồn khác đi thế nào?', hint: 'Viết một việc cụ thể, làm được ngay lúc đang đọc tài liệu.' },
};

export const judgements: Kind[] = [
  { id: 'ok', name: 'Đúng', vi: 'dùng được', meaning: 'Người đọc biết rõ ý và lời là của ai.' },
  { id: 'no', name: 'Chưa đúng', vi: 'cần sửa', meaning: 'Người đọc có thể hiểu nhầm ý hoặc lời là của bạn.' },
];
export const caseSource = '“Sleep plays an important role in students’ cognitive functioning and academic performance.”';
export const cases: Item[] = [
  { id: 'quote', text: '“Sleep plays an important role in students’ cognitive functioning and academic performance” (Smith, 2022).', answer: 'ok', why: 'Đây là direct quotation: đúng từng chữ, có ngoặc kép, có nguồn.' },
  { id: 'own', text: 'Adequate sleep contributes to students’ ability to process information and perform academically (Smith, 2022).', answer: 'ok', why: 'Đây là paraphrasing: từ và cấu trúc câu đều mới, nghĩa giữ nguyên, có nguồn.' },
  { id: 'bare', text: 'Sleep is important for students’ thinking and school results.', answer: 'no', why: 'Câu đã được viết lại, nhưng ý vẫn là của Smith mà không ghi nguồn.' },
];

export const mistakes: Kind[] = [
  { id: 'quotes', name: 'Thiếu ngoặc kép', vi: '', meaning: 'Chép nguyên văn mà không cho người đọc biết đó là lời của tác giả.' },
  { id: 'source', name: 'Không ghi nguồn', vi: '', meaning: 'Ý của người khác mà không có tên tác giả và năm.' },
  { id: 'few', name: 'Chỉ đổi vài chữ', vi: '', meaning: 'Câu vẫn giữ cấu trúc cũ, chỉ thay vài từ đồng nghĩa.' },
  { id: 'info', name: 'Thiếu thông tin nguồn', vi: '', meaning: 'Dòng trong danh sách thiếu phần cần để tìm lại nguồn.' },
  { id: 'fine', name: 'Không có lỗi', vi: '', meaning: 'Lời của người viết, ý có nguồn rõ ràng.' },
];
export const samples: Item[] = [
  { id: 'a', text: 'Khi ngủ đủ giấc, học sinh tập trung tốt hơn trong lớp và ghi nhớ bài lâu hơn (Nguyễn & Trần, 2024).', answer: 'quotes', why: 'Câu giống bản gốc từng chữ. Có nguồn rồi, nhưng cần thêm ngoặc kép, hoặc viết lại.' },
  { id: 'b', text: 'Bạn nào ngủ đủ thì dễ chú ý nghe giảng và nhớ bài được lâu.', answer: 'source', why: 'Lời là của người viết, nhưng ý là của Nguyễn và Trần nên vẫn phải ghi nguồn.' },
  { id: 'c', text: 'Khi ngủ đủ, học sinh chú ý tốt hơn trong lớp và nhớ bài lâu hơn (Nguyễn & Trần, 2024).', answer: 'few', why: 'Người viết chỉ bỏ chữ “giấc”, thay “tập trung” bằng “chú ý” và rút gọn “ghi nhớ” thành “nhớ”. Cấu trúc câu vẫn như bản gốc.' },
  { id: 'd', text: 'Nguyễn, M. A., & Trần, T. H. Giấc ngủ của học sinh. Tạp chí Giấc ngủ Học đường.', answer: 'info', why: 'Mục này thiếu năm xuất bản, quyển, số tạp chí và khoảng trang của bài báo.' },
  { id: 'e', text: 'Theo Nguyễn và Trần (2024), chuyện nhớ bài và theo kịp lớp học bắt đầu từ những đêm ngủ đủ.', answer: 'fine', why: 'Câu mới hoàn toàn, nghĩa vẫn đúng, và có narrative citation.' },
];
