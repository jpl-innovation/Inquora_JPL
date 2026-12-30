import type { PosterStep, ReportStep } from '../../lib/types.ts';

// The lessons of Stage 2, in the words of the team's lecture notes ("BÀI GIẢNG - S2" in the document INQUORA final, 2026-12-29).
export type Item = { term?: string; text: string };
/** One piece of a lesson: a small heading, a paragraph, a list, steps in order, a table with its head on the first row, or a note to keep. */
export type Piece = { h: string } | { term?: string; p: string } | { list: Item[] } | { steps: Item[] } | { table: string[][] } | { key: string } | { remember: string };
export type Lecture = {
  code: string;
  title: string;
  vi: string; // the title in the language of the page
  lead?: string; // what the lesson is for, under its title
  goals: string[];
  keep?: string[]; // what to keep in mind while reading
  parts: { title: string; blocks: Piece[] }[];
  practice: { lead: string; steps: string[]; product: string[] };
  takeaways: Item[];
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
                'Title & Abstract',
                'Nghiên cứu này nói về điều gì?',
                'Tên đề tài và bản tóm tắt ngắn (thường 150 đến 250 từ) gồm vấn đề, phương pháp, kết quả chính và kết luận.',
              ],
              ['Introduction', 'Vì sao vấn đề này đáng nghiên cứu?', 'Bối cảnh, vấn đề, research question và mục tiêu nghiên cứu.'],
              [
                'Literature Review',
                'Người khác đã biết gì? Còn thiếu gì?',
                'Tổng hợp nghiên cứu trước, khái niệm chính và khoảng trống nghiên cứu (research gap).',
              ],
              ['Methodology', 'Nghiên cứu được thực hiện như thế nào?', 'Đối tượng, cách chọn mẫu, công cụ thu thập dữ liệu, quy trình và đạo đức nghiên cứu.'],
              ['Results', 'Dữ liệu cho thấy điều gì?', 'Trình bày kết quả một cách khách quan bằng văn bản, bảng và biểu đồ.'],
              ['Discussion', 'Kết quả có ý nghĩa gì?', 'Diễn giải kết quả, đối chiếu với các nghiên cứu trước, nêu hạn chế và hàm ý.'],
              ['Conclusion', 'Câu trả lời cuối cùng là gì?', 'Trả lời research question, tóm tắt đóng góp và gợi ý hướng nghiên cứu tiếp theo.'],
              ['References', 'Thông tin đến từ đâu?', 'Danh mục các nguồn đã trích dẫn, theo một chuẩn thống nhất.'],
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
              { text: 'Tìm research question trong Introduction.' },
              { text: 'Đọc Methodology để hiểu dữ liệu được thu thập như thế nào.' },
              { text: 'Xem Results (bảng, biểu đồ) trước khi đọc phần diễn giải, để tự rút ra nhận xét của mình.' },
              { text: 'Đọc Discussion và Conclusion, đặc biệt chú ý phần hạn chế (limitations).' },
            ],
          },
          { term: 'Sợi chỉ xuyên suốt (golden thread)', p: 'Một báo cáo tốt có sự nhất quán giữa các phần:' },
          {
            list: [
              { text: 'Research question phải được Conclusion trả lời.' },
              { text: 'Methodology phải phù hợp để trả lời research question.' },
              { text: 'Results phải đến từ dữ liệu được thu thập theo Methodology.' },
              { text: 'Discussion và Conclusion không khẳng định vượt quá những gì dữ liệu cho phép.' },
            ],
          },
          { key: 'Khi đọc, hãy luôn hỏi: Phương pháp này có phù hợp để trả lời câu hỏi này không? Kết luận có được dữ liệu ủng hộ không?' },
        ],
      },
    ],
    practice: {
      lead: 'Chọn một báo cáo mẫu được cung cấp trong bài (hoặc một nghiên cứu truy cập mở phù hợp chủ đề bạn quan tâm, đã đánh giá bằng CRAAP Test ở Stage 1). Hoàn thành Report Analysis Sheet:',
      steps: [
        'Với mỗi phần của báo cáo: tóm tắt trong 1 đến 2 câu và ghi vai trò của phần đó.',
        'Trả lời: Research question là gì? Phương pháp nào được dùng? Kết luận có được dữ liệu ủng hộ không? Vì sao?',
        'Ghi một điều bạn muốn áp dụng và một điều bạn muốn làm tốt hơn trong báo cáo của chính mình.',
      ],
      product: ['Report Analysis Sheet.'],
    },
    takeaways: [
      { term: 'Know the structure', text: 'Mỗi phần của báo cáo có một vai trò riêng trong việc trả lời research question.' },
      { term: 'Read strategically', text: 'Đọc theo thứ tự có chủ đích thay vì đọc tuần tự một cách thụ động.' },
      { term: 'Follow the golden thread', text: 'Câu hỏi, phương pháp, kết quả và kết luận phải khớp với nhau.' },
    ],
    end: 'Học cách viết một báo cáo tốt bắt đầu từ việc đọc một báo cáo tốt một cách có chủ đích.',
  },
  ask: {
    code: 'A2',
    title: 'Develop Your Research Question',
    vi: 'Xây dựng câu hỏi nghiên cứu',
    goals: [
      'Phân biệt chủ đề (topic), vấn đề nghiên cứu và câu hỏi nghiên cứu.',
      'Thu hẹp một chủ đề rộng thành một phạm vi nghiên cứu cụ thể.',
      'Viết và đánh giá một research question rõ ràng, khả thi.',
    ],
    parts: [
      {
        title: 'Từ chủ đề đến câu hỏi nghiên cứu',
        blocks: [
          { p: 'Research Question (RQ) là câu hỏi trung tâm mà toàn bộ nghiên cứu nhằm trả lời. Mọi quyết định về tài liệu, phương pháp và phân tích đều xuất phát từ câu hỏi này.' },
          { p: 'Bạn không thể bắt đầu bằng một chủ đề quá rộng như “mạng xã hội” hay “giáo dục”. Hãy thu hẹp dần qua các chiều sau:' },
          {
            table: [
              ['Chiều thu hẹp', 'Câu hỏi gợi ý', 'Ví dụ'],
              ['Đối tượng', 'Nghiên cứu về ai?', 'Học sinh lớp 10'],
              ['Bối cảnh / phạm vi', 'Ở đâu, trong môi trường nào?', 'Một trường THPT'],
              ['Khía cạnh', 'Tập trung vào điều gì?', 'Mức độ tập trung khi tự học'],
              ['Biến / yếu tố', 'Yếu tố nào được xem xét?', 'Thời gian dùng mạng xã hội mỗi ngày'],
            ],
          },
          { term: 'Ví dụ', p: 'từ “mạng xã hội”, thu hẹp thành “mạng xã hội và học sinh”, rồi “thời gian dùng mạng xã hội và việc tự học của học sinh lớp 10”, cuối cùng là câu hỏi “Thời gian sử dụng mạng xã hội mỗi ngày có mối liên hệ như thế nào với mức độ tập trung khi tự học của học sinh lớp 10 tại một trường THPT?”' },
          { key: 'Chủ đề cho biết bạn quan tâm đến lĩnh vực nào. Research question cho biết bạn sẽ tìm câu trả lời cho điều gì, ở ai, trong phạm vi nào.' },
        ],
      },
      {
        title: 'Một research question tốt',
        blocks: [
          { p: 'Hãy kiểm tra câu hỏi của bạn theo năm tiêu chí:' },
          {
            table: [
              ['Tiêu chí', 'Câu hỏi tự kiểm tra'],
              ['Rõ ràng (Clear)', 'Người đọc hiểu đúng ý mà không cần giải thích thêm? Các khái niệm chính có thể định nghĩa được?'],
              ['Tập trung (Focused)', 'Câu hỏi đủ hẹp để trả lời trong thời gian và phạm vi của bạn?'],
              ['Có thể nghiên cứu (Researchable)', 'Có thể trả lời bằng dữ liệu và bằng chứng, thay vì chỉ bằng quan điểm cá nhân?'],
              ['Khả thi (Feasible)', 'Bạn có đủ thời gian, nguồn lực và khả năng tiếp cận đối tượng để thu thập dữ liệu?'],
              [
                'Có ý nghĩa và đúng đạo đức (Relevant & Ethical)',
                'Câu trả lời có giá trị với người đọc hoặc cộng đồng? Nghiên cứu có thể thực hiện mà không gây hại cho người tham gia?',
              ],
            ],
          },
          { p: 'Một số dạng research question phổ biến: mô tả (“… như thế nào?”, “… ở mức độ nào?”), mối quan hệ (“… có mối liên hệ như thế nào với …?”), so sánh (“… khác nhau như thế nào giữa …?”).' },
          { remember: 'Với nghiên cứu định lượng, câu hỏi có thể đi kèm giả thuyết (hypothesis), tức là dự đoán có thể kiểm chứng bằng dữ liệu. Nghiên cứu định tính thường không cần giả thuyết. Hãy thận trọng với các từ như “ảnh hưởng”, “gây ra”: chỉ nên dùng khi thiết kế nghiên cứu có thể chứng minh quan hệ nhân quả, còn khảo sát thông thường chủ yếu cho thấy mối liên hệ.' },
        ],
      },
      {
        title: 'Từ câu hỏi chưa tốt đến câu hỏi tốt',
        blocks: [
          {
            table: [
              ['Câu hỏi chưa tốt', 'Vấn đề', 'Câu hỏi cải thiện'],
              [
                'Mạng xã hội có tốt không?',
                'Quá rộng, mơ hồ, mang tính đánh giá chung',
                'Thời gian dùng mạng xã hội mỗi ngày có mối liên hệ như thế nào với mức độ tập trung khi tự học của học sinh lớp 10 tại một trường THPT?',
              ],
              [
                'Có nên cấm điện thoại trong trường học không?',
                'Câu hỏi giá trị (nên/không nên), khó trả lời bằng dữ liệu',
                'Học sinh và giáo viên tại một trường THPT nhận định thế nào về tác động của quy định hạn chế điện thoại đến việc học trên lớp?',
              ],
              [
                'Tại sao học sinh Việt Nam học kém tiếng Anh?',
                'Giả định sẵn kết luận, phạm vi quá rộng',
                'Học sinh lớp 11 tại một trường THPT gặp những khó khăn nào khi luyện kỹ năng nói tiếng Anh?',
              ],
            ],
          },
          { h: 'Quy trình xây dựng RQ' },
          {
            steps: [
              { text: 'Liệt kê 3 đến 5 chủ đề bạn thật sự quan tâm.' },
              { text: 'Đọc tổng quan để hiểu chủ đề đã được nghiên cứu như thế nào.' },
              { text: 'Thu hẹp theo bốn chiều: đối tượng, bối cảnh, khía cạnh, biến.' },
              { text: 'Viết ít nhất 3 phiên bản câu hỏi.' },
              { text: 'Đánh giá từng phiên bản bằng năm tiêu chí ở Mục 2 và chọn phiên bản tốt nhất.' },
              { text: 'Xác định các khái niệm chính trong câu hỏi cần được định nghĩa rõ.' },
            ],
          },
        ],
      },
    ],
    practice: {
      lead: '',
      steps: [
        'Viết 3 phiên bản research question cho đề tài của bạn.',
        'Chấm từng phiên bản theo năm tiêu chí, chọn một phiên bản và giải thích lý do.',
        'Viết một đoạn ngắn (3 đến 4 câu) nêu vì sao câu hỏi này đáng nghiên cứu và ai sẽ quan tâm đến câu trả lời.',
      ],
      product: ['Research Question Sheet (câu hỏi cuối cùng, các khái niệm chính, lý do nghiên cứu).'],
    },
    takeaways: [
      { term: 'Narrow down', text: 'Thu hẹp chủ đề theo đối tượng, bối cảnh, khía cạnh và biến.' },
      { term: 'Make it researchable', text: 'Câu hỏi phải trả lời được bằng dữ liệu, không phải bằng quan điểm.' },
      { term: 'Test before you commit', text: 'Kiểm tra tính rõ ràng, tập trung, khả thi và đạo đức trước khi bắt đầu.' },
    ],
    end: 'Một câu hỏi nghiên cứu tốt định hình toàn bộ nghiên cứu phía sau nó.',
  },
  literature: {
    code: 'A3',
    title: 'Build Your Literature Review',
    vi: 'Xây dựng phần tổng quan tài liệu',
    goals: [
      'Giải thích mục đích của Literature Review và phân biệt nó với việc liệt kê tóm tắt từng nguồn.',
      'Tìm kiếm, chọn lọc và ghi chú tài liệu một cách có hệ thống.',
      'Tổng hợp tài liệu theo chủ đề và xác định khoảng trống nghiên cứu (research gap).',
    ],
    parts: [
      {
        title: 'Literature Review là gì và để làm gì?',
        blocks: [
          { p: 'Literature Review (tổng quan tài liệu) là phần phân tích và tổng hợp các nghiên cứu, lý thuyết và dữ liệu liên quan đến research question của bạn, để cho thấy nghiên cứu của bạn nằm ở đâu trong những gì đã được biết.' },
          { p: 'Literature Review giúp bạn:' },
          {
            list: [
              { text: 'Hiểu các khái niệm và lý thuyết nền tảng của vấn đề.' },
              { text: 'Biết người khác đã nghiên cứu điều gì, bằng cách nào, và tìm thấy gì.' },
              { text: 'Tránh lặp lại những gì đã làm và học từ phương pháp của người đi trước.' },
              { text: 'Chỉ ra khoảng trống mà nghiên cứu của bạn góp phần giải quyết.' },
            ],
          },
          { key: 'Literature Review không phải là danh sách tóm tắt từng bài báo. Đó là một lập luận được xây dựng từ nhiều nguồn, dẫn người đọc đến câu hỏi: “Vì sao nghiên cứu này cần được thực hiện?”' },
        ],
      },
      {
        title: 'Tìm kiếm, chọn lọc và ghi chú tài liệu',
        blocks: [
          { h: 'Bước 1: Tìm kiếm' },
          {
            list: [
              { text: 'Từ khóa lấy từ các khái niệm chính trong research question, kèm từ đồng nghĩa (tiếng Việt và tiếng Anh).' },
              { text: 'Trên Google Scholar: dùng dấu ngoặc kép cho cụm cố định (“academic stress”), OR để mở rộng từ khóa, dấu trừ (-) để loại trừ kết quả không liên quan.' },
              { text: 'Khai thác danh mục References của một bài tốt để tìm thêm nguồn, và xem mục “Cited by” để tìm các nghiên cứu mới hơn trích dẫn bài đó.' },
            ],
          },
          { h: 'Bước 2: Chọn lọc' },
          { p: 'Áp dụng CRAAP Test (Stage 1) để đánh giá nguồn. Ưu tiên nguồn học thuật (Academic Sources), dùng nguồn từ tổ chức khi cần số liệu và bối cảnh. Với dự án cấp THPT, một mục tiêu hợp lý là khoảng 8 đến 12 nguồn chất lượng, trừ khi giáo viên hoặc cuộc thi có yêu cầu khác.' },
          { h: 'Bước 3: Đọc và ghi chú' },
          { p: 'Dùng Literature Matrix để ghi chú cùng một thông tin cho mọi nguồn, giúp so sánh dễ dàng. Bảng có sáu cột: nguồn (tác giả, năm), câu hỏi hoặc mục tiêu, phương pháp và đối tượng, phát hiện chính, hạn chế, và mức liên quan đến research question của bạn.' },
        ],
      },
      {
        title: 'Tổng hợp và viết Literature Review',
        blocks: [
          { p: 'Tổng hợp (synthesis) là kết nối nhiều nguồn để rút ra bức tranh chung: điểm đồng thuận, điểm mâu thuẫn và điều còn thiếu. Hãy tổ chức bài viết theo chủ đề (theme), không theo từng nguồn.' },
          {
            list: [
              { text: 'Cách viết chưa tốt: “Nguồn A nói … Nguồn B nói … Nguồn C nói …”' },
              { text: 'Cách viết tốt: Mỗi đoạn có một ý chủ đạo, kết hợp bằng chứng từ nhiều nguồn, so sánh hoặc đối chiếu chúng, rồi liên hệ với research question.' },
            ],
          },
          { term: 'Xác định research gap', p: 'Khoảng trống có thể là: chưa có nghiên cứu ở một nhóm đối tượng hoặc bối cảnh cụ thể (ví dụ học sinh THPT tại Việt Nam); các kết quả trước đây mâu thuẫn nhau; phương pháp trước đây còn hạn chế; hoặc dữ liệu đã cũ. Mẫu diễn đạt:' },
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
        'Nhóm các nguồn thành 2 đến 3 chủ đề và viết Literature Review ngắn (khoảng 400 đến 600 từ) kết thúc bằng một câu nêu research gap và dẫn vào research question.',
      ],
      product: ['Literature Matrix và bản nháp Literature Review.'],
    },
    takeaways: [
      { term: 'Synthesize, don’t summarize', text: 'Kết nối nguồn theo chủ đề thay vì liệt kê từng nguồn.' },
      { term: 'Be systematic', text: 'Tìm kiếm, đánh giá và ghi chú tài liệu theo một quy trình nhất quán.' },
      { term: 'Find your place', text: 'Chỉ ra điều đã biết, điều còn thiếu, và nghiên cứu của bạn lấp vào đâu.' },
    ],
    end: 'Literature Review tốt không cho thấy bạn đọc nhiều, mà cho thấy bạn hiểu vì sao nghiên cứu của mình cần tồn tại.',
  },
  method: {
    code: 'A4',
    title: 'Design Your Methodology',
    vi: 'Thiết kế phương pháp nghiên cứu',
    goals: [
      'Phân biệt nghiên cứu định lượng, định tính và hỗn hợp.',
      'Chọn phương pháp và công cụ thu thập dữ liệu phù hợp với research question.',
      'Xác định đối tượng, cách chọn mẫu và các yêu cầu về đạo đức nghiên cứu.',
    ],
    parts: [
      {
        title: 'Chọn hướng tiếp cận nghiên cứu',
        blocks: [
          { p: 'Methodology (phương pháp nghiên cứu) là kế hoạch chi tiết về cách bạn thu thập và phân tích dữ liệu để trả lời research question. Phần này phải đủ rõ để người khác hiểu bạn đã làm gì và có thể lặp lại nghiên cứu.' },
          {
            table: [
              ['Hướng tiếp cận', 'Loại dữ liệu', 'Phù hợp khi', 'Công cụ thường dùng'],
              [
                'Định lượng (Quantitative)',
                'Số liệu có thể đo lường',
                'Muốn biết mức độ, tần suất, so sánh nhóm hoặc mối liên hệ giữa các biến',
                'Khảo sát bảng hỏi có thang đo, thí nghiệm',
              ],
              ['Định tính (Qualitative)', 'Lời nói, mô tả, quan sát', 'Muốn hiểu trải nghiệm, quan điểm và lý do', 'Phỏng vấn, thảo luận nhóm, quan sát'],
              ['Hỗn hợp (Mixed methods)', 'Kết hợp cả hai', 'Muốn vừa đo lường vừa giải thích sâu', 'Khảo sát, sau đó phỏng vấn một số người tham gia'],
            ],
          },
          { key: 'Phương pháp đi theo câu hỏi, không phải ngược lại. Câu hỏi dạng “ở mức độ nào / bao nhiêu / có mối liên hệ gì” thường cần dữ liệu định lượng. Câu hỏi dạng “như thế nào / vì sao / trải nghiệm ra sao” thường cần dữ liệu định tính.' },
        ],
      },
      {
        title: 'Các thành phần của một Methodology',
        blocks: [
          {
            table: [
              ['Thành phần', 'Bạn cần trả lời'],
              ['Research design', 'Bạn dùng loại hình nào: khảo sát, phỏng vấn, thí nghiệm hay phân tích tài liệu? Vì sao phù hợp với câu hỏi?'],
              ['Participants & Sampling', 'Nghiên cứu về nhóm nào (tổng thể)? Bạn chọn ai (mẫu), bao nhiêu người và bằng cách nào?'],
              ['Instruments', 'Bạn dùng công cụ gì (bảng hỏi, hướng dẫn phỏng vấn) và công cụ đó đo điều gì?'],
              ['Procedure', 'Bạn thu thập dữ liệu theo các bước nào, ở đâu, trong bao lâu?'],
              ['Data analysis plan', 'Bạn dự định xử lý và phân tích dữ liệu như thế nào?'],
              ['Ethics', 'Bạn bảo vệ người tham gia như thế nào?'],
            ],
          },
          { term: 'Chọn mẫu', p: 'Tổng thể (population) là toàn bộ nhóm bạn muốn tìm hiểu; mẫu (sample) là phần bạn thực sự thu thập dữ liệu. Chọn ngẫu nhiên giúp mẫu đại diện hơn, còn chọn thuận tiện (người bạn có thể tiếp cận dễ dàng) thì nhanh hơn nhưng không đại diện cho cả tổng thể. Vì vậy, nếu dùng mẫu thuận tiện, bạn cần nói rõ và không khái quát hóa kết quả cho nhóm lớn hơn. Nghiên cứu định tính thường có ít người tham gia hơn vì mục tiêu là hiểu sâu chứ không phải đại diện thống kê.' },
          { term: 'Thiết kế công cụ', p: 'Với bảng hỏi: mỗi câu chỉ hỏi một ý; dùng ngôn ngữ đơn giản; tránh câu hỏi dẫn dắt (câu gợi sẵn đáp án mong muốn); dùng thang đo nhất quán (ví dụ thang 1 đến 5); và thử nghiệm (pilot) với vài người trước khi triển khai chính thức.' },
          {
            table: [
              ['Khái niệm', 'Ý nghĩa'],
              ['Validity (độ giá trị)', 'Công cụ có thực sự đo đúng điều bạn muốn đo không?'],
              ['Reliability (độ tin cậy)', 'Nếu đo lại trong điều kiện tương tự, kết quả có nhất quán không?'],
            ],
          },
        ],
      },
      {
        title: 'Đạo đức nghiên cứu khi làm việc với con người',
        blocks: [
          {
            list: [
              { term: 'Tự nguyện', text: 'Người tham gia có quyền từ chối hoặc dừng bất cứ lúc nào mà không bị ảnh hưởng.' },
              { term: 'Đồng ý có hiểu biết (informed consent)', text: 'Giải thích rõ mục đích nghiên cứu, người tham gia sẽ làm gì, dữ liệu dùng vào việc gì, trước khi họ đồng ý.' },
              { term: 'Người dưới 18 tuổi', text: 'Cần tuân thủ quy định của nhà trường và có sự đồng ý của phụ huynh hoặc người giám hộ khi cần.' },
              { term: 'Bảo mật và ẩn danh', text: 'Không thu thập tên hay thông tin nhận diện nếu không cần thiết; dùng mã (P01, P02…); lưu dữ liệu an toàn.' },
              { term: 'Không gây hại', text: 'Tránh các câu hỏi gây áp lực hoặc đụng đến chủ đề nhạy cảm (ví dụ sức khỏe tâm lý nghiêm trọng, bạo lực) nếu không có sự hướng dẫn phù hợp.' },
              { term: 'Chỉ thu thập điều cần thiết', text: 'Mỗi câu hỏi phải phục vụ research question.' },
            ],
          },
          { remember: 'Hãy nhờ giáo viên hoặc người hướng dẫn xem kế hoạch trước khi thu thập dữ liệu. Một nghiên cứu hay đến mấy cũng không đáng để đánh đổi sự an toàn hoặc quyền riêng tư của người tham gia.' },
        ],
      },
    ],
    practice: { lead: 'Viết Methodology Plan gồm: hướng tiếp cận và lý do chọn; người tham gia và cách chọn mẫu; công cụ (bảng hỏi 8 đến 12 câu hoặc 5 đến 8 câu hỏi phỏng vấn); các bước thực hiện; kế hoạch phân tích dữ liệu; và biện pháp đạo đức (kèm mẫu thông tin và đồng ý tham gia). Thử nghiệm công cụ với 2 đến 3 người và điều chỉnh những câu khó hiểu.', steps: [], product: ['Methodology Plan và bản nháp công cụ thu thập dữ liệu.'] },
    takeaways: [
      { term: 'Match method to question', text: 'Phương pháp phải phù hợp để trả lời research question.' },
      { term: 'Be transparent about your sample', text: 'Nói rõ bạn chọn ai và vì sao, cùng giới hạn của cách chọn đó.' },
      { term: 'Protect participants', text: 'Đạo đức nghiên cứu là điều kiện bắt buộc, không phải thủ tục tùy chọn.' },
    ],
    end: 'Một phương pháp tốt không phức tạp, mà đúng với câu hỏi và có thể lặp lại.',
  },
  data: {
    code: 'A5',
    title: 'Collect & Analyse Data',
    vi: 'Thu thập và phân tích dữ liệu',
    goals: [
      'Thu thập, ghi chép và tổ chức dữ liệu theo kế hoạch.',
      'Thực hiện phân tích cơ bản: thống kê mô tả (định lượng) và phân tích chủ đề (định tính).',
      'Diễn giải kết quả một cách thận trọng, trung thực và không vượt quá dữ liệu.',
    ],
    parts: [
      {
        title: 'Thu thập và quản lý dữ liệu',
        blocks: [
          { p: 'Hãy thu thập dữ liệu theo đúng Methodology Plan. Nếu phải thay đổi (ví dụ thay đổi số người tham gia, cách tiếp cận), ghi lại thay đổi và lý do, vì phần này sẽ xuất hiện trong báo cáo.' },
          {
            list: [
              { term: 'Tổ chức dữ liệu', text: 'Với dữ liệu định lượng, dùng bảng tính: mỗi hàng là một người tham gia, mỗi cột là một biến, mỗi người có một mã riêng (P01, P02…).' },
              { term: 'Lưu bản gốc', text: 'Giữ nguyên bản dữ liệu thô, làm việc trên bản sao, và sao lưu ở nơi an toàn.' },
              { term: 'Làm sạch dữ liệu (data cleaning)', text: 'Kiểm tra dữ liệu thiếu, trùng lặp hoặc giá trị bất thường. Đừng xóa dữ liệu chỉ vì nó không như mong đợi. Nếu loại bỏ, phải ghi rõ lý do.' },
              { term: 'Dữ liệu phỏng vấn', text: 'Chỉ ghi âm khi người tham gia đồng ý; chuyển thành văn bản (transcript) và ẩn thông tin nhận diện.' },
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
              ['Mean (trung bình)', 'Tổng các giá trị chia cho số lượng; dễ bị ảnh hưởng bởi giá trị cực đoan', 'AVERAGE'],
              ['Median (trung vị)', 'Giá trị ở giữa khi sắp xếp dữ liệu; ít bị ảnh hưởng bởi giá trị cực đoan', 'MEDIAN'],
              ['Mode (yếu vị)', 'Giá trị xuất hiện nhiều nhất', 'MODE'],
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
          { p: 'Thematic Analysis (phân tích chủ đề) là phương pháp phổ biến để tìm các mẫu ý nghĩa trong dữ liệu định tính, được mô tả hệ thống bởi Braun và Clarke (2006) qua sáu giai đoạn:' },
          {
            steps: [
              { term: 'Làm quen với dữ liệu', text: 'Đọc đi đọc lại transcript và ghi chú ấn tượng ban đầu.' },
              { term: 'Tạo mã ban đầu (coding)', text: 'Gắn nhãn ngắn cho các đoạn có ý nghĩa.' },
              { term: 'Tìm chủ đề', text: 'Nhóm các mã có liên quan thành chủ đề tiềm năng.' },
              { term: 'Xem xét lại chủ đề', text: 'Kiểm tra chủ đề có khớp với các đoạn dữ liệu và với toàn bộ dữ liệu không.' },
              { term: 'Xác định và đặt tên chủ đề', text: 'Mô tả rõ mỗi chủ đề nói lên điều gì.' },
              { term: 'Viết báo cáo', text: 'Trình bày chủ đề kèm trích dẫn tiêu biểu (ẩn danh) làm bằng chứng.' },
            ],
          },
          { term: 'Diễn giải thận trọng', p: 'Khi diễn giải, hãy phân biệt rõ: dữ liệu cho thấy gì (kết quả), điều đó có thể có nghĩa là gì (diễn giải) và điều dữ liệu không cho phép kết luận (giới hạn). Không chọn lọc chỉ những dữ liệu ủng hộ giả định của bạn.' },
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
      { term: 'Stay organised', text: 'Tổ chức, lưu bản gốc và làm sạch dữ liệu có ghi chép rõ ràng.' },
      { term: 'Match analysis to data', text: 'Thống kê mô tả cho dữ liệu số, phân tích chủ đề cho dữ liệu lời nói.' },
      { term: 'Interpret honestly', text: 'Không vượt quá dữ liệu và không nhầm tương quan với nhân quả.' },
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
              ['Introduction', 'Research Question Sheet', '300 đến 400 từ'],
              ['Literature Review', 'Literature Matrix và bản nháp A3', '500 đến 800 từ'],
              ['Methodology', 'Methodology Plan (chuyển sang thì quá khứ, cập nhật theo thực tế)', '300 đến 500 từ'],
              ['Results', 'Data Analysis Sheet', '400 đến 600 từ'],
              ['Discussion', 'Kết quả, Literature Review, phần giới hạn', '500 đến 700 từ'],
              ['Conclusion', 'Research question và các phát hiện chính', '200 đến 300 từ'],
              ['Abstract', 'Toàn bộ báo cáo', '150 đến 250 từ'],
            ],
          },
          { p: 'Độ dài trên chỉ mang tính tham khảo. Hãy ưu tiên yêu cầu của giáo viên hoặc cuộc thi.' },
          { key: 'Bạn không cần viết theo thứ tự trình bày. Một thứ tự thuận lợi là: Methodology, Results, Introduction và Literature Review, Discussion, Conclusion, cuối cùng là Abstract và Title.' },
        ],
      },
      {
        title: 'Viết từng phần',
        blocks: [
          {
            list: [
              { term: 'Introduction', text: 'Đi từ rộng đến hẹp: bối cảnh, rồi vấn đề và khoảng trống, rồi research question và mục tiêu.' },
              { term: 'Methodology', text: 'Viết ở thì quá khứ, đủ chi tiết để người khác lặp lại, nêu rõ cách chọn mẫu, giới hạn và các biện pháp đạo đức.' },
              { term: 'Results', text: 'Chỉ báo cáo điều tìm thấy, chưa diễn giải sâu. Mỗi bảng và biểu đồ có số thứ tự, tiêu đề và được nhắc đến trong văn bản. Báo cáo cả kết quả không như kỳ vọng.' },
              { term: 'Discussion', text: 'Trả lời câu hỏi “vậy thì sao?”: tóm tắt phát hiện chính, diễn giải, đối chiếu với Literature Review (kết quả có ủng hộ hay khác với nghiên cứu trước?), nêu giới hạn, rồi đến hàm ý và đề xuất.' },
              { term: 'Conclusion', text: 'Trả lời trực tiếp research question; không đưa dữ liệu hay lập luận mới.' },
              { term: 'Abstract', text: 'Viết cuối cùng, gồm vấn đề, phương pháp, kết quả chính và kết luận.' },
            ],
          },
          { remember: 'Nhận xét về giới hạn của nghiên cứu (ví dụ cỡ mẫu nhỏ, mẫu thuận tiện, thời gian ngắn) không làm báo cáo yếu đi. Ngược lại, đó là dấu hiệu của sự trung thực và hiểu biết về nghiên cứu.' },
        ],
      },
      {
        title: 'Văn phong, trích dẫn và rà soát',
        blocks: [
          { term: 'Văn phong học thuật', p: 'Rõ ràng, khách quan, chính xác. Tránh các khẳng định tuyệt đối (“chứng minh”, “luôn luôn”, “tất cả”) khi dữ liệu chỉ cho thấy một xu hướng. Dùng cách diễn đạt phù hợp mức độ bằng chứng như “cho thấy”, “gợi ý rằng”, “phù hợp với”.' },
          { term: 'Trích dẫn', p: 'Dùng một chuẩn nhất quán trong toàn bộ báo cáo (APA 7 là lựa chọn phổ biến, trừ khi có yêu cầu khác). Mỗi nguồn được trích trong văn bản phải có trong danh mục References, và ngược lại.' },
          { h: 'Checklist rà soát trước khi nộp' },
          {
            steps: [
              { text: 'Conclusion có trả lời đúng research question không?' },
              { text: 'Methodology có phù hợp để trả lời câu hỏi, và Results có đến từ Methodology không?' },
              { text: 'Số liệu có khớp nhau giữa văn bản, bảng, biểu đồ và Abstract không?' },
              { text: 'Các khẳng định có được dữ liệu hoặc nguồn tài liệu hỗ trợ không?' },
              { text: 'Mọi ý tưởng và số liệu từ nguồn khác đã được trích dẫn chưa?' },
              { text: 'Đã nêu rõ giới hạn của nghiên cứu chưa?' },
              { text: 'Đã kiểm tra chính tả, ngữ pháp và định dạng nhất quán chưa?' },
              { text: 'Đã nhờ ít nhất một người đọc thử và góp ý chưa?' },
            ],
          },
        ],
      },
    ],
    practice: { lead: 'Viết hoàn chỉnh báo cáo từ Introduction đến Conclusion, thêm Abstract và References. Để bản nháp “nguội” ít nhất một ngày, đọc to lại từng phần, rồi chỉnh sửa theo checklist ở Mục 3.', steps: [], product: ['Your Research Report, một báo cáo nghiên cứu hoàn chỉnh, có cấu trúc rõ ràng.'] },
    takeaways: [
      { term: 'Build from what you have', text: 'Báo cáo được lắp ghép từ các sản phẩm đã hoàn thành ở các bài trước.' },
      { term: 'Stay honest and precise', text: 'Diễn đạt đúng mức độ bằng chứng và nêu rõ giới hạn.' },
      { term: 'Revise before you submit', text: 'Viết bản nháp rồi rà soát cẩn thận mới tạo nên báo cáo tốt.' },
    ],
    end: 'Viết báo cáo không phải bước cuối cùng của nghiên cứu. Đó là cách để nghiên cứu của bạn có thể được hiểu, kiểm chứng và tiếp nối.',
  },
  'read-poster': {
    code: 'B1',
    title: 'Explore a Real Research Poster',
    vi: 'Khám phá một poster nghiên cứu thực tế',
    goals: [
      'Giải thích mục đích của một poster khoa học và sự khác biệt giữa poster và báo cáo.',
      'Nhận diện bố cục và vai trò của từng thành phần trong poster.',
      'Đánh giá điểm mạnh và điểm cần cải thiện của một poster.',
    ],
    parts: [
      {
        title: 'Poster khoa học là gì?',
        blocks: [
          { p: 'Research Poster (poster khoa học) là bản trình bày trực quan, cô đọng về một nghiên cứu, thường được dùng tại hội thảo, triển lãm khoa học hoặc cuộc thi. Người xem thường đi qua nhiều poster và chỉ dành một khoảng thời gian ngắn cho mỗi poster, nên poster phải truyền đạt được thông điệp chính một cách nhanh chóng. Poster cũng là điểm tựa cho cuộc trò chuyện giữa người trình bày và người xem.' },
          { key: 'Poster không phải là báo cáo thu nhỏ. Báo cáo giúp người đọc kiểm chứng toàn bộ quá trình nghiên cứu; poster giúp người xem hiểu nhanh điều quan trọng nhất và muốn hỏi thêm.' },
        ],
      },
      {
        title: 'Các thành phần của một poster',
        blocks: [
          {
            table: [
              ['Thành phần', 'Vai trò', 'Gợi ý nội dung'],
              ['Title', 'Thu hút và cho biết nghiên cứu về điều gì', 'Tên đề tài rõ ràng, súc tích; tên tác giả, trường, người hướng dẫn'],
              ['Introduction / Background', 'Giải thích vì sao vấn đề quan trọng', 'Bối cảnh ngắn và research question'],
              ['Methods', 'Cho biết nghiên cứu được làm như thế nào', 'Tóm tắt phương pháp, đối tượng và cỡ mẫu; có thể dùng sơ đồ'],
              ['Results', 'Trình bày phát hiện chính', 'Biểu đồ, bảng và số liệu nổi bật; thường chiếm nhiều không gian nhất'],
              ['Discussion / Conclusion', 'Nêu ý nghĩa của kết quả', 'Thông điệp chính, hàm ý, giới hạn quan trọng'],
              ['References & Acknowledgements', 'Ghi nhận nguồn và sự hỗ trợ', 'Vài nguồn chính, lời cảm ơn, thông tin liên hệ'],
            ],
          },
          { term: 'Bố cục và luồng đọc', p: 'Poster thường chia thành 2 đến 4 cột, đọc từ trái sang phải và từ trên xuống dưới. Khi luồng đọc có thể bị nhầm, hãy dùng số thứ tự hoặc mũi tên dẫn mắt người xem.' },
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
      lead: 'Chọn 1 đến 2 poster mẫu được cung cấp trong bài và hoàn thành Poster Analysis Sheet:',
      steps: [
        'Nêu thông điệp chính của poster.',
        'Liệt kê các thành phần và đánh giá cách trình bày từng thành phần.',
        'Ghi 3 điểm mạnh và 3 điểm có thể cải thiện.',
        'Rút ra 3 nguyên tắc bạn muốn áp dụng cho poster của mình.',
      ],
      product: ['Poster Analysis Sheet.'],
    },
    takeaways: [
      { term: 'Poster ≠ mini report', text: 'Poster truyền đạt điều quan trọng nhất, không sao chép toàn bộ báo cáo.' },
      { term: 'Structure guides the eye', text: 'Bố cục và luồng đọc rõ ràng giúp người xem hiểu nhanh.' },
      { term: 'Evaluate to improve', text: 'Phân tích poster của người khác là cách tốt nhất để thiết kế poster của mình.' },
    ],
    end: 'Một poster tốt giúp người xem hiểu nhanh và muốn tìm hiểu thêm.',
  },
  findings: {
    code: 'B2',
    title: 'Select Key Findings',
    vi: 'Chọn lọc phát hiện chính',
    goals: [
      'Xác định thông điệp chính (key message) của nghiên cứu.',
      'Chọn 3 đến 5 phát hiện quan trọng nhất và lược bỏ thông tin không cần thiết.',
      'Rút gọn nội dung mà vẫn trung thực với dữ liệu.',
    ],
    parts: [
      {
        title: 'Bắt đầu từ thông điệp chính',
        blocks: [
          { p: 'Key message là câu trả lời ngắn gọn nhất cho research question mà bạn muốn người xem nhớ. Hãy tự hỏi: “Nếu người xem chỉ nhớ một câu về nghiên cứu của mình, đó là câu nào?”' },
          { p: 'Mẫu viết thông điệp chính: [Nhóm đối tượng] + [phát hiện quan trọng nhất] + [ý nghĩa hoặc điều đáng chú ý].' },
          { key: 'Mọi phần trong poster, từ biểu đồ đến chữ, đều phải giúp người xem hiểu key message. Nếu một nội dung không phục vụ thông điệp này, hãy cân nhắc lược bỏ.' },
        ],
      },
      {
        title: 'Chọn phát hiện và lược bớt thông tin',
        blocks: [
          { p: 'Một phát hiện nên được đưa vào poster khi nó: (1) trả lời trực tiếp research question; (2) được dữ liệu hỗ trợ rõ ràng; (3) đáng chú ý hoặc có ý nghĩa với người xem; (4) có thể trực quan hóa dễ dàng.' },
          {
            table: [
              ['Mức xử lý', 'Nội dung'],
              ['Giữ nguyên', 'Research question, thông điệp chính, các phát hiện chính, giới hạn quan trọng'],
              ['Rút gọn', 'Bối cảnh, phương pháp (chỉ nêu đối tượng, công cụ, cỡ mẫu và cách phân tích), diễn giải'],
              [
                'Lược bỏ khỏi poster',
                'Quy trình chi tiết, kết quả phụ, phần tổng quan tài liệu dài, bảng số liệu chi tiết (hãy giữ lại để hỗ trợ khi trả lời câu hỏi)',
              ],
            ],
          },
          { p: 'Tiêu đề của mỗi phần có thể được viết thành câu kết luận thay vì chỉ ghi tên mục, ví dụ thay “Kết quả khảo sát” bằng một câu nêu phát hiện chính của phần đó. Điều này giúp người xem nắm ý nhanh hơn.' },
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
      lead: 'Hoàn thành Key Findings Sheet:',
      steps: [
        'Thông điệp chính trong một câu.',
        '3 đến 5 phát hiện được xếp theo mức độ ưu tiên, mỗi phát hiện kèm bằng chứng (số liệu hoặc trích dẫn).',
        'Bảng Giữ / Rút gọn / Lược bỏ.',
        'Bản nháp nội dung ngắn cho từng phần của poster, kèm giới hạn số từ.',
      ],
      product: ['Key Findings Sheet.'],
    },
    takeaways: [
      { term: 'Start with the message', text: 'Xác định một thông điệp chính trước khi chọn nội dung.' },
      { term: 'Less but clearer', text: 'Giữ 3 đến 5 phát hiện và lược bỏ phần không phục vụ thông điệp.' },
      { term: 'Stay truthful', text: 'Không phóng đại, không bỏ qua kết quả quan trọng hoặc giới hạn.' },
    ],
    end: 'Chọn điều gì để nói, và điều gì không nói, là một phần của tư duy nghiên cứu.',
  },
  chart: {
    code: 'B3',
    title: 'Visualise Your Data',
    vi: 'Trực quan hóa dữ liệu',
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
                'Chỉ dùng khi có ít hạng mục (khoảng 5 trở xuống); nhiều hạng mục thì dùng biểu đồ cột',
              ],
              ['Mối quan hệ giữa hai biến số', 'Biểu đồ phân tán (scatter plot)', 'Phù hợp khi muốn cho thấy tương quan'],
              ['Phân bố của một biến', 'Histogram', 'Cho thấy dữ liệu tập trung hay rải rộng'],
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
        ],
      },
    ],
    practice: { lead: 'Tạo Visual Set gồm 2 đến 4 hình trực quan cho poster. Mỗi hình có tiêu đề nêu thông điệp, nhãn trục và đơn vị, cỡ mẫu và nguồn dữ liệu. Thử nghiệm với ít nhất 2 người, ghi lại điều họ hiểu và chỉnh sửa nếu cần.', steps: [], product: ['Visual Set.'] },
    takeaways: [
      { term: 'Message first, chart second', text: 'Chọn dạng trực quan dựa trên điều cần truyền đạt.' },
      { term: 'Clarity and honesty', text: 'Biểu đồ phải rõ ràng, đầy đủ nhãn và không gây hiểu lầm.' },
      { term: 'Test with real viewers', text: 'Người xem hiểu nhanh mới là thước đo của một biểu đồ tốt.' },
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
              { text: 'Phác thảo trên giấy (wireframe) trước khi làm trên máy để thử các cách sắp xếp.' },
              { text: 'Dùng lưới (grid) 2 đến 4 cột để các khối thẳng hàng và gọn gàng.' },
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
          { h: 'Checklist trước khi in hoặc nộp' },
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
        ],
      },
    ],
    practice: { lead: 'Thiết kế poster hoàn chỉnh từ Key Findings Sheet và Visual Set. Phác thảo bố cục trên giấy, thiết kế trên công cụ bạn chọn, hoàn thành checklist và chỉnh sửa theo phản hồi từ ít nhất một người xem thử.', steps: [], product: ['Research Poster (bản PDF) và Poster Checklist đã hoàn thành.'] },
    takeaways: [
      { term: 'Plan the flow', text: 'Bố cục có phân cấp và luồng đọc rõ ràng.' },
      { term: 'Design for readability', text: 'Chữ, màu và khoảng trắng phục vụ việc đọc, không chỉ để trang trí.' },
      { term: 'Test before you print', text: 'Kiểm tra với người xem thật trước khi hoàn tất.' },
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
              ['Câu hỏi và phương pháp', 'Research question, cách thực hiện ngắn gọn', 'khoảng 40 giây'],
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
                'Giải thích lựa chọn dựa trên research question; thừa nhận giới hạn và nói rõ cách nhìn nhận kết quả',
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
        'Luyện tập, ghi lại và tự đánh giá theo bảng tiêu chí ở Mục 2.',
        'Soạn câu trả lời cho ít nhất 6 câu hỏi dự đoán, thuộc ít nhất 4 nhóm ở Mục 3.',
        'Luyện hỏi đáp với một người đóng vai giám khảo, sau đó chỉnh sửa theo góp ý.',
      ],
      product: [
        'Presentation Outline, Q&A Preparation Sheet và một bản ghi luyện tập.',
        'Your Research Poster & Presentation, một poster hoàn chỉnh cùng phần trình bày nghiên cứu một cách tự tin.',
      ],
    },
    takeaways: [
      { term: 'Talk, don’t read', text: 'Dùng poster làm điểm tựa và dẫn dắt người nghe bằng lời nói.' },
      { term: 'Practice deliberately', text: 'Luyện tập, ghi lại, nhận góp ý và cải thiện.' },
      { term: 'Defend with evidence, answer with honesty', text: 'Bảo vệ bằng dữ liệu và thừa nhận giới hạn một cách trung thực.' },
    ],
    end: 'Một nghiên cứu chỉ thực sự hoàn thành khi bạn có thể giải thích và bảo vệ nó trước người khác.',
  },
};
