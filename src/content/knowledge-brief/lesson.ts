import type { Ref } from '../../lib/citation.ts';
import type { SourceId } from '../../lib/types.ts';
import type { Item, Kind, LessonContent } from '../lesson-type.ts';

export const lesson: LessonContent = {
  titles: {
    intro: 'Nhiều nguồn, một câu chuyện', concepts: 'Tóm tắt và tổng hợp',
    simulation: 'Knowledge Brief Editor', 'self-assessment': 'Tự đánh giá Knowledge Brief', reflection: 'Nhìn lại Knowledge Brief', save: 'Lưu Knowledge Brief',
  },
  tryIt: 'Từ 3 câu rời đến 1 đoạn mạch lạc',
  lead: 'Knowledge Brief (bản tổng hợp kiến thức) là một bài viết ngắn, tổng hợp thông tin từ nhiều nguồn để người đọc nắm ý nhanh mà vẫn chính xác.',
  goalsTitle: 'Sau bài này, bạn sẽ biết cách:',
  goals: ['Phân biệt tóm tắt (summarising) và tổng hợp (synthesising)', 'Rút ra ý chính và số liệu quan trọng từ từng nguồn', 'Nhận diện điểm giống và khác nhau giữa các nguồn', 'Viết một Knowledge Brief mạch lạc và có trích dẫn đầy đủ'],
  parts: [
    { term: 'Topic & Background', vi: 'Chủ đề và bối cảnh', text: 'Bạn đang nói về điều gì, về ai, và vì sao điều đó quan trọng?', tone: 'yellow' },
    { term: 'Key Findings', vi: 'Phát hiện chính', text: 'Các nguồn cùng cho thấy điều gì?', tone: 'sky' },
    { term: 'Supporting Evidence', vi: 'Bằng chứng hỗ trợ', text: 'Những số liệu và ví dụ nào củng cố các phát hiện chính?', tone: 'coral' },
    { term: 'Key Takeaways', vi: 'Điều rút ra', text: 'Người đọc nên nhớ gì, và còn điều gì chưa chắc?', tone: 'green' },
    { term: 'References', vi: 'Tài liệu tham khảo', text: 'Bạn đã dùng những nguồn nào?', tone: 'mint' },
  ],
  first: { label: 'Nếu phải đọc 3 bài để viết 1 đoạn văn, bạn sẽ làm thế nào?', hint: 'Chia sẻ cách bạn thường làm. Cuối bài bạn sẽ đối chiếu lại (không bắt buộc).', placeholder: 'Ví dụ: Mình tóm tắt từng bài rồi ghép các ý lại với nhau.', tips: ['Bạn đọc bài nào trước, và ghi lại những gì?'] },
  opening: {
    title: 'Tóm tắt khác tổng hợp thế nào?',
    text: [
      'Bạn đã biết chọn nguồn, xem bằng chứng và ghi trích dẫn. Giờ ta gom tất cả lại.',
      'Tóm tắt (summarising) là rút gọn một nguồn thành vài ý chính. Tổng hợp (synthesising) là nối nhiều nguồn với nhau để thấy một bức tranh rộng hơn.',
      'Nếu bạn viết “nguồn A nói thế này, nguồn B nói thế kia”, đó mới là tóm tắt. Hãy hỏi: các nguồn giống nhau ở đâu, khác nhau ở đâu, và vì sao?',
      'Hai nghiên cứu cho kết quả khác nhau chưa chắc vì có bên làm sai. Có thể mỗi nghiên cứu khảo sát một nhóm người khác nhau hoặc dùng phương pháp khác nhau.',
      'Một Knowledge Brief có năm phần: chủ đề và bối cảnh, phát hiện chính, bằng chứng hỗ trợ, điều rút ra và tài liệu tham khảo.',
    ],
    points: ['Tóm tắt nói về một nguồn. Tổng hợp nối nhiều nguồn.', 'Tìm cả điểm giống lẫn điểm khác.', 'Mỗi ý trong Knowledge Brief đều cần có nguồn làm căn cứ.'],
  },
  concepts: [
    { term: 'Summarising', vi: 'tóm tắt', text: 'Tóm tắt (summarising) là trình bày các ý chính của một nguồn dưới dạng ngắn hơn mà vẫn giữ ý nghĩa cốt lõi. Bản tóm tắt bỏ những chi tiết không cần thiết và tập trung vào thông tin quan trọng nhất.', more: 'Ví dụ, một bài báo nghiên cứu dài 10 trang có thể được tóm tắt thành vài câu nêu mục đích, phương pháp và các phát hiện chính.', ask: 'Tóm tắt làm gì?', note: 'Rút gọn một nguồn thành các ý chính.' },
    { term: 'Synthesising', vi: 'tổng hợp', text: 'Tổng hợp (synthesising) là kết hợp thông tin từ nhiều nguồn để hiểu chủ đề một cách rộng hơn. Thay vì mô tả riêng từng nguồn, người nghiên cứu tìm mối liên hệ giữa các phát hiện: điểm giống, điểm khác và chỗ mâu thuẫn.', more: 'Ví dụ, ba nghiên cứu về mạng xã hội và giấc ngủ có thể cùng cho thấy một xu hướng, nhưng khác nhau ở mức độ mạnh yếu của mối liên hệ.', ask: 'Tổng hợp làm gì?', note: 'Nối các phát hiện từ nhiều nguồn với nhau.' },
    { term: 'Summarising vs. Synthesising', vi: 'tóm tắt và tổng hợp', text: 'Tóm tắt tập trung vào điều mà từng nguồn nói. Tổng hợp tập trung vào việc các nguồn liên hệ với nhau thế nào.', more: 'Một bài nghiên cứu tốt cần cả hai: tóm tắt giúp bạn hiểu từng nghiên cứu, còn tổng hợp giúp bạn xây dựng cách hiểu chung.', ask: 'Tóm tắt khác tổng hợp ở đâu?', note: 'Tóm tắt: một nguồn. Tổng hợp: mối liên hệ giữa các nguồn.' },
    { term: 'Key information', vi: 'thông tin chính', text: 'Khi đọc một nguồn, bạn cần xác định mục đích nghiên cứu, lập luận trung tâm, phương pháp, các phát hiện chính và giới hạn.', more: 'Những yếu tố này giúp bạn biết thông tin nào có ích cho câu hỏi nghiên cứu. Không phải chi tiết nào trong nguồn cũng cần đưa vào Knowledge Brief cuối cùng.', ask: 'Cần rút ra những gì từ một nguồn?', note: 'Mục đích, lập luận, phương pháp, phát hiện, giới hạn.' },
    { term: 'Patterns', vi: 'điểm chung và điểm khác', text: 'Sau khi rút ra thông tin, bạn sắp xếp các phát hiện theo những chủ đề chung. Hãy so sánh xem các nguồn cùng ủng hộ một kết luận, giải thích khác nhau hay cho kết quả mâu thuẫn.', more: 'Khác nhau không có nghĩa là có bên sai, vì các nghiên cứu có thể khảo sát những nhóm người khác nhau, dùng phương pháp khác nhau hoặc diễn ra trong bối cảnh khác nhau.', ask: 'Cần tìm gì khi so các nguồn với nhau?', note: 'Điểm giống, điểm khác và chỗ mâu thuẫn.' },
    { term: 'Academic coherence', vi: 'tính mạch lạc', text: 'Tính mạch lạc (academic coherence) là mức độ các ý nối với nhau một cách logic trong suốt bài viết. Mỗi đoạn cần góp phần vào mục đích chung, và các câu chuyển ý phải làm rõ mối quan hệ giữa các ý.', more: 'Một Knowledge Brief mạch lạc không chỉ liệt kê những phát hiện rời rạc mà dẫn người đọc qua một phần giải thích liền mạch.', ask: 'Các ý có nối với nhau một cách logic không?', note: 'Mỗi phần cần phục vụ nội dung chung của bài.' },
    { term: 'Brief structure', vi: 'cấu trúc của Knowledge Brief', text: 'Knowledge Brief sắp xếp các phát hiện nghiên cứu thành một tài liệu ngắn gọn, dễ đọc, gồm năm phần.', more: 'Chủ đề và bối cảnh (Topic & Background) giới thiệu vấn đề. Phát hiện chính (Key Findings) trình bày điều các nguồn cùng cho thấy và chỗ các nguồn khác nhau. Bằng chứng hỗ trợ (Supporting Evidence) đưa ra số liệu, ví dụ và trích dẫn. Điều rút ra (Key Takeaways) nêu những gì người đọc cần nhớ. Tài liệu tham khảo (References) liệt kê các nguồn đã dùng.', ask: 'Năm phần chính của Knowledge Brief là gì?', note: 'Bối cảnh, phát hiện, bằng chứng, điều rút ra, tài liệu tham khảo.' },
    { term: 'Review', vi: 'đọc lại và chỉnh sửa', text: 'Viết xong, bạn đọc lại Knowledge Brief để kiểm tra độ chính xác của nội dung, bố cục logic, chất lượng tổng hợp và sự thống nhất của trích dẫn.', more: 'Hãy xem mỗi nhận định đã có bằng chứng chưa, các nguồn đã được nối với nhau hay chỉ được liệt kê, và kết luận có phản ánh đúng bằng chứng không.', ask: 'Đánh giá một Knowledge Brief dựa vào đâu?', note: 'Nội dung, logic, cách tổng hợp và trích dẫn.' },
  ],
  words: [
    { term: 'Theme', vi: 'nhóm ý', meaning: 'Một ý chung mà nhiều nguồn cùng nói tới.' },
    { term: 'Finding', vi: 'phát hiện', meaning: 'Điều một nghiên cứu thấy được.' },
    { term: 'Background', vi: 'bối cảnh', meaning: 'Điều người đọc cần biết trước khi nghe kết quả.' },
    { term: 'Takeaway', vi: 'điều rút ra', meaning: 'Điều người đọc nên nhớ sau khi đọc xong.' },
  ],
  rubric: {
    content: { name: 'Độ chính xác của nội dung', meaning: 'Nội dung có đúng với nguồn không?', levels: { 1: 'Có ý không xuất hiện trong nguồn nào.', 2: 'Phần lớn chính xác, nhưng có chỗ khẳng định nhiều hơn nguồn.', 3: 'Mọi ý đều đúng với nội dung của nguồn.', 4: 'Mọi ý đều chính xác và nêu rõ điều các nguồn chưa trả lời được.' } },
    logic: { name: 'Bố cục logic', meaning: 'Các ý có mạch lạc không?', levels: { 1: 'Các câu rời rạc, chưa liên kết với nhau.', 2: 'Có trình tự, nhưng một số chỗ chuyển ý đột ngột.', 3: 'Các phần liên kết với nhau và dễ theo dõi.', 4: 'Các phần liên kết chặt chẽ và mỗi câu đều phục vụ chủ đề.' } },
    synthesis: { name: 'Khả năng tổng hợp', meaning: 'Các nguồn có được nối với nhau không?', levels: { 1: 'Trình bày lần lượt từng nguồn.', 2: 'Nêu được điểm giống nhưng chưa nêu điểm khác.', 3: 'Nêu được cả điểm giống và điểm khác.', 4: 'Nêu được điểm giống, điểm khác và giải thích lý do khác nhau.' } },
    citation: { name: 'Trích dẫn', meaning: 'Trích dẫn có đầy đủ và thống nhất không?', levels: { 1: 'Chưa ghi nguồn trong bài.', 2: 'Có ghi nguồn nhưng còn bỏ sót vài chỗ.', 3: 'Cả ba nguồn đều được trích trong bài.', 4: 'Cả ba nguồn được trích đúng chỗ và khớp với danh mục tài liệu tham khảo.' } },
  },
  reflection: { label: 'Khi phải đọc nhiều nguồn, lần tới bạn sẽ bắt đầu từ đâu?', hint: 'So với cách bạn viết ở đầu bài, bạn sẽ đổi điều gì?' },
};

/** What each practice source found. Made up, and in step with the clues in The Source Detective. */
export const findings: Record<SourceId, { found: string; data: string; ref: Ref }> = {
  journal: {
    found: 'Học sinh dùng mạng xã hội nhiều hơn trong một giờ trước khi ngủ thường chấm chất lượng giấc ngủ của mình thấp hơn. Mối liên hệ này yếu hơn ở những bạn đi ngủ đúng giờ.',
    data: '412 học sinh ở ba trường tự điền phiếu hỏi.',
    ref: { type: 'article', authors: 'Nguyễn, Minh An\nTrần, Thu Hà', year: '2024', title: 'Dùng mạng xã hội trước khi ngủ và chất lượng giấc ngủ của học sinh THPT', place: 'Tạp chí Giấc ngủ Học đường', volume: '12', issue: '2', pages: '45-60' },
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
    ref: { type: 'web', authors: 'Phạm, Hải Yến', year: '2025', title: 'Vì sao con bạn ngủ gật trong lớp?', place: 'Báo Nhịp Trường', link: 'https://bao.example/ngu-gat-trong-lop' },
  },
  website: {
    found: 'Người viết bỏ mạng xã hội bảy ngày và thấy mình ngủ ngon hơn.',
    data: 'Một người, 27 tuổi, tự ghi lại.',
    ref: { type: 'web', authors: 'Sao Đêm', year: '2026', title: 'Bỏ mạng xã hội 7 ngày, mình ngủ ngon hẳn!', place: 'saodem.example', link: 'https://saodem.example/7-ngay-bo-mang' },
  },
};

export const themes: Kind[] = [
  { id: 'link', name: 'Dùng mạng xã hội có liên quan đến giấc ngủ', vi: '', meaning: 'Nguồn này cho thấy mối liên hệ giữa việc dùng mạng xã hội và giấc ngủ.' },
  { id: 'other', name: 'Còn yếu tố khác', vi: '', meaning: 'Nguồn này nhắc tới những lý do khác.' },
  { id: 'both', name: 'Cả hai', vi: '', meaning: 'Nguồn này nói cả hai điều.' },
];

/** The quiz of the reading: three summaries that turn into one paragraph. */
export const roles: Kind[] = [
  { id: 'alike', name: 'Điểm chung', vi: '', meaning: 'Điều nhiều nguồn cùng cho thấy.' },
  { id: 'unlike', name: 'Góc nhìn riêng', vi: '', meaning: 'Điều chỉ một nguồn bổ sung.' },
];
export const three: Item[] = [
  { id: 'A', text: 'Nguồn A: Học sinh lướt mạng nhiều trước khi ngủ thường ngủ kém hơn.', answer: 'alike', why: 'Nguồn này cho thấy mạng xã hội có liên quan đến giấc ngủ kém hơn. Nguồn B cũng nói theo hướng đó.' },
  { id: 'B', text: 'Nguồn B: Thông báo và tin nhắn trên mạng xã hội có thể làm gián đoạn giờ ngủ.', answer: 'alike', why: 'Giống nguồn A, nguồn này cho thấy việc dùng mạng xã hội có liên quan đến giấc ngủ.' },
  { id: 'C', text: 'Nguồn C: Mối liên hệ này mạnh hay yếu còn tùy vào thói quen của từng người.', answer: 'unlike', why: 'Chỉ nguồn này nói rằng mối liên hệ không giống nhau ở mọi người.' },
];
export const joined = [
  'Học sinh dùng mạng xã hội nhiều trước khi ngủ thường ngủ kém hơn (Nguồn A), và thông báo hay tin nhắn có thể làm gián đoạn giờ ngủ (Nguồn B).',
  'Tuy vậy, mối liên hệ này mạnh hay yếu còn tùy vào thói quen của từng người (Nguồn C).',
];
