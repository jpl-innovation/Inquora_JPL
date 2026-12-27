import type { Ref } from '../../lib/citation.ts';
import type { SourceId } from '../../lib/types.ts';
import type { Kind, LessonContent } from '../lesson-type.ts';

export const lesson: LessonContent = {
  titles: {
    intro: 'Nhiều nguồn, một câu chuyện', video: 'Tóm tắt khác tổng hợp thế nào?', concepts: 'Tám ý cần nắm', 'case-study': 'Ba câu rời thành một đoạn',
    simulation: 'Knowledge Brief Editor', 'self-assessment': 'Tự chấm Knowledge Brief', reflection: 'Nhìn lại Knowledge Brief', save: 'Lưu Knowledge Brief',
  },
  lead: 'Knowledge Brief là một bản viết ngắn, gom điều bạn biết từ nhiều nguồn để người khác đọc nhanh mà vẫn hiểu đúng.',
  goals: ['phân biệt tóm tắt (summarising) và tổng hợp (synthesising)', 'rút ra ý chính và số liệu từ mỗi nguồn', 'thấy điểm giống và khác giữa các nguồn', 'viết Knowledge Brief mạch lạc, có trích dẫn'],
  parts: [
    { term: 'Topic & Background', vi: 'chủ đề và bối cảnh', text: 'Bạn đang nói về điều gì, về ai, và vì sao điều đó quan trọng?', tone: 'yellow' },
    { term: 'Key Findings', vi: 'phát hiện chính', text: 'Các nguồn cùng cho thấy điều gì?', tone: 'sky' },
    { term: 'Supporting Evidence', vi: 'bằng chứng', text: 'Những số liệu và ví dụ nào củng cố các phát hiện chính?', tone: 'coral' },
    { term: 'Key Takeaways', vi: 'điều rút ra', text: 'Người đọc nên nhớ gì, và còn điều gì chưa chắc?', tone: 'green' },
    { term: 'References', vi: 'tài liệu tham khảo', text: 'Bạn đã dùng những nguồn nào?', tone: 'mint' },
  ],
  first: { label: 'Phải đọc ba bài để viết một đoạn, bạn làm thế nào?', hint: 'Viết cách bạn vẫn làm. Cuối bài bạn sẽ so lại. Có thể bỏ qua.', placeholder: 'Ví dụ: Mình tóm tắt từng bài rồi ghép lại.', tips: ['Bạn đọc bài nào trước, và ghi lại những gì?'] },
  video: {
    recorded: null,
    transcript: [
      'Chào bạn. Bạn đã biết chọn nguồn, xem bằng chứng và ghi trích dẫn. Giờ ta gom tất cả lại.',
      'Summarising là rút gọn một nguồn thành vài ý chính. Synthesising là nối nhiều nguồn với nhau để thấy một bức tranh rộng hơn.',
      'Nếu bạn viết “nguồn A nói thế này, nguồn B nói thế kia”, đó mới là tóm tắt. Hãy hỏi: các nguồn giống nhau ở đâu, khác nhau ở đâu, và vì sao?',
      'Hai nghiên cứu cho kết quả khác nhau chưa chắc vì có bên làm sai. Có thể mỗi nghiên cứu khảo sát một nhóm người khác nhau hoặc dùng phương pháp khác nhau.',
      'Một Knowledge Brief có năm phần: Topic & Background, Key Findings, Supporting Evidence, Key Takeaways và References.',
      'Ở bước Simulation, bạn chọn ba nguồn, rút ra ý chính từ từng nguồn rồi tổng hợp lại để viết Knowledge Brief.',
    ],
    keyPoints: ['Tóm tắt nói về một nguồn. Tổng hợp nối nhiều nguồn.', 'Tìm cả điểm giống lẫn điểm khác.', 'Mỗi ý trong Knowledge Brief đều cần có nguồn làm căn cứ.'],
  },
  concepts: [
    { term: 'Summarising', vi: 'tóm tắt', text: 'Nói lại ý chính của một nguồn ngắn hơn mà vẫn giữ đúng nghĩa.', example: 'Một bài mười trang rút thành vài câu: mục đích, cách làm, kết quả chính.', note: 'Một nguồn, vài ý chính.' },
    { term: 'Synthesising', vi: 'tổng hợp', text: 'Kết hợp thông tin từ nhiều nguồn để hiểu rộng hơn: chỗ nào giống, chỗ nào khác, chỗ nào trái nhau.', example: 'Ba nghiên cứu cùng thấy một xu hướng, nhưng mức độ mạnh yếu khác nhau.', note: 'Nhiều nguồn, một bức tranh.' },
    { term: 'Summary, Synthesis', vi: 'cần cả hai', text: 'Tóm tắt giúp bạn hiểu từng nguồn. Tổng hợp giúp bạn hiểu cả chủ đề.', note: 'Hiểu từng nguồn trước, rồi mới nối.' },
    { term: 'Key information', vi: 'thông tin chính', text: 'Khi đọc, hãy tìm: mục đích, ý chính, cách làm, kết quả và hạn chế. Không phải chi tiết nào cũng cần đưa vào brief.', note: 'Mục đích, ý chính, cách làm, kết quả, hạn chế.' },
    { term: 'Patterns', vi: 'điểm chung và điểm khác', text: 'Gom các phát hiện theo chủ đề, rồi xem chúng cùng hướng, giải thích khác nhau hay trái ngược nhau.', example: 'Kết quả có thể khác nhau vì các nghiên cứu khảo sát những nhóm người khác nhau hoặc dùng phương pháp khác nhau.', note: 'Giống, khác, hay trái nhau?' },
    { term: 'Academic coherence', vi: 'tính mạch lạc', text: 'Các ý nối với nhau một cách hợp lý. Mỗi đoạn đều phục vụ mục đích chung.', note: 'Câu này có dẫn tới câu sau không?' },
    { term: 'Brief structure', vi: 'cấu trúc', text: 'Topic & Background, Key Findings, Supporting Evidence, Key Takeaways, References.', note: 'Bối cảnh, phát hiện, bằng chứng, điều rút ra, nguồn.' },
    { term: 'Review', vi: 'đọc lại', text: 'Kiểm tra bốn điều: nội dung đúng chưa, ý có mạch lạc không, các nguồn đã được nối chưa, và trích dẫn có khớp không.', note: 'Nội dung, mạch lạc, tổng hợp, trích dẫn.' },
  ],
  words: [
    { term: 'Theme', vi: 'nhóm ý', meaning: 'Một ý chung mà nhiều nguồn cùng nói tới.' },
    { term: 'Finding', vi: 'phát hiện', meaning: 'Điều một nghiên cứu thấy được.' },
    { term: 'Background', vi: 'bối cảnh', meaning: 'Điều người đọc cần biết trước khi nghe kết quả.' },
    { term: 'Takeaway', vi: 'điều rút ra', meaning: 'Điều người đọc nên nhớ sau khi đọc xong.' },
  ],
  rubric: {
    content: { name: 'Content Accuracy', meaning: 'Nội dung có đúng với nguồn không', levels: { 1: 'Có ý mình viết mà không nguồn nào nói.', 2: 'Phần lớn đúng, nhưng có chỗ nói quá so với nguồn.', 3: 'Mọi ý đều đúng với điều nguồn nói.', 4: 'Mọi ý đều đúng, và mình nói rõ điều các nguồn chưa trả lời được.' } },
    logic: { name: 'Logical Organisation', meaning: 'Các ý có mạch lạc không', levels: { 1: 'Các câu đứng rời nhau.', 2: 'Có thứ tự, nhưng vài chỗ nhảy ý.', 3: 'Các phần nối với nhau và dễ theo dõi.', 4: 'Các phần nối với nhau, và mỗi câu đều phục vụ chủ đề.' } },
    synthesis: { name: 'Synthesis', meaning: 'Các nguồn có được nối với nhau không', levels: { 1: 'Mình kể lần lượt từng nguồn.', 2: 'Mình nêu được điểm giống, nhưng chưa nói điểm khác.', 3: 'Mình nêu cả điểm giống lẫn điểm khác.', 4: 'Mình nêu điểm giống, điểm khác, và giải thích vì sao khác.' } },
    citation: { name: 'Citation', meaning: 'Trích dẫn có đủ và khớp không', levels: { 1: 'Mình chưa ghi nguồn trong bài.', 2: 'Có ghi nguồn, nhưng thiếu vài chỗ.', 3: 'Cả ba nguồn đều được trích trong bài.', 4: 'Cả ba nguồn được trích đúng chỗ, và khớp với phần References.' } },
  },
  reflection: { label: 'Khi phải đọc nhiều nguồn, lần tới bạn sẽ bắt đầu từ đâu?', hint: 'So với cách bạn viết ở đầu bài, bạn sẽ đổi điều gì?' },
};

/** What each practice source found. Made up, and in step with the clues in The Source Detective. */
export const findings: Record<SourceId, { found: string; data: string; ref: Ref }> = {
  journal: {
    found: 'Học sinh dùng mạng xã hội nhiều hơn trong một giờ trước khi ngủ thường chấm chất lượng giấc ngủ của mình thấp hơn. Mối liên hệ này yếu hơn ở những bạn đi ngủ đúng giờ.',
    data: '412 học sinh ở ba trường tự điền phiếu hỏi.',
    ref: { type: 'article', authors: 'Nguyễn, Minh An\nTrần, Thu Hà', year: '2024', title: 'Dùng mạng xã hội trước khi ngủ và chất lượng giấc ngủ của học sinh THPT', place: 'Tạp chí Giấc ngủ Học đường' },
  },
  report: {
    found: '46% người trả lời nói rằng tin nhắn và thông báo từng làm họ ngủ muộn hơn dự định.',
    data: '5.200 người từ 15 đến 24 tuổi ở 12 tỉnh.',
    ref: { type: 'book', authors: 'Viện Khảo sát Thanh niên', year: '2023', title: 'Người trẻ và thiết bị số: báo cáo khảo sát', place: 'Viện Khảo sát Thanh niên' },
  },
  book: {
    found: 'Giấc ngủ tuổi thiếu niên chịu ảnh hưởng của nhiều thứ cùng lúc: nhịp sinh học, giờ vào học và áp lực học tập. Sách không nói về mạng xã hội.',
    data: 'Mỗi chương có danh sách nghiên cứu để tra lại.',
    ref: { type: 'book', authors: 'Lê, Quang Vinh', year: '2009', title: 'Giấc ngủ tuổi thiếu niên', place: 'Nhà xuất bản Trăng Khuyết' },
  },
  news: {
    found: 'Ba học sinh kể vì sao mình ngủ gật: học thêm đến khuya, chơi game, và lướt mạng trước khi ngủ.',
    data: 'Ba câu chuyện, cùng lời của hai phụ huynh và một bác sĩ.',
    ref: { type: 'web', authors: 'Phạm, Hải Yến', year: '2025', title: 'Vì sao con bạn ngủ gật trong lớp?', place: 'Báo Nhịp Trường' },
  },
  website: {
    found: 'Người viết bỏ mạng xã hội bảy ngày và thấy mình ngủ ngon hơn.',
    data: 'Một người, 27 tuổi, tự ghi lại.',
    ref: { type: 'web', authors: 'Sao Đêm', year: '2026', title: 'Bỏ mạng xã hội 7 ngày, mình ngủ ngon hẳn!', place: 'saodem.example' },
  },
};

export const themes: Kind[] = [
  { id: 'link', name: 'Dùng mạng xã hội có liên quan đến chất lượng giấc ngủ kém hơn', vi: '', meaning: 'Nguồn này cho thấy mối liên hệ giữa việc dùng mạng xã hội và chất lượng giấc ngủ kém hơn.' },
  { id: 'other', name: 'Còn yếu tố khác', vi: '', meaning: 'Nguồn này nhắc tới những lý do khác.' },
  { id: 'both', name: 'Cả hai', vi: '', meaning: 'Nguồn này nói cả hai điều.' },
];

/** The case study: three summaries that turn into one paragraph. */
export const three = [
  { id: 'A', text: 'Nguồn A: Học sinh lướt mạng nhiều trước khi ngủ thường ngủ kém hơn.', role: 'Điểm chung' },
  { id: 'B', text: 'Nguồn B: Thông báo và tin nhắn có thể làm gián đoạn giờ ngủ.', role: 'Điểm chung' },
  { id: 'C', text: 'Nguồn C: Mối liên hệ này mạnh hay yếu còn tùy vào thói quen của từng người.', role: 'Điểm khác' },
];
export const joined = [
  'Một số nghiên cứu cho thấy việc dùng mạng xã hội, nhất là trước giờ ngủ, có thể liên quan đến chất lượng giấc ngủ kém hơn ở học sinh.',
  'Tuy vậy, mối liên hệ này không giống nhau ở mọi người, vì thói quen riêng và lối sống cũng có thể ảnh hưởng.',
];
