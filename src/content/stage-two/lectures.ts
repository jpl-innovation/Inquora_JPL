import type { PosterStep, ReportStep } from '../../lib/types.ts';

// The lessons of Stage 2, in the words of the team's lecture notes ("BÀI GIẢNG - S2" in the document INQUORA final, 2026-12-29).
export type Item = { term?: string; text: string };
/** One piece of a lesson: a small heading, a paragraph (a list may follow it), a list, steps in order, a table with its head on the first row, or a note to keep. */
export type Piece = { h: string } | { term?: string; p: string; list?: Item[] } | { list: Item[] } | { steps: Item[] } | { table: string[][] } | { key: string } | { remember: string };
export type Lecture = {
  code: string;
  title: string;
  vi: string; // the title in the language of the page
  lead?: string; // what the lesson is for, under its title
  sheet?: string; // the name of what is made, above its first box
  goals: string[];
  keep?: string[]; // what to keep in mind while reading
  parts: { title: string; blocks: Piece[] }[];
  practice: { lead: string; steps: string[]; product: string[] };
  takeaways: Item[];
  bold?: string; // the words that stand out wherever the reading says them
  end: string;
};

export const lectures: Record<ReportStep | PosterStep, Lecture> = {
  'read-report': {
    code: 'A1',
    title: 'Explore a Real Research Report',
    vi: 'Phân tích cấu trúc báo cáo nghiên cứu mẫu',
    lead: 'Trước khi bắt đầu viết báo cáo nghiên cứu, hãy tìm hiểu cấu trúc tiêu chuẩn của một bài báo cáo khoa học và chức năng của từng thành phần.',
    keep: [
      'Một báo cáo nghiên cứu tiêu chuẩn gồm nhiều phần, mỗi phần trả lời một câu hỏi riêng.',
      'Phần Results (Kết quả) trình bày khách quan các phát hiện thu được, trong khi phần Discussion (Thảo luận) phân tích và lý giải ý nghĩa của những kết quả đó.',
      'Một báo cáo khoa học chuẩn mực luôn chỉ ra rõ ràng những giới hạn (limitations) của nghiên cứu.',
    ],
    goals: [
      'Giải thích báo cáo nghiên cứu là gì và vì sao cần có cấu trúc rõ ràng.',
      'Nhận diện vai trò của từng phần trong một báo cáo nghiên cứu.',
      'Đọc một báo cáo theo chiến lược và nhận ra sự liên kết giữa các phần.',
    ],
    parts: [
      {
        title: 'Báo cáo nghiên cứu là gì?',
        blocks: [
          { p: 'Research Report (báo cáo nghiên cứu) là văn bản trình bày một cách có hệ thống toàn bộ quá trình và kết quả của một nghiên cứu: vấn đề được đặt ra, những gì đã biết, cách nghiên cứu được thực hiện, kết quả thu được và ý nghĩa của kết quả đó.' },
          { p: 'Báo cáo cần một cấu trúc thống nhất để người đọc có thể theo dõi lập luận, kiểm tra cách bạn làm và đánh giá độ tin cậy của kết luận.' },
          { key: 'Một báo cáo nghiên cứu trả lời bốn việc: Câu hỏi (nghiên cứu điều gì), Cách làm (làm như thế nào), Bằng chứng (tìm thấy gì) và Kết luận (điều đó có nghĩa gì).' },
        ],
      },
      {
        title: 'Cấu trúc và vai trò của từng phần',
        blocks: [
          {
            table: [
              ['Phần', 'Câu hỏi mà phần này trả lời', 'Nội dung chính'],
              [
                'Title & Abstract (Tiêu đề và tóm tắt)',
                'Nghiên cứu này nói về điều gì?',
                'Tên đề tài và bản tóm tắt ngắn (thường 150 đến 250 từ) gồm vấn đề, phương pháp, kết quả chính và kết luận.',
              ],
              ['Introduction (Giới thiệu)', 'Vì sao vấn đề này đáng nghiên cứu?', 'Bối cảnh, vấn đề, câu hỏi nghiên cứu và mục tiêu nghiên cứu.'],
              [
                'Literature Review (Tổng quan tài liệu)',
                'Người khác đã biết gì? Còn thiếu gì?',
                'Tổng hợp nghiên cứu trước, khái niệm chính và khoảng trống nghiên cứu (research gap).',
              ],
              ['Methodology (Phương pháp nghiên cứu)', 'Nghiên cứu được thực hiện như thế nào?', 'Đối tượng, cách chọn mẫu, công cụ thu thập dữ liệu, quy trình và đạo đức nghiên cứu.'],
              ['Results (Kết quả nghiên cứu)', 'Dữ liệu cho thấy điều gì?', 'Trình bày kết quả một cách khách quan bằng văn bản, bảng và biểu đồ.'],
              ['Discussion (Thảo luận)', 'Kết quả có ý nghĩa gì?', 'Diễn giải kết quả, đối chiếu với các nghiên cứu trước, nêu giới hạn và hàm ý.'],
              ['Conclusion (Kết luận)', 'Câu trả lời cuối cùng là gì?', 'Trả lời câu hỏi nghiên cứu, tóm tắt đóng góp và gợi ý hướng nghiên cứu tiếp theo.'],
              ['References (Tài liệu tham khảo)', 'Thông tin đến từ đâu?', 'Danh mục các nguồn đã trích dẫn, theo một chuẩn thống nhất.'],
            ],
          },
          { remember: 'Tên gọi và cách chia phần có thể khác nhau giữa các lĩnh vực và tạp chí. Ví dụ, Literature Review thường được gộp vào Introduction, hoặc Results và Discussion được viết chung. Điều quan trọng là báo cáo vẫn thực hiện đủ các vai trò trên. Abstract nằm ở đầu báo cáo nhưng thường được viết sau cùng.' },
        ],
      },
      {
        title: 'Cách đọc một báo cáo nghiên cứu',
        blocks: [
          { p: 'Bạn không cần đọc báo cáo từ dòng đầu đến dòng cuối ngay từ lần đọc đầu tiên. Một cách đọc hiệu quả:' },
          {
            steps: [
              { text: 'Đọc Title và Abstract để biết nghiên cứu nói về gì và có đáng đọc tiếp không.' },
              { text: 'Tìm câu hỏi nghiên cứu trong Introduction.' },
              { text: 'Đọc Methodology để hiểu dữ liệu được thu thập như thế nào.' },
              { text: 'Xem Results (bảng, biểu đồ) trước khi đọc phần diễn giải, để tự rút ra nhận xét của mình.' },
              { text: 'Đọc Discussion và Conclusion, đặc biệt chú ý phần giới hạn (limitations).' },
            ],
          },
          { term: 'Sợi chỉ xuyên suốt (golden thread)', p: 'Một báo cáo tốt có sự nhất quán giữa các phần:' },
          {
            list: [
              { text: 'Câu hỏi nghiên cứu phải được Conclusion trả lời.' },
              { text: 'Methodology phải phù hợp để trả lời câu hỏi nghiên cứu.' },
              { text: 'Results phải đến từ dữ liệu được thu thập theo Methodology.' },
              { text: 'Discussion và Conclusion không khẳng định vượt quá những gì dữ liệu cho phép.' },
            ],
          },
          { key: 'Khi đọc, hãy luôn hỏi: Phương pháp này có phù hợp để trả lời câu hỏi này không? Kết luận có được dữ liệu ủng hộ không?' },
        ],
      },
    ],
    practice: {
      lead: 'Đọc báo cáo mẫu dưới đây (hoặc chọn một nghiên cứu truy cập mở phù hợp chủ đề bạn quan tâm, đã đánh giá bằng CRAAP Test ở Stage 1). Hoàn thành Report Analysis Sheet:',
      steps: [
        'Với mỗi phần của báo cáo: tóm tắt trong 1 đến 2 câu và ghi vai trò của phần đó.',
        'Trả lời: Câu hỏi nghiên cứu là gì? Phương pháp nào được dùng? Kết luận có được dữ liệu ủng hộ không? Vì sao?',
        'Ghi một điều bạn muốn áp dụng và một điều bạn muốn làm tốt hơn trong báo cáo của chính mình.',
      ],
      product: ['Report Analysis Sheet.'],
    },
    takeaways: [
      { term: 'Nắm vững cấu trúc', text: 'Mỗi phần của báo cáo có một vai trò riêng trong việc trả lời câu hỏi nghiên cứu.' },
      { term: 'Đọc có chiến lược', text: 'Đọc theo thứ tự có chủ đích thay vì đọc tuần tự một cách thụ động.' },
      { term: 'Theo sợi chỉ xuyên suốt', text: 'Câu hỏi, phương pháp, kết quả và kết luận phải khớp với nhau.' },
    ],
    end: 'Học cách viết một báo cáo tốt bắt đầu từ việc đọc một báo cáo tốt một cách có chủ đích.',
  },
  ask: {
    code: 'A2',
    title: 'Develop Your Research Question',
    vi: 'Xây dựng câu hỏi nghiên cứu',
    sheet: 'Phiếu xác định câu hỏi nghiên cứu',
    goals: [
      'Phân biệt rõ ràng giữa chủ đề, vấn đề nghiên cứu và câu hỏi nghiên cứu.',
      'Thu hẹp một chủ đề rộng thành một phạm vi nghiên cứu cụ thể.',
      'Xây dựng và đánh giá được một câu hỏi nghiên cứu rõ ràng, có tính khả thi.',
    ],
    parts: [
      {
        title: 'Từ chủ đề đến câu hỏi nghiên cứu',
        blocks: [
          { p: 'Câu hỏi nghiên cứu (research question) là câu hỏi trung tâm mà toàn bộ công trình nghiên cứu hướng tới giải đáp. Mọi quyết định về tổng quan tài liệu, phương pháp và phân tích dữ liệu đều xuất phát từ câu hỏi này.' },
          { p: 'Người nghiên cứu không thể triển khai đề tài từ một chủ đề quá rộng như “mạng xã hội” hay “giáo dục”, mà cần thu hẹp dần theo các khía cạnh sau:' },
          {
            table: [
              ['Tiêu chí thu hẹp', 'Câu hỏi định hướng', 'Ví dụ minh họa'],
              ['Đối tượng', 'Đối tượng nghiên cứu là ai?', 'Học sinh lớp 10'],
              ['Bối cảnh / phạm vi', 'Nghiên cứu diễn ra ở đâu, trong bối cảnh nào?', 'Một trường trung học phổ thông'],
              ['Khía cạnh', 'Đề tài tập trung vào khía cạnh cụ thể nào?', 'Mức độ tập trung khi tự học'],
              ['Biến số / yếu tố', 'Biến số hoặc yếu tố nào được đưa vào xem xét?', 'Thời lượng sử dụng mạng xã hội mỗi ngày'],
            ],
          },
          {
            term: 'Ví dụ',
            p: 'Thu hẹp dần chủ đề “mạng xã hội”:',
            list: [
              { term: 'Chủ đề ban đầu', text: '“Mạng xã hội”.' },
              { term: 'Thu hẹp', text: '“Mạng xã hội và học sinh”.' },
              { term: 'Cụ thể hóa', text: '“Thời lượng sử dụng mạng xã hội và hoạt động tự học của học sinh lớp 10”.' },
              { term: 'Câu hỏi nghiên cứu', text: '“Thời lượng sử dụng mạng xã hội mỗi ngày có mối liên hệ như thế nào với mức độ tập trung khi tự học của học sinh lớp 10 tại một trường trung học phổ thông?”' },
            ],
          },
          { key: 'Chủ đề xác định lĩnh vực mà người nghiên cứu quan tâm, trong khi câu hỏi nghiên cứu xác định cụ thể vấn đề cần giải đáp, đối tượng khảo sát và phạm vi thực hiện.' },
        ],
      },
      {
        title: 'Tiêu chí của một câu hỏi nghiên cứu tốt',
        blocks: [
          { p: 'Hãy đánh giá câu hỏi nghiên cứu của bạn dựa trên năm tiêu chí sau:' },
          {
            table: [
              ['Tiêu chí', 'Câu hỏi tự kiểm tra'],
              ['Rõ ràng', 'Người đọc có hiểu chính xác nội dung mà không cần diễn giải thêm hay không? Các khái niệm trọng tâm có thể định nghĩa cụ thể được không?'],
              ['Tập trung', 'Phạm vi câu hỏi có đủ cụ thể để giải đáp trong giới hạn thời gian và nguồn lực của nghiên cứu không?'],
              ['Có tính nghiên cứu', 'Câu hỏi có thể được giải đáp thông qua dữ liệu và bằng chứng thực nghiệm, thay vì chỉ dựa trên quan điểm chủ quan không?'],
              ['Khả thi', 'Người nghiên cứu có đủ thời gian, nguồn lực và khả năng tiếp cận đối tượng khảo sát để thu thập dữ liệu không?'],
              ['Có ý nghĩa và đảm bảo đạo đức', 'Kết quả nghiên cứu có mang lại giá trị cho người đọc hoặc cộng đồng không? Quá trình thực hiện có đảm bảo an toàn và không gây tổn hại cho người tham gia không?'],
            ],
          },
          {
            p: 'Ba dạng câu hỏi nghiên cứu thường gặp:',
            list: [
              { term: 'Câu hỏi mô tả', text: '“… như thế nào?”, “… ở mức độ nào?”' },
              { term: 'Câu hỏi tương quan', text: '“… có mối liên hệ như thế nào với …?”' },
              { term: 'Câu hỏi so sánh', text: '“… có sự khác biệt như thế nào giữa …?”' },
            ],
          },
          { remember: 'Với nghiên cứu định lượng, câu hỏi có thể đi kèm giả thuyết (hypothesis), tức là dự đoán có thể kiểm chứng bằng dữ liệu. Nghiên cứu định tính thường không yêu cầu đặt giả thuyết. Cần thận trọng khi sử dụng các từ chỉ quan hệ nhân quả như “ảnh hưởng”, “gây ra”: chỉ nên dùng khi thiết kế nghiên cứu cho phép kết luận về quan hệ nhân quả. Đối với các khảo sát thông thường, kết quả chủ yếu phản ánh mối liên hệ (tương quan).' },
        ],
      },
      {
        title: 'Quá trình hoàn thiện câu hỏi nghiên cứu',
        blocks: [
          {
            table: [
              ['Câu hỏi chưa đạt chuẩn', 'Hạn chế', 'Câu hỏi sau khi điều chỉnh'],
              [
                'Mạng xã hội có tốt không?',
                'Phạm vi quá rộng, mơ hồ, mang tính đánh giá chung chung',
                'Thời lượng sử dụng mạng xã hội mỗi ngày có mối liên hệ như thế nào với mức độ tập trung khi tự học của học sinh lớp 10 tại một trường trung học phổ thông?',
              ],
              [
                'Có nên cấm điện thoại trong trường học không?',
                'Câu hỏi mang tính đánh giá giá trị (nên/không nên), khó giải đáp bằng dữ liệu thực nghiệm',
                'Học sinh và giáo viên tại một trường trung học phổ thông nhận định như thế nào về tác động của quy định hạn chế sử dụng điện thoại đối với việc học tập trên lớp?',
              ],
              [
                'Tại sao học sinh Việt Nam học kém tiếng Anh?',
                'Mang tính áp đặt kết luận sẵn có, phạm vi đối tượng quá rộng',
                'Học sinh lớp 10 tại một trường trung học phổ thông gặp phải những khó khăn nào trong quá trình rèn luyện kỹ năng nói tiếng Anh?',
              ],
            ],
          },
          { h: 'Quy trình xây dựng câu hỏi nghiên cứu' },
          {
            steps: [
              { text: 'Liệt kê từ 3 đến 5 chủ đề mà bạn thực sự quan tâm nghiên cứu.' },
              { text: 'Đọc tài liệu tổng quan để nắm bắt thực trạng nghiên cứu hiện tại về các chủ đề đó.' },
              { text: 'Thu hẹp phạm vi đề tài theo bốn khía cạnh: đối tượng, bối cảnh, khía cạnh tập trung và biến số.' },
              { text: 'Đề xuất tối thiểu 3 phương án câu hỏi nghiên cứu khác nhau.' },
              { text: 'Đánh giá từng phương án dựa trên bảng năm tiêu chí ở trên để lựa chọn câu hỏi tối ưu nhất.' },
              { text: 'Xác định các khái niệm trọng tâm trong câu hỏi cần được định nghĩa rõ ràng.' },
            ],
          },
          { remember: 'Câu hỏi đầu tiên thường chưa đạt. Hãy sửa dần cho đến khi câu hỏi đủ hẹp và trả lời được bằng dữ liệu.' },
        ],
      },
    ],
    practice: {
      lead: '',
      steps: [
        'Xây dựng 3 phương án câu hỏi nghiên cứu cho đề tài của bạn.',
        'Đánh giá từng phương án dựa trên năm tiêu chí, lựa chọn một phương án tối ưu và lý giải cơ sở lựa chọn.',
        'Viết một đoạn văn ngắn (từ 3 đến 4 câu) trình bày tính cấp thiết của câu hỏi nghiên cứu và xác định đối tượng quan tâm đến kết quả nghiên cứu.',
      ],
      product: ['Phiếu xác định câu hỏi nghiên cứu (bao gồm câu hỏi nghiên cứu hoàn chỉnh, định nghĩa các khái niệm trọng tâm và lý do nghiên cứu).'],
    },
    takeaways: [
      { term: 'Thu hẹp phạm vi', text: 'Cụ thể hóa chủ đề dựa trên bốn khía cạnh: đối tượng, bối cảnh, khía cạnh tập trung và biến số.' },
      { term: 'Đảm bảo tính nghiên cứu', text: 'Câu hỏi phải được giải đáp bằng dữ liệu và bằng chứng thực nghiệm, không dựa trên quan điểm chủ quan.' },
      { term: 'Kiểm tra trước khi triển khai', text: 'Đối chiếu câu hỏi với các tiêu chí về tính rõ ràng, tập trung, khả thi và đạo đức nghiên cứu trước khi bắt tay vào thực hiện.' },
    ],
    end: 'Một câu hỏi nghiên cứu chuẩn xác sẽ định hướng cho toàn bộ quá trình nghiên cứu phía sau.',
  },
  literature: {
    code: 'A3',
    title: 'Build Your Literature Review',
    vi: 'Xây dựng phần tổng quan tài liệu',
    sheet: 'Literature Matrix',
    goals: [
      'Giải thích được mục đích của phần tổng quan tài liệu và phân biệt với việc liệt kê tóm tắt từng nguồn rời rạc.',
      'Tìm kiếm, chọn lọc và ghi chú tài liệu tham khảo một cách có hệ thống.',
      'Tổng hợp tài liệu theo từng chủ đề và xác định được khoảng trống nghiên cứu.',
    ],
    parts: [
      {
        title: 'Khái niệm và vai trò của tổng quan tài liệu',
        blocks: [
          { p: 'Tổng quan tài liệu (literature review) là phần phân tích và tổng hợp các nghiên cứu, khung lý thuyết và dữ liệu liên quan đến câu hỏi nghiên cứu của bạn, nhằm xác định vị trí của đề tài hiện tại trong hệ thống tri thức đã được thiết lập.' },
          { p: 'Phần tổng quan tài liệu giúp người nghiên cứu:' },
          {
            list: [
              { text: 'Nắm vững các khái niệm và nền tảng lý thuyết cốt lõi của vấn đề.' },
              { text: 'Nhận diện hướng tiếp cận, phương pháp nghiên cứu và kết quả phát hiện từ các công trình đi trước.' },
              { text: 'Tránh lặp lại những nội dung đã được giải quyết, đồng thời kế thừa kinh nghiệm về mặt phương pháp luận.' },
              { text: 'Chỉ ra khoảng trống tri thức mà nghiên cứu hiện tại góp phần giải quyết.' },
            ],
          },
          { key: 'Tổng quan tài liệu không phải là danh sách tóm tắt từng bài báo một cách rời rạc, mà là một lập luận có hệ thống được xây dựng từ nhiều nguồn nhằm dẫn dắt người đọc đến câu hỏi cốt lõi: “Vì sao nghiên cứu này cần được thực hiện?”' },
        ],
      },
      {
        title: 'Tìm kiếm, chọn lọc và ghi chú tài liệu',
        blocks: [
          { h: 'Bước 1: Tìm kiếm' },
          {
            list: [
              { text: 'Từ khóa lấy từ các khái niệm chính trong câu hỏi nghiên cứu, kèm từ đồng nghĩa (tiếng Việt và tiếng Anh).' },
              { text: 'Trên Google Scholar: dùng dấu ngoặc kép cho cụm cố định (“academic stress”), OR để mở rộng từ khóa, dấu trừ (-) để loại trừ kết quả không liên quan.' },
              { text: 'Khai thác danh mục References của một bài tốt để tìm thêm nguồn, và xem mục “Cited by” để tìm các nghiên cứu mới hơn trích dẫn bài đó.' },
            ],
          },
          { h: 'Bước 2: Chọn lọc' },
          {
            p: 'Áp dụng CRAAP Test (Stage 1) để đánh giá nguồn:',
            list: [
              { term: 'Nguồn học thuật (Academic Sources)', text: 'Ưu tiên dùng.' },
              { term: 'Nguồn từ tổ chức', text: 'Dùng khi cần số liệu và bối cảnh.' },
              { term: 'Số lượng', text: 'Với dự án cấp THPT, một mục tiêu hợp lý là khoảng 8 đến 12 nguồn chất lượng, trừ khi giáo viên hoặc cuộc thi có yêu cầu khác.' },
            ],
          },
          { h: 'Bước 3: Đọc và ghi chú' },
          {
            p: 'Dùng Literature Matrix để ghi chú cùng những loại thông tin cho mọi nguồn, giúp so sánh dễ dàng. Bảng có sáu cột:',
            list: [
              { text: 'Nguồn (tác giả, năm).' },
              { text: 'Câu hỏi hoặc mục tiêu.' },
              { text: 'Phương pháp và đối tượng.' },
              { text: 'Phát hiện chính.' },
              { text: 'Giới hạn.' },
              { text: 'Mức liên quan đến câu hỏi nghiên cứu của bạn.' },
            ],
          },
          { remember: 'Tìm rộng, chọn kỹ, rồi ghi chú mọi nguồn theo cùng một bảng.' },
        ],
      },
      {
        title: 'Tổng hợp và viết phần tổng quan tài liệu',
        blocks: [
          { p: 'Tổng hợp (synthesis) là kết nối nhiều nguồn để rút ra bức tranh chung: điểm đồng thuận, điểm mâu thuẫn và điều còn thiếu. Hãy tổ chức bài viết theo chủ đề (theme), không theo từng nguồn.' },
          {
            list: [
              { text: 'Cách viết chưa tốt: “Nguồn A nói … Nguồn B nói … Nguồn C nói …”' },
              { text: 'Cách viết tốt: Mỗi đoạn có một ý chủ đạo, kết hợp bằng chứng từ nhiều nguồn, so sánh hoặc đối chiếu chúng, rồi liên hệ với câu hỏi nghiên cứu.' },
            ],
          },
          {
            term: 'Xác định khoảng trống nghiên cứu (research gap)',
            p: 'Khoảng trống có thể là:',
            list: [
              { text: 'Chưa có nghiên cứu ở một nhóm đối tượng hoặc bối cảnh cụ thể (ví dụ học sinh THPT tại Việt Nam).' },
              { text: 'Các kết quả trước đây mâu thuẫn nhau.' },
              { text: 'Phương pháp trước đây còn hạn chế.' },
              { text: 'Dữ liệu đã cũ.' },
            ],
          },
          { p: 'Nhiều nghiên cứu đã … (Tác giả A, năm; Tác giả B, năm). Tuy nhiên, … vẫn chưa được …. Vì vậy, nghiên cứu này tìm hiểu …' },
          { remember: 'Với một dự án học sinh, đóng góp không nhất thiết phải là phát hiện hoàn toàn mới. Áp dụng một câu hỏi đã có vào một bối cảnh mới, với dữ liệu thật do bạn thu thập, cũng là một đóng góp hợp lệ. Luôn diễn đạt lại bằng lời của mình và trích dẫn mọi ý tưởng và số liệu lấy từ nguồn khác theo một chuẩn thống nhất (ví dụ APA 7).' },
        ],
      },
    ],
    practice: {
      lead: '',
      steps: [
        'Tìm và chọn ít nhất 8 nguồn phù hợp, đánh giá bằng CRAAP Test.',
        'Hoàn thành Literature Matrix cho các nguồn đã chọn.',
        'Nhóm các nguồn thành 2 đến 3 chủ đề và viết phần tổng quan tài liệu ngắn (khoảng 400 đến 600 từ), kết thúc bằng một câu nêu khoảng trống nghiên cứu và dẫn vào câu hỏi nghiên cứu.',
      ],
      product: ['Literature Matrix và bản thảo phần tổng quan tài liệu.'],
    },
    takeaways: [
      { term: 'Tổng hợp thay vì tóm tắt', text: 'Kết nối các nguồn tài liệu theo từng chủ đề chung thay vì liệt kê rời rạc từng nguồn.' },
      { term: 'Thực hiện có hệ thống', text: 'Tìm kiếm, đánh giá và ghi chú tài liệu theo một quy trình nhất quán.' },
      { term: 'Xác định vị trí nghiên cứu', text: 'Chỉ ra những tri thức đã được thiết lập, những khía cạnh còn thiếu sót và đóng góp cụ thể của đề tài hiện tại.' },
    ],
    end: 'Chất lượng của phần tổng quan tài liệu không nằm ở số lượng nguồn được liệt kê, mà ở việc làm rõ tính cấp thiết của nghiên cứu hiện tại.',
  },
  method: {
    code: 'A4',
    title: 'Design Your Methodology',
    vi: 'Thiết kế phương pháp nghiên cứu',
    sheet: 'Kế hoạch phương pháp nghiên cứu',
    goals: [
      'Phân biệt được ba hướng tiếp cận: nghiên cứu định lượng, nghiên cứu định tính và nghiên cứu hỗn hợp.',
      'Lựa chọn phương pháp và công cụ thu thập dữ liệu tương thích với câu hỏi nghiên cứu.',
      'Xác định rõ đối tượng khảo sát, phương pháp chọn mẫu và các nguyên tắc đạo đức nghiên cứu.',
    ],
    parts: [
      {
        title: 'Lựa chọn hướng tiếp cận nghiên cứu',
        blocks: [
          { p: 'Phương pháp nghiên cứu (methodology) là bản thiết kế chi tiết về quy trình thu thập và phân tích dữ liệu nhằm giải đáp câu hỏi nghiên cứu. Phần này cần được trình bày rõ ràng, minh bạch để người đọc nắm bắt chính xác quy trình thực hiện và có khả năng tái lập nghiên cứu.' },
          {
            table: [
              ['Hướng tiếp cận', 'Loại dữ liệu', 'Phạm vi áp dụng', 'Cách thu thập phổ biến'],
              ['Định lượng', 'Dữ liệu dạng số, có thể đo lường', 'Khi cần xác định mức độ, tần suất, so sánh sự khác biệt giữa các nhóm hoặc đo lường mối liên hệ giữa các biến số', 'Bảng hỏi khảo sát có thang đo, thực nghiệm'],
              ['Định tính', 'Dữ liệu ngôn từ, mô tả, quan sát', 'Khi cần tìm hiểu sâu về trải nghiệm, quan điểm, thái độ và động cơ của đối tượng', 'Phỏng vấn sâu, thảo luận nhóm tập trung, quan sát'],
              ['Hỗn hợp', 'Kết hợp dữ liệu định lượng và định tính để cùng trả lời một câu hỏi', 'Khi cần vừa đo lường khái quát trên diện rộng, vừa lý giải chuyên sâu bản chất vấn đề', 'Khảo sát bằng bảng hỏi, kết hợp phỏng vấn sâu một nhóm đối tượng tham gia'],
            ],
          },
          { key: 'Phương pháp nghiên cứu được quyết định bởi câu hỏi nghiên cứu chứ không phải ngược lại. Các câu hỏi dạng “ở mức độ nào / bao nhiêu / có mối liên hệ gì” thường đòi hỏi dữ liệu định lượng, trong khi các câu hỏi dạng “như thế nào / vì sao / trải nghiệm ra sao” thường cần đến dữ liệu định tính.' },
        ],
      },
      {
        title: 'Các thành phần của phương pháp nghiên cứu',
        blocks: [
          {
            table: [
              ['Thành phần', 'Nội dung cần làm rõ'],
              ['Thiết kế nghiên cứu', 'Bạn áp dụng loại hình nghiên cứu nào: khảo sát, phỏng vấn, thực nghiệm hay phân tích tài liệu? Vì sao thiết kế này phù hợp với câu hỏi nghiên cứu?'],
              ['Đối tượng và chọn mẫu', 'Nghiên cứu hướng tới nhóm đối tượng nào (tổng thể)? Bạn lựa chọn mẫu khảo sát gồm những ai, quy mô bao nhiêu người và áp dụng phương pháp chọn mẫu nào?'],
              ['Công cụ nghiên cứu', 'Bạn sử dụng công cụ thu thập dữ liệu nào (bảng hỏi khảo sát, bảng hướng dẫn phỏng vấn) và công cụ đó đo lường biến số hoặc khía cạnh gì?'],
              ['Quy trình thực hiện', 'Quá trình thu thập dữ liệu được tiến hành theo trình tự các bước nào, tại địa điểm nào và trong khoảng thời gian bao lâu?'],
              ['Kế hoạch phân tích dữ liệu', 'Bạn dự kiến xử lý và phân tích dữ liệu thu được bằng phương pháp nào?'],
              ['Đạo đức nghiên cứu', 'Bạn áp dụng những biện pháp nào để bảo vệ quyền lợi và thông tin của người tham gia?'],
            ],
          },
          {
            term: 'Phương pháp chọn mẫu',
            p: 'Không thể hỏi tất cả mọi người, nên bạn chọn một phần để thu thập dữ liệu.',
            list: [
              { term: 'Tổng thể', text: 'Toàn bộ nhóm đối tượng mà nghiên cứu hướng tới tìm hiểu.' },
              { term: 'Mẫu', text: 'Một phần của tổng thể được lựa chọn để trực tiếp thu thập dữ liệu.' },
              { term: 'Chọn mẫu ngẫu nhiên', text: 'Giúp mẫu có tính đại diện cao hơn.' },
              { term: 'Chọn mẫu thuận tiện', text: 'Lựa chọn những đối tượng dễ tiếp cận. Cách này tiết kiệm thời gian nhưng không đảm bảo tính đại diện cho toàn bộ tổng thể. Nếu dùng, bạn cần nêu rõ giới hạn này và không khái quát hóa kết quả cho quy mô lớn hơn.' },
              { term: 'Trong nghiên cứu định tính', text: 'Cỡ mẫu thường nhỏ hơn, vì mục tiêu là thấu hiểu chuyên sâu bản chất vấn đề thay vì tìm kiếm tính đại diện thống kê.' },
            ],
          },
          {
            term: 'Thiết kế công cụ thu thập dữ liệu',
            p: 'Đối với bảng hỏi khảo sát:',
            list: [
              { text: 'Mỗi câu hỏi chỉ tập trung vào một nội dung.' },
              { text: 'Sử dụng ngôn ngữ rõ ràng, dễ hiểu.' },
              { text: 'Tránh câu hỏi dẫn dắt (câu hỏi gợi ý sẵn phương án trả lời mong muốn).' },
              { text: 'Duy trì thang đo nhất quán (ví dụ thang đo từ 1 đến 5).' },
              { text: 'Khảo sát thử trên một nhóm nhỏ trước khi triển khai chính thức.' },
            ],
          },
          {
            table: [
              ['Khái niệm', 'Ý nghĩa'],
              ['Độ giá trị', 'Công cụ có thực sự đo lường chính xác khái niệm hoặc biến số mà nghiên cứu đặt ra hay không?'],
              ['Độ tin cậy', 'Khi tiến hành đo lường lặp lại trong những điều kiện tương tự, công cụ có cho ra kết quả nhất quán và ổn định hay không?'],
            ],
          },
          { remember: 'Đọc phần này, người khác phải biết bạn hỏi ai, hỏi bằng cách nào và phân tích ra sao.' },
        ],
      },
      {
        title: 'Đạo đức nghiên cứu đối với đối tượng tham gia là con người',
        blocks: [
          {
            list: [
              { term: 'Tính tự nguyện', text: 'Người tham gia có quyền từ chối hoặc dừng tham gia nghiên cứu ở bất kỳ thời điểm nào mà không phải chịu bất kỳ hệ lụy hay ảnh hưởng tiêu cực nào.' },
              { term: 'Sự đồng thuận trên cơ sở hiểu biết đầy đủ', text: 'Giải thích minh bạch mục đích nghiên cứu, quy trình người tham gia sẽ thực hiện và mục đích sử dụng dữ liệu trước khi họ xác nhận đồng ý tham gia.' },
              { term: 'Đối tượng dưới 18 tuổi', text: 'Cần tuân thủ quy định của nhà trường và có văn bản đồng ý của phụ huynh hoặc người giám hộ hợp pháp theo quy định.' },
              { term: 'Bảo mật và ẩn danh', text: 'Không thu thập họ tên hay thông tin định danh cá nhân nếu không thực sự cần thiết; sử dụng mã định danh thay cho họ tên (P01, P02…) và lưu trữ dữ liệu an toàn.' },
              { term: 'Nguyên tắc không gây tổn hại', text: 'Tránh đặt các câu hỏi gây áp lực tâm lý hoặc khai thác các chủ đề nhạy cảm (như vấn đề sức khỏe tâm thần nghiêm trọng, bạo lực) nếu không có sự giám sát và hướng dẫn chuyên môn phù hợp.' },
              { term: 'Nguyên tắc tối thiểu hóa dữ liệu', text: 'Chỉ thu thập những thông tin thực sự cần thiết; mỗi câu hỏi khảo sát đều phải phục vụ trực tiếp cho việc giải đáp câu hỏi nghiên cứu.' },
            ],
          },
          { remember: 'Vui lòng trình bày kế hoạch nghiên cứu để giáo viên hoặc người hướng dẫn rà soát trước khi tiến hành thu thập dữ liệu. Không một đề tài nghiên cứu nào có giá trị đến mức đánh đổi sự an toàn hoặc quyền riêng tư của người tham gia.' },
        ],
      },
    ],
    practice: { lead: 'Xây dựng kế hoạch phương pháp nghiên cứu. Bản kế hoạch gồm:', steps: ['Hướng tiếp cận nghiên cứu và cơ sở lựa chọn.', 'Đối tượng khảo sát và phương pháp chọn mẫu.', 'Công cụ thu thập dữ liệu: bảng hỏi gồm 8 đến 12 câu hoặc bộ 5 đến 8 câu hỏi phỏng vấn.', 'Quy trình thực hiện.', 'Kế hoạch phân tích dữ liệu.', 'Các biện pháp đảm bảo đạo đức nghiên cứu, kèm phiếu thông tin và xác nhận đồng ý tham gia.', 'Sau đó, thử công cụ trên 2 đến 3 người để điều chỉnh những câu hỏi chưa rõ nghĩa.'], product: ['Kế hoạch phương pháp nghiên cứu và bản thảo công cụ thu thập dữ liệu.'] },
    takeaways: [
      { term: 'Tương thích với câu hỏi nghiên cứu', text: 'Phương pháp nghiên cứu phải phù hợp để giải đáp trực tiếp câu hỏi nghiên cứu đặt ra.' },
      { term: 'Minh bạch về chọn mẫu', text: 'Nêu rõ đối tượng lựa chọn, cơ sở chọn mẫu cũng như những giới hạn của phương pháp chọn mẫu đó.' },
      { term: 'Bảo vệ người tham gia', text: 'Tuân thủ đạo đức nghiên cứu là yêu cầu bắt buộc, không phải thủ tục tùy chọn.' },
    ],
    end: 'Một thiết kế phương pháp nghiên cứu chuẩn mực không cần quá phức tạp, nhưng phải tương thích với câu hỏi nghiên cứu và đảm bảo khả năng tái lập.',
  },
  data: {
    code: 'A5',
    title: 'Collect & Analyse Data',
    vi: 'Thu thập và phân tích dữ liệu',
    sheet: 'Data Analysis Sheet',
    goals: [
      'Thu thập, ghi chép và tổ chức dữ liệu theo kế hoạch.',
      'Thực hiện phân tích cơ bản: thống kê mô tả (định lượng) và phân tích chủ đề (định tính).',
      'Diễn giải kết quả một cách thận trọng, trung thực và không vượt quá dữ liệu.',
    ],
    parts: [
      {
        title: 'Thu thập và quản lý dữ liệu',
        blocks: [
          { p: 'Hãy thu thập dữ liệu theo đúng kế hoạch phương pháp nghiên cứu. Nếu phải thay đổi (ví dụ thay đổi số người tham gia, cách tiếp cận), ghi lại thay đổi và lý do, vì phần này sẽ xuất hiện trong báo cáo.' },
          {
            list: [
              { term: 'Tổ chức dữ liệu', text: 'Với dữ liệu định lượng, dùng bảng tính: mỗi hàng là một người tham gia, mỗi cột là một biến, mỗi người có một mã riêng (P01, P02…).' },
              { term: 'Lưu bản gốc', text: 'Giữ nguyên bản dữ liệu thô, làm việc trên bản sao, và sao lưu ở nơi an toàn.' },
              { term: 'Làm sạch dữ liệu (data cleaning)', text: 'Kiểm tra dữ liệu thiếu, trùng lặp hoặc giá trị bất thường. Đừng xóa dữ liệu chỉ vì nó không như mong đợi. Nếu loại bỏ, phải ghi rõ lý do.' },
              { term: 'Dữ liệu phỏng vấn', text: 'Chỉ ghi âm khi người tham gia đồng ý; chuyển thành văn bản (bản gỡ băng) và ẩn thông tin nhận diện.' },
            ],
          },
          { key: 'Dữ liệu không như kỳ vọng vẫn là kết quả hợp lệ. Mục tiêu của nghiên cứu là tìm hiểu sự thật, không phải chứng minh mình đúng.' },
        ],
      },
      {
        title: 'Phân tích dữ liệu định lượng cơ bản',
        blocks: [
          {
            table: [
              ['Chỉ số', 'Ý nghĩa', 'Công thức (Google Sheets / Excel)'],
              ['Tần suất & phần trăm', 'Có bao nhiêu người chọn mỗi đáp án; % = (số người chọn ÷ tổng số trả lời) × 100', 'COUNTIF'],
              ['Trung bình (mean)', 'Tổng các giá trị chia cho số lượng; dễ bị ảnh hưởng bởi giá trị cực đoan', 'AVERAGE'],
              ['Trung vị (median)', 'Giá trị ở giữa khi sắp xếp dữ liệu (nếu số giá trị là số chẵn thì lấy trung bình của hai giá trị ở giữa); ít bị ảnh hưởng bởi giá trị cực đoan', 'MEDIAN'],
              ['Yếu vị (mode)', 'Giá trị xuất hiện nhiều nhất', 'MODE'],
              ['Độ phân tán', 'Dữ liệu tập trung hay rải rộng quanh giá trị trung bình (độ lệch chuẩn)', 'STDEV'],
              ['Tương quan', 'Mức độ hai biến cùng thay đổi; hệ số r nằm từ −1 đến +1', 'CORREL'],
            ],
          },
          { remember: 'Tương quan không có nghĩa là nhân quả. Nếu hai biến cùng thay đổi, chưa thể kết luận biến này gây ra biến kia, vì có thể còn các yếu tố khác. Với mẫu nhỏ hoặc mẫu thuận tiện, hãy mô tả kết quả trong phạm vi mẫu của bạn. Ở cấp THPT, thống kê mô tả thường là đủ; nếu muốn dùng kiểm định thống kê, hãy tìm hiểu kỹ điều kiện áp dụng hoặc nhờ giáo viên hướng dẫn.' },
        ],
      },
      {
        title: 'Phân tích dữ liệu định tính và diễn giải kết quả',
        blocks: [
          { p: 'Phân tích chủ đề (thematic analysis) là phương pháp phổ biến để tìm các mẫu ý nghĩa trong dữ liệu định tính, được Braun và Clarke (2006) mô tả một cách có hệ thống qua sáu giai đoạn:' },
          {
            steps: [
              { term: 'Làm quen với dữ liệu', text: 'Đọc đi đọc lại bản gỡ băng và ghi chú ấn tượng ban đầu.' },
              { term: 'Tạo mã ban đầu', text: 'Gắn nhãn ngắn cho các đoạn có ý nghĩa.' },
              { term: 'Tìm chủ đề', text: 'Nhóm các mã có liên quan thành chủ đề tiềm năng.' },
              { term: 'Xem xét lại chủ đề', text: 'Kiểm tra chủ đề có khớp với các đoạn dữ liệu và với toàn bộ dữ liệu không.' },
              { term: 'Xác định và đặt tên chủ đề', text: 'Mô tả rõ mỗi chủ đề nói lên điều gì.' },
              { term: 'Viết báo cáo', text: 'Trình bày chủ đề kèm trích dẫn tiêu biểu (ẩn danh) làm bằng chứng.' },
            ],
          },
          {
            term: 'Diễn giải thận trọng',
            p: 'Khi diễn giải, hãy phân biệt rõ:',
            list: [
              { term: 'Kết quả', text: 'Dữ liệu cho thấy gì.' },
              { term: 'Diễn giải', text: 'Điều đó có thể có nghĩa là gì.' },
              { term: 'Giới hạn', text: 'Điều dữ liệu không cho phép kết luận.' },
            ],
          },
          { remember: 'Không chọn lọc chỉ những dữ liệu ủng hộ giả định của bạn.' },
        ],
      },
    ],
    practice: {
      lead: 'Hoàn thành Data Analysis Sheet gồm:',
      steps: [
        'Bảng dữ liệu đã được tổ chức và làm sạch (đã ẩn danh).',
        '3 đến 5 kết quả chính: bảng hoặc biểu đồ nháp với dữ liệu định lượng, hoặc các chủ đề kèm trích dẫn với dữ liệu định tính.',
        '3 đến 5 câu diễn giải ngắn cho mỗi kết quả và một đoạn nêu giới hạn của dữ liệu.',
      ],
      product: ['Data Analysis Sheet.'],
    },
    takeaways: [
      { term: 'Quản lý dữ liệu ngăn nắp', text: 'Tổ chức, lưu bản gốc và làm sạch dữ liệu có ghi chép rõ ràng.' },
      { term: 'Phân tích đúng loại dữ liệu', text: 'Thống kê mô tả cho dữ liệu số, phân tích chủ đề cho dữ liệu lời nói.' },
      { term: 'Diễn giải trung thực', text: 'Không vượt quá dữ liệu và không nhầm tương quan với nhân quả.' },
    ],
    end: 'Dữ liệu không tự lên tiếng. Chính cách bạn phân tích và diễn giải mới tạo ra ý nghĩa.',
  },
  write: {
    code: 'A6',
    title: 'Write Your Research Report',
    vi: 'Viết báo cáo nghiên cứu',
    goals: [
      'Lập kế hoạch và viết báo cáo hoàn chỉnh từ Introduction đến Conclusion.',
      'Sử dụng văn phong học thuật rõ ràng, khách quan và có trích dẫn đúng chuẩn.',
      'Rà soát và hoàn thiện báo cáo trước khi nộp.',
    ],
    parts: [
      {
        title: 'Lên kế hoạch viết từ những gì bạn đã có',
        blocks: [
          { p: 'Bạn không bắt đầu từ trang giấy trắng. Mỗi phần của báo cáo được xây dựng từ sản phẩm của các bài trước:' },
          {
            table: [
              ['Phần', 'Nguyên liệu từ', 'Độ dài tham khảo'],
              ['Introduction (Giới thiệu)', 'Phiếu xác định câu hỏi nghiên cứu', '300 đến 400 từ'],
              ['Literature Review (Tổng quan tài liệu)', 'Literature Matrix và bản thảo phần tổng quan tài liệu (Bài A3)', '400 đến 600 từ'],
              ['Methodology (Phương pháp nghiên cứu)', 'Kế hoạch phương pháp nghiên cứu (cập nhật theo đúng những gì bạn đã thực hiện)', '300 đến 500 từ'],
              ['Results (Kết quả nghiên cứu)', 'Data Analysis Sheet', '400 đến 600 từ'],
              ['Discussion (Thảo luận)', 'Kết quả, Literature Review, phần giới hạn', '500 đến 700 từ'],
              ['Conclusion (Kết luận)', 'Câu hỏi nghiên cứu và các phát hiện chính', '200 đến 300 từ'],
              ['Abstract (Tóm tắt)', 'Toàn bộ báo cáo', '150 đến 250 từ'],
            ],
          },
          { p: 'Độ dài trên chỉ mang tính tham khảo. Hãy ưu tiên yêu cầu của giáo viên hoặc cuộc thi. Trên trang này, câu hỏi và mục tiêu nghiên cứu, cũng như phần giới hạn, có ô riêng, nên bạn không cần viết lại trong Introduction và Discussion.' },
          { key: 'Bạn không cần viết theo thứ tự trình bày. Một thứ tự thuận lợi là: Methodology, Results, Introduction và Literature Review, Discussion, Conclusion, cuối cùng là Abstract và Title.' },
        ],
      },
      {
        title: 'Viết từng phần',
        blocks: [
          {
            list: [
              { term: 'Introduction (Giới thiệu)', text: 'Đi từ rộng đến hẹp: bối cảnh, rồi vấn đề và khoảng trống, rồi câu hỏi nghiên cứu và mục tiêu.' },
              { term: 'Methodology (Phương pháp nghiên cứu)', text: 'Trình bày những gì bạn đã thực hiện, không phải dự định; đủ chi tiết để người khác tái lập; nêu rõ cách chọn mẫu, giới hạn và các biện pháp đạo đức.' },
              { term: 'Results (Kết quả nghiên cứu)', text: 'Chỉ báo cáo điều tìm thấy, chưa diễn giải sâu. Mỗi bảng và biểu đồ có số thứ tự, tiêu đề và được nhắc đến trong văn bản. Báo cáo cả kết quả không như kỳ vọng.' },
              { term: 'Discussion (Thảo luận)', text: 'Trả lời câu hỏi “vậy thì sao?”: tóm tắt phát hiện chính, diễn giải, đối chiếu với Literature Review (kết quả có ủng hộ hay khác với nghiên cứu trước?), nêu giới hạn, rồi đến hàm ý và đề xuất.' },
              { term: 'Conclusion (Kết luận)', text: 'Trả lời trực tiếp câu hỏi nghiên cứu; không đưa dữ liệu hay lập luận mới.' },
              { term: 'Abstract (Tóm tắt)', text: 'Viết cuối cùng, gồm vấn đề, phương pháp, kết quả chính và kết luận.' },
            ],
          },
          { remember: 'Nhận xét về giới hạn của nghiên cứu (ví dụ cỡ mẫu nhỏ, mẫu thuận tiện, thời gian ngắn) không làm báo cáo yếu đi. Ngược lại, đó là dấu hiệu của sự trung thực và hiểu biết về nghiên cứu.' },
        ],
      },
      {
        title: 'Văn phong, trích dẫn và rà soát',
        blocks: [
          {
            term: 'Văn phong học thuật',
            p: 'Rõ ràng, khách quan, chính xác.',
            list: [
              { term: 'Tránh', text: 'Các khẳng định tuyệt đối (“chứng minh”, “luôn luôn”, “tất cả”) khi dữ liệu chỉ cho thấy một xu hướng.' },
              { term: 'Nên dùng', text: 'Cách diễn đạt phù hợp mức độ bằng chứng như “cho thấy”, “gợi ý rằng”, “phù hợp với”.' },
            ],
          },
          { term: 'Trích dẫn', p: 'Dùng một chuẩn nhất quán trong toàn bộ báo cáo (APA 7 là lựa chọn phổ biến, trừ khi có yêu cầu khác). Mỗi nguồn được trích trong văn bản phải có trong danh mục References, và ngược lại.' },
          { h: 'Danh sách rà soát trước khi nộp' },
          {
            steps: [
              { text: 'Conclusion có trả lời đúng câu hỏi nghiên cứu không?' },
              { text: 'Methodology có phù hợp để trả lời câu hỏi, và Results có đến từ Methodology không?' },
              { text: 'Số liệu có khớp nhau giữa văn bản, bảng, biểu đồ và Abstract không?' },
              { text: 'Các khẳng định có được dữ liệu hoặc nguồn tài liệu hỗ trợ không?' },
              { text: 'Mọi ý tưởng và số liệu từ nguồn khác đã được trích dẫn chưa?' },
              { text: 'Đã nêu rõ giới hạn của nghiên cứu chưa?' },
              { text: 'Đã kiểm tra chính tả, ngữ pháp và định dạng nhất quán chưa?' },
              { text: 'Đã nhờ ít nhất một người đọc thử và góp ý chưa?' },
            ],
          },
          { remember: 'Khẳng định vừa đúng với dữ liệu bạn có, không hơn.' },
        ],
      },
    ],
    practice: { lead: 'Viết hoàn chỉnh báo cáo từ Introduction đến Conclusion, thêm Abstract và References. Tạm gác bản thảo lại ít nhất một ngày, đọc to lại từng phần, rồi chỉnh sửa theo danh sách rà soát ở trên.', steps: [], product: ['Research Report: một báo cáo nghiên cứu hoàn chỉnh, có cấu trúc rõ ràng.'] },
    takeaways: [
      { term: 'Tận dụng những gì đã làm', text: 'Báo cáo được lắp ghép từ các sản phẩm đã hoàn thành ở các bài trước.' },
      { term: 'Trung thực và chính xác', text: 'Diễn đạt đúng mức độ bằng chứng và nêu rõ giới hạn.' },
      { term: 'Rà soát trước khi nộp', text: 'Viết bản nháp rồi rà soát cẩn thận mới tạo nên báo cáo tốt.' },
    ],
    end: 'Viết báo cáo không phải bước cuối cùng của nghiên cứu. Đó là cách để nghiên cứu của bạn có thể được hiểu, kiểm chứng và tiếp nối.',
  },
  'read-poster': {
    code: 'B1',
    title: 'Explore a Real Research Poster',
    vi: 'Phân tích cấu trúc poster nghiên cứu mẫu',
    goals: [
      'Giải thích mục đích của một poster khoa học và sự khác biệt giữa poster và báo cáo.',
      'Nhận diện bố cục và vai trò của từng thành phần trong poster.',
      'Đánh giá điểm mạnh và điểm cần cải thiện của một poster.',
    ],
    parts: [
      {
        title: 'Poster khoa học là gì?',
        blocks: [
          { p: 'Poster khoa học (research poster) là bản trình bày trực quan, cô đọng về một nghiên cứu, thường được dùng tại hội thảo, triển lãm khoa học hoặc cuộc thi. Người xem thường đi qua nhiều poster và chỉ dành một khoảng thời gian ngắn cho mỗi poster, nên poster phải truyền đạt được thông điệp chính một cách nhanh chóng. Poster cũng là điểm tựa cho cuộc trò chuyện giữa người trình bày và người xem.' },
          { key: 'Poster không phải là báo cáo thu nhỏ. Báo cáo giúp người đọc kiểm chứng toàn bộ quá trình nghiên cứu; poster giúp người xem hiểu nhanh điều quan trọng nhất và muốn hỏi thêm.' },
        ],
      },
      {
        title: 'Các thành phần của một poster',
        blocks: [
          {
            table: [
              ['Thành phần', 'Vai trò', 'Gợi ý nội dung'],
              ['Title (Tiêu đề)', 'Thu hút và cho biết nghiên cứu về điều gì', 'Tên đề tài rõ ràng, súc tích; tên tác giả, trường, người hướng dẫn'],
              ['Introduction / Background (Bối cảnh)', 'Giải thích vì sao vấn đề quan trọng', 'Bối cảnh ngắn và câu hỏi nghiên cứu'],
              ['Methods (Phương pháp)', 'Cho biết nghiên cứu được làm như thế nào', 'Tóm tắt phương pháp, đối tượng và cỡ mẫu; có thể dùng sơ đồ'],
              ['Results (Kết quả nghiên cứu)', 'Trình bày phát hiện chính', 'Biểu đồ, bảng và số liệu nổi bật; thường chiếm nhiều không gian nhất'],
              ['Discussion / Conclusion (Thảo luận và kết luận)', 'Nêu ý nghĩa của kết quả', 'Thông điệp chính, hàm ý, giới hạn quan trọng'],
              ['References & Acknowledgements (Tài liệu tham khảo và lời cảm ơn)', 'Ghi nhận nguồn và sự hỗ trợ', 'Vài nguồn chính, lời cảm ơn, thông tin liên hệ'],
            ],
          },
          { term: 'Bố cục và luồng đọc', p: 'Poster thường chia thành 2 đến 4 cột, đọc từ trái sang phải và từ trên xuống dưới. Khi luồng đọc có thể bị nhầm, hãy dùng số thứ tự hoặc mũi tên dẫn mắt người xem.' },
          { remember: 'Poster có gần đủ các phần của báo cáo, nhưng mỗi phần ngắn hơn nhiều. Kết quả thường chiếm nhiều chỗ nhất.' },
        ],
      },
      {
        title: 'Đánh giá một poster',
        blocks: [
          {
            table: [
              ['Poster hiệu quả', 'Poster cần cải thiện'],
              ['Hiểu được thông điệp chính chỉ sau vài giây', 'Không rõ nghiên cứu muốn nói điều gì'],
              ['Luồng đọc tự nhiên, có phân cấp thông tin', 'Các khối thông tin rải rác, khó biết đọc từ đâu'],
              ['Chữ đọc được từ khoảng cách vài bước chân', 'Chữ quá nhỏ, đoạn văn dài'],
              ['Biểu đồ tự giải thích (có tiêu đề, nhãn, đơn vị)', 'Biểu đồ thiếu chú thích, khó hiểu'],
              ['Đủ thông tin để đánh giá phương pháp và kết quả', 'Thiếu thông tin về cách thực hiện hoặc cỡ mẫu'],
            ],
          },
          { remember: 'Mỗi cuộc thi hoặc hội thảo có yêu cầu riêng về kích thước, hướng (dọc hoặc ngang), ngôn ngữ và nội dung bắt buộc. Luôn đọc hướng dẫn của ban tổ chức trước khi thiết kế.' },
        ],
      },
    ],
    practice: {
      lead: 'Đọc poster mẫu dưới đây và hoàn thành Poster Analysis Sheet:',
      steps: [
        'Nêu thông điệp chính của poster.',
        'Liệt kê các thành phần và đánh giá cách trình bày từng thành phần.',
        'Ghi 3 điểm mạnh và 3 điểm có thể cải thiện.',
        'Rút ra 3 nguyên tắc bạn muốn áp dụng cho poster của mình.',
      ],
      product: ['Poster Analysis Sheet.'],
    },
    takeaways: [
      { term: 'Poster không phải báo cáo thu nhỏ', text: 'Poster truyền đạt điều quan trọng nhất, không sao chép toàn bộ báo cáo.' },
      { term: 'Bố cục dẫn dắt mắt nhìn', text: 'Bố cục và luồng đọc rõ ràng giúp người xem hiểu nhanh.' },
      { term: 'Đánh giá để cải thiện', text: 'Phân tích poster của người khác là cách tốt nhất để thiết kế poster của mình.' },
    ],
    end: 'Một poster tốt giúp người xem hiểu nhanh và muốn tìm hiểu thêm.',
  },
  findings: {
    code: 'B2',
    title: 'Select Key Findings',
    vi: 'Chọn lọc phát hiện chính',
    sheet: 'Key Findings Sheet',
    goals: [
      'Xác định thông điệp chính (key message) của nghiên cứu.',
      'Chọn 3 đến 5 phát hiện quan trọng nhất và lược bỏ thông tin không cần thiết.',
      'Rút gọn nội dung mà vẫn trung thực với dữ liệu.',
    ],
    parts: [
      {
        title: 'Bắt đầu từ thông điệp chính',
        blocks: [
          { p: 'Thông điệp chính (Key message) là câu trả lời ngắn gọn nhất cho câu hỏi nghiên cứu mà bạn muốn người xem nhớ. Hãy tự hỏi: “Nếu người xem chỉ nhớ một câu về nghiên cứu của mình, đó là câu nào?”' },
          { p: 'Mẫu viết thông điệp chính: [Nhóm đối tượng] + [phát hiện quan trọng nhất] + [ý nghĩa hoặc điều đáng chú ý].' },
          { key: 'Mọi phần trong poster, từ biểu đồ đến chữ, đều phải giúp người xem hiểu key message. Nếu một nội dung không phục vụ thông điệp này, hãy cân nhắc lược bỏ.' },
        ],
      },
      {
        title: 'Chọn phát hiện và lược bớt thông tin',
        blocks: [
          {
            p: 'Một phát hiện nên được đưa vào poster khi nó:',
            list: [
              { text: 'Trả lời trực tiếp câu hỏi nghiên cứu.' },
              { text: 'Được dữ liệu hỗ trợ rõ ràng.' },
              { text: 'Đáng chú ý hoặc có ý nghĩa với người xem.' },
              { text: 'Có thể trực quan hóa dễ dàng.' },
            ],
          },
          {
            table: [
              ['Mức xử lý', 'Nội dung'],
              ['Giữ nguyên', 'Câu hỏi nghiên cứu, thông điệp chính, các phát hiện chính, giới hạn quan trọng'],
              ['Rút gọn', 'Bối cảnh, phương pháp (chỉ nêu đối tượng, công cụ, cỡ mẫu và cách phân tích), diễn giải'],
              [
                'Lược bỏ khỏi poster',
                'Quy trình chi tiết, kết quả phụ, phần tổng quan tài liệu dài, bảng số liệu chi tiết (hãy giữ lại để hỗ trợ khi trả lời câu hỏi)',
              ],
            ],
          },
          { p: 'Tiêu đề của mỗi phần có thể được viết thành câu kết luận thay vì chỉ ghi tên mục, ví dụ thay “Kết quả khảo sát” bằng một câu nêu phát hiện chính của phần đó. Điều này giúp người xem nắm ý nhanh hơn.' },
          { remember: 'Điều gì không giúp người xem hiểu thông điệp chính thì để lại trong báo cáo.' },
        ],
      },
      {
        title: 'Chọn lọc nhưng vẫn trung thực',
        blocks: [
          {
            list: [
              { term: 'Không bỏ kết quả chỉ vì nó không “đẹp”', text: 'Nếu có kết quả mâu thuẫn hoặc không như kỳ vọng và liên quan trực tiếp đến câu hỏi, hãy giữ lại hoặc nhắc đến.' },
              { term: 'Không phóng đại', text: 'Dùng mức độ khẳng định phù hợp với bằng chứng (tương quan không phải nhân quả; mẫu nhỏ không đại diện cho toàn bộ).' },
              { term: 'Giữ giới hạn quan trọng', text: 'Cỡ mẫu và cách chọn mẫu cần xuất hiện trên poster.' },
              { term: 'Viết ngắn gọn', text: 'Dùng câu ngắn, gạch đầu dòng và từ khóa. Nhiều hướng dẫn khuyến nghị giữ tổng lượng chữ trên poster ở mức vừa phải (khoảng 300 đến 800 từ tùy khổ giấy). Hãy ưu tiên quy định của ban tổ chức.' },
            ],
          },
          { remember: 'Rút gọn không có nghĩa là bóp méo. Thông tin bạn bỏ khỏi poster vẫn phải nằm trong báo cáo hoặc phần chuẩn bị, để bạn trả lời được khi có người hỏi.' },
        ],
      },
    ],
    practice: {
      lead: 'Các phần cần hoàn thành trong **Key Findings Sheet**:',
      steps: [
        '1 câu **thông điệp chính** (Key message).',
        '3 đến 5 **phát hiện chính** sắp xếp theo mức độ ưu tiên, mỗi ý có kèm bằng chứng (số liệu hoặc trích dẫn).',
        'Bảng phân loại: **Giữ / Rút gọn / Lược bỏ**.',
        'Bản nháp nội dung ngắn cho từng phần trên poster (kèm giới hạn số từ).',
      ],
      product: ['Key Findings Sheet.'],
    },
    bold: 'key message',
    takeaways: [
      { term: 'Bắt đầu từ thông điệp', text: 'Xác định một thông điệp chính trước khi chọn nội dung.' },
      { term: 'Ít hơn nhưng rõ hơn', text: 'Giữ 3 đến 5 phát hiện và lược bỏ phần không phục vụ thông điệp. Kết quả trái với dự đoán vẫn cần được giữ lại.' },
      { term: 'Trung thực với dữ liệu', text: 'Không phóng đại, không bỏ qua kết quả quan trọng hoặc giới hạn.' },
    ],
    end: 'Chọn điều gì để nói, và điều gì không nói, là một phần của tư duy nghiên cứu.',
  },
  chart: {
    code: 'B3',
    title: 'Visualise Your Data',
    vi: 'Trực quan hóa dữ liệu',
    sheet: 'Visual Set',
    goals: [
      'Chọn loại biểu đồ hoặc hình ảnh phù hợp với thông điệp cần truyền tải.',
      'Thiết kế biểu đồ rõ ràng, chính xác và trung thực.',
      'Trực quan hóa cả dữ liệu định lượng và định tính.',
    ],
    parts: [
      {
        title: 'Chọn dạng trực quan phù hợp',
        blocks: [
          {
            table: [
              ['Mục đích', 'Dạng trực quan', 'Lưu ý'],
              ['So sánh giữa các nhóm hoặc hạng mục', 'Biểu đồ cột (bar chart)', 'Dạng dễ đọc và phổ biến nhất'],
              ['Thay đổi theo thời gian', 'Biểu đồ đường (line chart)', 'Dùng khi có nhiều mốc thời gian liên tiếp'],
              [
                'Tỷ lệ của từng phần trong tổng',
                'Biểu đồ tròn (pie chart) hoặc cột',
                'Biểu đồ tròn chỉ phù hợp khi có ít hạng mục (khoảng 5 trở xuống); nhiều hạng mục thì dùng biểu đồ cột',
              ],
              ['Mối quan hệ giữa hai biến số', 'Biểu đồ phân tán (scatter plot)', 'Phù hợp khi muốn cho thấy tương quan'],
              ['Phân bố của một biến định lượng', 'Biểu đồ tần suất (histogram)', 'Cho thấy dữ liệu tập trung hay rải rộng'],
              ['Một con số đáng chú ý', 'Số liệu nổi bật (kích thước lớn, có chú thích)', 'Dùng cho phát hiện then chốt'],
              ['Dữ liệu định tính', 'Bảng chủ đề, trích dẫn tiêu biểu, sơ đồ khái niệm', 'Trích dẫn phải ẩn danh'],
            ],
          },
          { key: 'Hãy bắt đầu từ thông điệp, sau đó mới chọn dạng biểu đồ. Câu hỏi nên đặt ra là “Mình muốn người xem nhìn thấy điều gì?”, chứ không phải “Biểu đồ nào đẹp?”' },
        ],
      },
      {
        title: 'Nguyên tắc biểu đồ rõ ràng và trung thực',
        blocks: [
          {
            list: [
              { term: 'Một biểu đồ, một thông điệp', text: 'Dùng tiêu đề nêu rõ điều biểu đồ cho thấy.' },
              { term: 'Nhãn đầy đủ', text: 'Ghi nhãn và đơn vị cho các trục, chú thích các nhóm và ghi cỡ mẫu (n).' },
              { term: 'Biểu đồ cột bắt đầu từ 0', text: 'Cắt trục làm các khác biệt trông lớn hơn thực tế và dễ gây hiểu lầm.' },
              { term: 'Dùng ít màu và tương phản rõ', text: 'Không chỉ dựa vào sự khác biệt giữa đỏ và xanh lá để phân biệt thông tin, vì một số người không phân biệt được hai màu này.' },
              { term: 'Bỏ trang trí không cần thiết', text: 'Tránh hiệu ứng 3D, bóng đổ hoặc nền hoa văn.' },
              { text: 'Ghi nguồn dữ liệu khi dùng dữ liệu của tổ chức hoặc nghiên cứu khác.' },
            ],
          },
          { remember: 'Biểu đồ là một lập luận bằng hình ảnh. Biểu đồ bị bóp méo (cắt trục, chọn mốc thời gian có lợi) là một dạng thiếu trung thực trong nghiên cứu.' },
        ],
      },
      {
        title: 'Công cụ và quy trình',
        blocks: [
          { p: 'Bạn có thể làm biểu đồ bằng Google Sheets hoặc Excel, sau đó chỉnh bố cục trong Canva hoặc PowerPoint. Quy trình gợi ý:' },
          {
            steps: [
              { text: 'Xác định thông điệp cho từng biểu đồ.' },
              { text: 'Chọn dạng biểu đồ phù hợp.' },
              { text: 'Vẽ bản nháp từ dữ liệu đã được kiểm tra.' },
              { text: 'Tinh chỉnh: tiêu đề, nhãn, màu, kích cỡ chữ.' },
              { term: 'Kiểm tra nhanh', text: 'Cho người khác xem trong vài giây và hỏi họ hiểu điều gì. Nếu họ không nói ra được thông điệp, hãy đơn giản hóa.' },
              { text: 'Xuất hình ở độ phân giải đủ cao để in rõ nét.' },
            ],
          },
          { remember: 'Xác định thông điệp trước, rồi mới chọn biểu đồ.' },
        ],
      },
    ],
    practice: { lead: 'Tạo **Visual Set** (bộ hình minh họa) gồm **2 đến 4 hình trực quan** cho poster. Mỗi hình cần có: tiêu đề nêu thông điệp, nhãn trục và đơn vị (nếu có), cỡ mẫu, và nguồn dữ liệu. Sau đó, hãy nhờ ít nhất 2 người xem thử, ghi lại điều họ hiểu và chỉnh sửa nếu cần.', steps: [], product: ['Visual Set.'] },
    takeaways: [
      { term: 'Thông điệp trước, biểu đồ sau', text: 'Chọn dạng trực quan dựa trên điều cần truyền đạt.' },
      { term: 'Rõ ràng và trung thực', text: 'Biểu đồ phải rõ ràng, đầy đủ nhãn và không gây hiểu lầm.' },
      { term: 'Thử với người xem thật', text: 'Người xem hiểu nhanh mới là thước đo của một biểu đồ tốt.' },
    ],
    end: 'Dữ liệu chỉ có sức thuyết phục khi người xem nhìn thấy và hiểu được nó.',
  },
  design: {
    code: 'B4',
    title: 'Design Your Poster',
    vi: 'Thiết kế poster',
    goals: [
      'Sắp xếp nội dung theo bố cục và luồng đọc rõ ràng.',
      'Áp dụng nguyên tắc về chữ, màu sắc và khoảng trắng để tối ưu khả năng đọc.',
      'Kiểm tra và chuẩn bị poster hoàn chỉnh để in hoặc trình bày.',
    ],
    parts: [
      {
        title: 'Bố cục và luồng đọc',
        blocks: [
          {
            list: [
              { term: 'Xác định yêu cầu trước', text: 'kích thước (phổ biến là A0, A1 hoặc khổ nhỏ hơn), hướng dọc hoặc ngang, ngôn ngữ và các mục bắt buộc.' },
              { text: 'Phác thảo trên giấy trước khi làm trên máy để thử các cách sắp xếp.' },
              { text: 'Dùng lưới 2 đến 4 cột để các khối thẳng hàng và gọn gàng.' },
              { term: 'Tạo phân cấp', text: 'Title nổi bật nhất; Results chiếm không gian lớn; thông điệp chính và Conclusion dễ thấy.' },
              { term: 'Dẫn dắt ánh mắt', text: 'Đọc từ trái sang phải, trên xuống dưới; dùng số thứ tự hoặc mũi tên khi cần.' },
            ],
          },
          { key: 'Người xem nên nhìn thấy ba điều ngay: nghiên cứu về gì (Title), phát hiện chính (Results) và điều đó có nghĩa gì (Conclusion).' },
        ],
      },
      {
        title: 'Chữ, màu sắc và khoảng trắng',
        blocks: [
          {
            table: [
              ['Yếu tố', 'Nguyên tắc'],
              ['Font chữ', 'Dùng 1 đến 2 họ chữ; ưu tiên kiểu chữ dễ đọc; giữ nhất quán trong toàn poster'],
              [
                'Kích cỡ chữ',
                'Phân cấp rõ: tiêu đề lớn nhất, rồi đến đề mục, rồi đến nội dung. Với poster khổ lớn (A0/A1), thường khuyến nghị tiêu đề từ khoảng 72 pt, nội dung từ khoảng 24 pt trở lên. Với khổ nhỏ hơn, hãy điều chỉnh tỷ lệ và luôn kiểm tra khả năng đọc',
              ],
              ['Màu sắc', 'Chọn 2 đến 3 màu chủ đạo; chữ và nền có độ tương phản cao; tránh nền hoa văn gây rối chữ'],
              ['Khoảng trắng', 'Chừa lề và khoảng cách giữa các khối, không nhồi kín poster'],
              ['Căn lề', 'Nhất quán; đoạn văn nên căn trái'],
              ['Hình ảnh', 'Dùng ảnh chất lượng cao, có quyền sử dụng và ghi nguồn; tránh ảnh mờ'],
            ],
          },
          { remember: 'Một poster dày đặc chữ thường khiến người xem bỏ qua. Khoảng trắng không phải là lãng phí mà giúp thông tin dễ nhìn hơn.' },
        ],
      },
      {
        title: 'Kiểm tra và hoàn thiện',
        blocks: [
          { h: 'Danh sách kiểm tra trước khi in hoặc nộp' },
          {
            steps: [
              { text: 'Chữ chính có đọc được từ khoảng cách 1 đến 2 mét không?' },
              { text: 'Người khác có nói lại được thông điệp chính sau vài giây xem poster không?' },
              { text: 'Số liệu trên poster có khớp với báo cáo không?' },
              { text: 'Chính tả và định dạng đã nhất quán chưa?' },
              { text: 'Đã ghi nguồn tài liệu, nguồn hình ảnh và lời cảm ơn chưa?' },
              { text: 'Đã xuất file đúng kích thước và độ phân giải theo yêu cầu (thường là PDF) chưa?' },
              { text: 'Đã in thử một bản nhỏ (ví dụ khổ A4) để kiểm tra bố cục chưa?' },
            ],
          },
          { remember: 'Nhờ một người chưa biết đề tài xem thử trước khi in.' },
        ],
      },
    ],
    practice: { lead: 'Thiết kế poster hoàn chỉnh từ Key Findings Sheet và Visual Set. Phác thảo bố cục trên giấy, thiết kế trên công cụ bạn chọn, hoàn thành Poster Checklist và chỉnh sửa theo phản hồi từ ít nhất một người xem thử.', steps: [], product: ['Research Poster (bản PDF) và Poster Checklist đã hoàn thành.'] },
    takeaways: [
      { term: 'Sắp xếp luồng đọc', text: 'Bố cục có phân cấp và luồng đọc rõ ràng.' },
      { term: 'Thiết kế để dễ đọc', text: 'Chữ, màu và khoảng trắng phục vụ việc đọc, không chỉ để trang trí.' },
      { term: 'Kiểm tra trước khi in', text: 'Kiểm tra với người xem thật trước khi hoàn tất.' },
    ],
    end: 'Thiết kế tốt không làm nghiên cứu hay hơn, nhưng giúp nghiên cứu được nhìn thấy.',
  },
  present: {
    code: 'B5',
    title: 'Present & Defend Your Research',
    vi: 'Trình bày và bảo vệ nghiên cứu',
    goals: [
      'Xây dựng bài trình bày có cấu trúc, đúng thời lượng, dựa trên poster.',
      'Sử dụng kỹ năng thuyết trình để truyền đạt rõ ràng và tự tin.',
      'Trả lời câu hỏi và bảo vệ kết quả nghiên cứu một cách trung thực, có dẫn chứng.',
    ],
    parts: [
      {
        title: 'Xây dựng bài trình bày',
        blocks: [
          { p: 'Bài trình bày không phải là đọc lại poster. Poster là điểm tựa trực quan; bạn dùng lời nói để dẫn dắt người nghe qua câu chuyện của nghiên cứu. Thời lượng phụ thuộc vào yêu cầu (thường 3 đến 5 phút). Ví dụ cấu trúc cho bài 3 phút:' },
          {
            table: [
              ['Phần', 'Nội dung', 'Thời gian gợi ý'],
              ['Mở đầu', 'Vấn đề và lý do nó quan trọng', 'khoảng 20 giây'],
              ['Câu hỏi và phương pháp', 'Câu hỏi nghiên cứu, cách thực hiện ngắn gọn', 'khoảng 40 giây'],
              ['Phát hiện chính', 'Chỉ vào biểu đồ và nêu điều dữ liệu cho thấy', 'khoảng 80 giây'],
              ['Ý nghĩa và giới hạn', 'Điều kết quả có nghĩa, giới hạn quan trọng', 'khoảng 30 giây'],
              ['Kết', 'Nhắc lại thông điệp chính và mời đặt câu hỏi', 'khoảng 10 giây'],
            ],
          },
          { key: 'Dùng ngôn ngữ nói: câu ngắn, giải thích thuật ngữ, nhấn mạnh thông điệp chính. Chuẩn bị sẵn cả phiên bản ngắn (khoảng 30 giây) cho trường hợp người xem chỉ có ít thời gian.' },
        ],
      },
      {
        title: 'Kỹ thuật thuyết trình',
        blocks: [
          {
            list: [
              { term: 'Giọng nói', text: 'Nói chậm vừa phải, ngắt nghỉ ở các ý chính.' },
              { term: 'Ánh mắt và tư thế', text: 'Nhìn người nghe, không đọc chằm chằm vào poster hoặc ghi chú; đứng sao cho không che poster.' },
              { term: 'Ghi chú', text: 'Chỉ dùng từ khóa, không học thuộc lòng từng chữ.' },
              { term: 'Luyện tập có chủ đích', text: 'Luyện một mình (bấm giờ), ghi âm hoặc quay lại để tự nhận xét, rồi luyện trước bạn bè hoặc người hướng dẫn và xin góp ý.' },
            ],
          },
          { h: 'Tự đánh giá bài trình bày' },
          {
            table: [
              ['Tiêu chí', 'Một bài trình bày tốt'],
              ['Thông điệp', 'Người nghe nói lại được thông điệp chính'],
              ['Bằng chứng', 'Khẳng định có dữ liệu hỗ trợ'],
              ['Cấu trúc và thời gian', 'Có mở, thân, kết và đúng thời lượng'],
              ['Giao tiếp', 'Giọng rõ, ánh mắt, ngôn ngữ dễ hiểu'],
              ['Xử lý câu hỏi', 'Trả lời đúng trọng tâm, trung thực'],
            ],
          },
          { remember: 'Nói với người nghe, đừng đọc poster.' },
        ],
      },
      {
        title: 'Trả lời câu hỏi và bảo vệ nghiên cứu',
        blocks: [
          {
            table: [
              ['Nhóm câu hỏi', 'Ví dụ', 'Hướng trả lời'],
              ['Làm rõ khái niệm', '“Em hiểu ‘mức độ tập trung’ như thế nào?”', 'Nêu định nghĩa dùng trong nghiên cứu và cách đo'],
              [
                'Phương pháp',
                '“Vì sao em chọn phỏng vấn? Cỡ mẫu có đủ không?”',
                'Giải thích lựa chọn dựa trên câu hỏi nghiên cứu; thừa nhận giới hạn và nói rõ cách nhìn nhận kết quả',
              ],
              [
                'Kết quả và diễn giải',
                '“Có cách giải thích nào khác không? Đây có phải quan hệ nhân quả?”',
                'Phân biệt tương quan và nhân quả; nêu các cách giải thích khác',
              ],
              ['Giới hạn và hướng tiếp theo', '“Nếu làm lại, em sẽ thay đổi điều gì?”', 'Nêu giới hạn thật sự và cải tiến cụ thể'],
              ['Ý nghĩa', '“Kết quả này dùng để làm gì?”', 'Nêu hàm ý phù hợp với mức độ bằng chứng'],
            ],
          },
          { h: 'Chiến lược trả lời' },
          {
            steps: [
              { text: 'Nghe hết câu hỏi; nếu chưa rõ, hỏi lại hoặc nhắc lại để xác nhận.' },
              { text: 'Trả lời trực tiếp và ngắn gọn trước, sau đó bổ sung dẫn chứng từ dữ liệu.' },
              { text: 'Nếu không biết, hãy nói trung thực và nêu cách bạn sẽ tìm hiểu. Không bịa câu trả lời.' },
              { text: 'Tiếp nhận phê bình với thái độ cầu thị. Bảo vệ nghiên cứu là giải thích lập luận dựa trên bằng chứng, không phải tranh cãi.' },
            ],
          },
          { remember: 'Thừa nhận giới hạn của nghiên cứu cho thấy bạn hiểu rõ nghiên cứu của mình, không phải là điểm yếu.' },
        ],
      },
    ],
    practice: {
      lead: '',
      steps: [
        'Viết dàn ý bài trình bày theo đúng thời lượng yêu cầu.',
        'Luyện tập, ghi lại và tự đánh giá theo bảng tiêu chí ở phần Kỹ thuật thuyết trình.',
        'Soạn câu trả lời cho ít nhất 6 câu hỏi dự đoán, thuộc ít nhất 4 nhóm trong bảng câu hỏi ở trên.',
        'Luyện hỏi đáp với một người đóng vai giám khảo, sau đó chỉnh sửa theo góp ý.',
      ],
      product: [
        'Poster hoàn chỉnh, Presentation Outline, Q&A Preparation Sheet và một bản ghi âm hoặc ghi hình luyện tập (lưu trên máy của bạn).',
      ],
    },
    takeaways: [
      { term: 'Trò chuyện, không đọc', text: 'Dùng poster làm điểm tựa và dẫn dắt người nghe bằng lời nói.' },
      { term: 'Luyện tập có chủ đích', text: 'Luyện tập, ghi lại, nhận góp ý và cải thiện.' },
      { term: 'Bảo vệ bằng bằng chứng, trả lời trung thực', text: 'Bảo vệ bằng dữ liệu và thừa nhận giới hạn một cách trung thực.' },
    ],
    end: 'Một nghiên cứu chỉ thực sự hoàn thành khi bạn có thể giải thích và bảo vệ nó trước người khác.',
  },
};
