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
    lead: 'Bạn đã biết chọn nguồn, xem bằng chứng và ghi trích dẫn. Giờ ta gom tất cả lại.',
    parts: [
      {
        title: 'Hai việc khác nhau',
        said: [
          [
            { term: 'Tóm tắt (summarising)', text: 'Rút gọn một nguồn thành vài ý chính.' },
            { term: 'Tổng hợp (synthesising)', text: 'Nối nhiều nguồn với nhau để thấy một bức tranh rộng hơn.' },
          ],
        ],
        ask: 'Hai việc này khác nhau ở đâu?',
        note: 'Tóm tắt nói về một nguồn. Tổng hợp nối nhiều nguồn.',
      },
      {
        title: 'Cách nối các nguồn',
        said: [
          'Nếu bạn viết “nguồn A nói thế này, nguồn B nói thế kia”, đó mới là tóm tắt. Để tổng hợp, hãy hỏi:',
          [
            { text: 'Các nguồn giống nhau ở đâu?' },
            { text: 'Các nguồn khác nhau ở đâu?' },
            { text: 'Vì sao có những điểm khác nhau đó?' },
          ],
        ],
        ask: 'Bạn cần tìm gì khi so các nguồn?',
        note: 'Tìm cả điểm giống lẫn điểm khác.',
      },
      {
        title: 'Khi các nguồn cho kết quả khác nhau',
        said: [
          'Kết quả khác nhau chưa chắc vì có bên làm sai. Có thể các nghiên cứu:',
          [
            { text: 'Khảo sát những nhóm người khác nhau.' },
            { text: 'Dùng phương pháp khác nhau.' },
          ],
        ],
        ask: 'Hai nghiên cứu khác nhau thì tin bên nào?',
        note: 'Đừng vội chọn. Hãy xem mỗi nghiên cứu hỏi ai và làm thế nào.',
      },
      {
        title: 'Năm phần của một Knowledge Brief',
        said: [
          [
            { text: 'Chủ đề và bối cảnh (Topic & Background).' },
            { text: 'Phát hiện chính (Key Findings).' },
            { text: 'Bằng chứng hỗ trợ (Supporting Evidence).' },
            { text: 'Điều rút ra (Key Takeaways).' },
            { text: 'Tài liệu tham khảo (References).' },
          ],
        ],
        ask: 'Phần nào cần có nguồn làm căn cứ?',
        note: 'Phần nào cũng vậy. Mỗi ý trong Knowledge Brief đều cần có nguồn làm căn cứ.',
      },
    ],
  },
  concepts: [
    { term: 'Summarising', vi: 'tóm tắt', said: ['Tóm tắt (summarising) là trình bày các ý chính của một nguồn dưới dạng ngắn hơn mà vẫn giữ ý nghĩa cốt lõi. Bản tóm tắt bỏ những chi tiết không cần thiết và tập trung vào thông tin quan trọng nhất.', 'Ví dụ, một bài báo nghiên cứu dài 10 trang có thể được tóm tắt thành vài câu nêu mục đích, phương pháp và các phát hiện chính.'], ask: 'Tóm tắt làm gì?', note: 'Rút gọn một nguồn thành các ý chính.' },
    { term: 'Synthesising', vi: 'tổng hợp', said: [
      'Tổng hợp (synthesising) là kết hợp thông tin từ nhiều nguồn để hiểu chủ đề một cách rộng hơn. Thay vì mô tả riêng từng nguồn, người nghiên cứu tìm mối liên hệ giữa các phát hiện:',
      [
        { text: 'Điểm giống.' },
        { text: 'Điểm khác.' },
        { text: 'Chỗ mâu thuẫn.' },
      ],
      'Ví dụ, ba nghiên cứu về mạng xã hội và giấc ngủ có thể cùng cho thấy một xu hướng, nhưng khác nhau ở mức độ mạnh yếu của mối liên hệ.',
    ], ask: 'Tổng hợp làm gì?', note: 'Nối các phát hiện từ nhiều nguồn với nhau.' },
    { term: 'Summarising vs. Synthesising', vi: 'tóm tắt và tổng hợp', said: [
      [
        { term: 'Tóm tắt', text: 'Tập trung vào điều mà từng nguồn nói. Việc này giúp bạn hiểu từng nghiên cứu.' },
        { term: 'Tổng hợp', text: 'Tập trung vào việc các nguồn liên hệ với nhau thế nào. Việc này giúp bạn xây dựng cách hiểu chung.' },
      ],
      'Một bài nghiên cứu tốt cần cả hai.',
    ], ask: 'Tóm tắt khác tổng hợp ở đâu?', note: 'Tóm tắt: một nguồn. Tổng hợp: mối liên hệ giữa các nguồn.' },
    { term: 'Key information', vi: 'thông tin chính', said: [
      'Khi đọc một nguồn, bạn cần xác định:',
      [
        { text: 'Mục đích nghiên cứu.' },
        { text: 'Lập luận trung tâm.' },
        { text: 'Phương pháp.' },
        { text: 'Các phát hiện chính.' },
        { text: 'Giới hạn.' },
      ],
      'Những yếu tố này giúp bạn biết thông tin nào có ích cho câu hỏi nghiên cứu. Không phải chi tiết nào trong nguồn cũng cần đưa vào Knowledge Brief cuối cùng.',
    ], ask: 'Cần rút ra những gì từ một nguồn?', note: 'Mục đích, lập luận, phương pháp, phát hiện, giới hạn.' },
    { term: 'Patterns', vi: 'điểm chung và điểm khác', said: [
      'Sau khi rút ra thông tin, bạn sắp xếp các phát hiện theo những chủ đề chung, rồi so sánh các nguồn để tìm:',
      [
        { text: 'Kết luận mà nhiều nguồn cùng ủng hộ.' },
        { text: 'Những cách giải thích khác nhau.' },
        { text: 'Những kết quả mâu thuẫn với nhau.' },
      ],
      'Khác nhau không có nghĩa là có bên sai, vì các nghiên cứu có thể khảo sát những nhóm người khác nhau, dùng phương pháp khác nhau hoặc diễn ra trong bối cảnh khác nhau.',
    ], ask: 'Cần tìm gì khi so các nguồn với nhau?', note: 'Điểm giống, điểm khác và chỗ mâu thuẫn.' },
    { term: 'Academic coherence', vi: 'tính mạch lạc', said: ['Tính mạch lạc (academic coherence) là mức độ các ý nối với nhau một cách logic trong suốt bài viết. Mỗi đoạn cần góp phần vào mục đích chung, và các câu chuyển ý phải làm rõ mối quan hệ giữa các ý.', 'Một Knowledge Brief mạch lạc không chỉ liệt kê những phát hiện rời rạc mà dẫn người đọc qua một phần giải thích liền mạch.'], ask: 'Các ý có nối với nhau một cách logic không?', note: 'Mỗi phần cần phục vụ nội dung chung của bài.' },
    { term: 'Brief structure', vi: 'cấu trúc của Knowledge Brief', said: [
      'Knowledge Brief sắp xếp các phát hiện nghiên cứu thành một tài liệu ngắn gọn, dễ đọc, gồm năm phần:',
      [
        { term: 'Chủ đề và bối cảnh (Topic & Background)', text: 'Giới thiệu vấn đề.' },
        { term: 'Phát hiện chính (Key Findings)', text: 'Trình bày điều các nguồn cùng cho thấy và chỗ các nguồn khác nhau.' },
        { term: 'Bằng chứng hỗ trợ (Supporting Evidence)', text: 'Đưa ra số liệu, ví dụ và trích dẫn.' },
        { term: 'Điều rút ra (Key Takeaways)', text: 'Nêu những gì người đọc cần nhớ.' },
        { term: 'Tài liệu tham khảo (References)', text: 'Liệt kê các nguồn đã dùng.' },
      ],
    ], ask: 'Năm phần chính của Knowledge Brief là gì?', note: 'Bối cảnh, phát hiện, bằng chứng, điều rút ra, tài liệu tham khảo.' },
    { term: 'Review', vi: 'đọc lại và chỉnh sửa', said: [
      'Viết xong, bạn đọc lại Knowledge Brief và tự hỏi:',
      [
        { term: 'Nội dung', text: 'Mỗi nhận định đã có bằng chứng chưa?' },
        { term: 'Bố cục', text: 'Các ý có theo một trình tự logic không?' },
        { term: 'Cách tổng hợp', text: 'Các nguồn đã được nối với nhau hay chỉ được liệt kê?' },
        { term: 'Kết luận', text: 'Kết luận có phản ánh đúng bằng chứng không?' },
        { term: 'Trích dẫn', text: 'Các trích dẫn có thống nhất không?' },
      ],
    ], ask: 'Đánh giá một Knowledge Brief dựa vào đâu?', note: 'Nội dung, bố cục, cách tổng hợp, kết luận và trích dẫn.' },
  ],
  words: [
    { term: 'Theme', vi: 'nhóm ý', meaning: 'Một ý chung mà nhiều nguồn cùng nói tới.' },
    { term: 'Finding', vi: 'phát hiện', meaning: 'Điều một nghiên cứu thấy được.' },
    { term: 'Background', vi: 'bối cảnh', meaning: 'Điều người đọc cần biết trước khi nghe kết quả.' },
    { term: 'Takeaway', vi: 'điều rút ra', meaning: 'Điều người đọc nên nhớ sau khi đọc xong.' },
  ],
  rubric: {
    content: { name: 'Độ chính xác của nội dung', meaning: 'Nội dung có đúng với nguồn không?', tip: 'Đặt từng câu cạnh nguồn của nó. Câu nào nói chắc hơn nguồn thì viết lại cho đúng mức.', levels: { 1: 'Có ý không xuất hiện trong nguồn nào.', 2: 'Phần lớn chính xác, nhưng có chỗ khẳng định nhiều hơn nguồn.', 3: 'Mọi ý đều đúng với nội dung của nguồn.', 4: 'Mọi ý đều chính xác và nêu rõ điều các nguồn chưa trả lời được.' } },
    logic: { name: 'Bố cục logic', meaning: 'Các ý có mạch lạc không?', tip: 'Đọc to cả đoạn. Chỗ nào bị hụt thì thêm một câu nối, câu nào không phục vụ chủ đề thì bỏ.', levels: { 1: 'Các câu rời rạc, chưa liên kết với nhau.', 2: 'Có trình tự, nhưng một số chỗ chuyển ý đột ngột.', 3: 'Các phần liên kết với nhau và dễ theo dõi.', 4: 'Các phần liên kết chặt chẽ và mỗi câu đều phục vụ chủ đề.' } },
    synthesis: { name: 'Khả năng tổng hợp', meaning: 'Các nguồn có được nối với nhau không?', tip: 'Viết một câu có “cả hai nguồn đều” và một câu có “trong khi đó”, rồi giải thích vì sao các nguồn khác nhau.', levels: { 1: 'Trình bày lần lượt từng nguồn.', 2: 'Nêu được điểm giống nhưng chưa nêu điểm khác.', 3: 'Nêu được cả điểm giống và điểm khác.', 4: 'Nêu được điểm giống, điểm khác và giải thích lý do khác nhau.' } },
    citation: { name: 'Trích dẫn', meaning: 'Trích dẫn có đầy đủ và thống nhất không?', tip: 'Đánh dấu mỗi ý lấy từ nguồn. Ý nào chưa có tên tác giả và năm thì bổ sung, rồi đối chiếu với danh mục tài liệu tham khảo.', levels: { 1: 'Chưa ghi nguồn trong bài.', 2: 'Có ghi nguồn nhưng còn bỏ sót vài chỗ.', 3: 'Cả ba nguồn đều được trích trong bài.', 4: 'Cả ba nguồn được trích đúng chỗ và khớp với danh mục tài liệu tham khảo.' } },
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
