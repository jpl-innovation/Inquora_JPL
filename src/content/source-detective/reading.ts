import type { Craap } from '../../lib/types.ts';

// The long reading of lesson 2, from the team's lecture notes ("Nội dung mẫu một bài học" and "BÀI GIẢNG - S1", Milestone 02).
// Cornell notes: a question on the left, the explanation beside it, a summary at the end.

/** `craap` takes the question and the names from sources.ts, so the practice asks the same thing in the same words. */
export type Note = ({ id: string; ask: string; term?: string; vi?: string } | { id: Craap; craap: true }) & { text: string[] };
export type Section = { id: 'types' | 'trust' | 'craap' | 'compare'; title: string; notes: Note[] };

export const lead =
  'Bạn đã có câu hỏi nghiên cứu. Giờ bạn cần tìm những tài liệu giúp mình trả lời câu hỏi đó. Bài này giúp bạn nhận ra một nguồn đáng tin, và giải thích được vì sao mình chọn nó.';
export const how = 'Mỗi phần mở đầu bằng một câu hỏi. Đọc xong phần giải thích, bạn hãy che lại và thử tự trả lời câu hỏi đó.';

export const sections: Section[] = [
  {
    id: 'types',
    title: 'Ba nhóm nguồn tài liệu',
    notes: [
      {
        id: 'what', ask: 'Nguồn tài liệu nghiên cứu là gì?', term: 'Research sources', vi: 'nguồn tài liệu nghiên cứu',
        text: [
          'Nguồn tài liệu nghiên cứu là những tài liệu cho bạn thông tin, dữ liệu hoặc kiến thức để làm nghiên cứu. Bạn dùng chúng để tìm hiểu vấn đề, xây dựng lập luận và làm cơ sở cho kết luận.',
          'Có ba nhóm nguồn thường gặp: nguồn học thuật, nguồn từ tổ chức và nguồn phổ thông. Không nhóm nào luôn đúng, cũng không nhóm nào vô dụng. Mỗi nhóm hợp với một việc khác nhau.',
        ],
      },
      {
        id: 'academic', ask: 'Khi nào bạn cần nguồn học thuật?', term: 'Academic sources', vi: 'nguồn học thuật',
        text: [
          'Nguồn học thuật gồm bài báo khoa học, tạp chí học thuật và sách chuyên ngành. Bài báo khoa học thường nói rõ nghiên cứu được làm thế nào và dựa trên những tài liệu nào, nên người đọc có thể kiểm tra lại. Sách chuyên ngành thường giải thích một chủ đề đầy đủ hơn.',
          'Hãy tìm nhóm này khi bạn cần lý thuyết, những nghiên cứu trước đây hoặc kết quả đã được công bố. Bạn có thể bắt đầu tìm trên Google Scholar.',
        ],
      },
      {
        id: 'institutional', ask: 'Bạn tìm số liệu của cả một đất nước ở đâu?', term: 'Institutional sources', vi: 'nguồn từ tổ chức',
        text: [
          'Nguồn từ tổ chức gồm báo cáo, số liệu thống kê và tài liệu do các tổ chức, cơ quan nghiên cứu hoặc cơ quan nhà nước công bố. Ví dụ: báo cáo của World Bank, UNESCO hay Cục Thống kê Việt Nam.',
          'Nhóm này hữu ích khi bạn cần số liệu thực tế, một báo cáo chuyên đề, hoặc muốn hiểu một vấn đề ở quy mô lớn.',
        ],
      },
      {
        id: 'general', ask: 'Báo chí và trang web giúp được gì?', term: 'General sources', vi: 'nguồn phổ thông',
        text: [
          'Nguồn phổ thông gồm báo chí, các trang web thông tin và những bài viết dành cho mọi người, chẳng hạn một bài trên VnExpress. Nhóm này giúp bạn làm quen với vấn đề, theo dõi sự kiện mới và biết thêm nhiều góc nhìn.',
          'Chất lượng của các trang web rất khác nhau. Một bài báo có thể giúp bạn hiểu bối cảnh, nhưng chưa chắc đủ để làm bằng chứng học thuật. Nếu bài đó nhắc tới một nghiên cứu, hãy tìm đọc nghiên cứu gốc.',
        ],
      },
    ],
  },
  {
    id: 'trust',
    title: 'Điều gì làm một nguồn đáng tin?',
    notes: [
      {
        id: 'credibility', ask: 'Độ tin cậy của nguồn là gì?', term: 'Source credibility', vi: 'độ tin cậy của nguồn',
        text: [
          'Độ tin cậy cho biết bạn có thể dựa vào thông tin trong nguồn đến mức nào. Một nguồn đáng tin có cơ sở rõ ràng, có thông tin kiểm chứng được, và do người hoặc tổ chức có chuyên môn phù hợp tạo ra.',
          'Ví dụ, một bài báo khoa học nói rõ phương pháp thường hợp làm bằng chứng hơn một blog không ghi tên tác giả. Để đánh giá một nguồn, hãy xem bốn điều dưới đây.',
        ],
      },
      {
        id: 'author', ask: 'Ai viết?', term: 'Author', vi: 'tác giả',
        text: ['Người viết là ai? Họ có kiến thức hoặc chuyên môn về chủ đề này không? Hãy xem họ làm ở đâu và đã viết gì về chủ đề đó. Nếu tài liệu không ghi tên tác giả hay tổ chức nào, bạn cần cẩn thận hơn.'],
      },
      {
        id: 'evidence', ask: 'Bằng chứng ở đâu?', term: 'Evidence', vi: 'bằng chứng',
        text: ['Thông tin có đi kèm dữ liệu, nghiên cứu hoặc tài liệu tham khảo không? Bạn có tự kiểm tra được những bằng chứng đó không? Nếu người viết chỉ nói “các nhà khoa học đã chứng minh”, hãy hỏi: họ dựa vào nghiên cứu nào, và nghiên cứu đó thấy gì?'],
      },
      {
        id: 'publication', ask: 'Ai xuất bản?', term: 'Publisher', vi: 'đơn vị xuất bản',
        text: ['Ai công bố tài liệu này: một tạp chí khoa học, một cơ quan nhà nước, một tờ báo hay một cửa hàng? Nơi đó có uy tín không? Nhiều tạp chí khoa học nhờ các chuyên gia cùng ngành đọc và nhận xét trước khi đăng. Bước này gọi là bình duyệt (peer review).'],
      },
      {
        id: 'bias', ask: 'Người viết có được lợi gì không?', term: 'Bias', vi: 'thiên kiến',
        text: ['Người viết có mục đích hoặc lợi ích nào ảnh hưởng tới cách họ trình bày không? Một cửa hàng bán đèn ngủ có thể nhấn mạnh rằng nhiều người ngủ kém để bán được đèn. Như vậy chưa có nghĩa là họ nói sai, nhưng bạn nên tìm thêm một nguồn khác để đối chiếu.'],
      },
    ],
  },
  {
    id: 'craap',
    title: 'CRAAP Test: năm câu hỏi cho mọi nguồn',
    notes: [
      {
        id: 'craap', ask: 'CRAAP Test dùng để làm gì?',
        text: [
          'CRAAP Test là một cách đánh giá nguồn theo năm tiêu chí. Tên CRAAP ghép từ chữ cái đầu của năm tiêu chí đó: Currency, Relevance, Authority, Accuracy và Purpose. Cách này do Sarah Blakeslee ở Meriam Library, California State University, Chico, tạo ra.',
          'CRAAP Test không phải công thức cho biết một nguồn đúng hay sai. Nó giúp bạn nói rõ vì sao mình dùng một nguồn, và cần cẩn thận ở chỗ nào.',
          'Bốn điều ở phần trước đều nằm trong CRAAP Test: tác giả và đơn vị xuất bản thuộc Authority, bằng chứng thuộc Accuracy, thiên kiến thuộc Purpose. CRAAP Test hỏi thêm hai điều: thông tin còn mới không, và có liên quan đến câu hỏi của bạn không.',
        ],
      },
      {
        id: 'currency', craap: true,
        text: [
          'Hãy xem nguồn được xuất bản khi nào. Những lĩnh vực như công nghệ và y học thay đổi nhanh, nên bạn thường cần nguồn mới.',
          'Nguồn cũ không phải lúc nào cũng hết giá trị. Những lý thuyết nền tảng và nghiên cứu kinh điển vẫn có thể rất quan trọng. Khi tìm hiểu lịch sử, bạn còn cần những tài liệu từ chính thời kỳ đó.',
        ],
      },
      {
        id: 'relevance', craap: true,
        text: ['Nguồn có nói đúng vấn đề, đúng nhóm người và đúng bối cảnh trong câu hỏi nghiên cứu của bạn không? Một nguồn rất đáng tin vẫn có thể không phù hợp. Ví dụ, một nghiên cứu về sinh viên đại học chưa chắc trả lời được câu hỏi về học sinh THPT.'],
      },
      {
        id: 'authority', craap: true,
        text: ['Hãy tìm tên tác giả, nơi họ làm việc và kinh nghiệm của họ trong lĩnh vực này. Chuyên môn cần khớp với chủ đề: một bác sĩ tim mạch chưa chắc là chuyên gia về mạng xã hội. Nếu tác giả là một tổ chức, hãy xem tổ chức đó làm gì.'],
      },
      {
        id: 'accuracy', craap: true,
        text: ['Hãy tìm dữ liệu, phương pháp nghiên cứu và tài liệu tham khảo. Sau đó, đối chiếu thông tin với một nguồn đáng tin khác. Một nguồn kém tin cậy hơn khi người viết đưa ra nhận định mà không có bằng chứng, hoặc dùng số liệu mà không ghi rõ lấy từ đâu.'],
      },
      {
        id: 'purpose', craap: true,
        text: ['Một nguồn có thể được viết để cung cấp thông tin, thuyết phục, giải trí hoặc bán hàng. Khi biết mục đích của người viết, hãy xem họ chọn những thông tin nào để thuyết phục bạn, và có bỏ qua điều gì quan trọng không.'],
      },
    ],
  },
  {
    id: 'compare',
    title: 'So sánh hai nguồn',
    notes: [
      {
        id: 'compare', ask: 'Hai nguồn đều có ích thì chọn nguồn nào?',
        text: [
          'Đánh giá nguồn không chỉ là chia ra “tin được” và “không tin được”. Nguồn nào cũng có điểm mạnh và hạn chế. Một báo cáo của tổ chức có thể cho bạn số liệu, còn một bài báo khoa học giải thích kỹ hơn phương pháp nghiên cứu. Hai nguồn như vậy bổ sung cho nhau.',
          'Khi phải chọn một nguồn làm bằng chứng chính, hãy hỏi: nguồn nào vừa đáng tin, vừa sát với câu hỏi nghiên cứu của mình nhất?',
        ],
      },
    ],
  },
];

/** The team's worked example: the same five questions, asked of two made-up sources. */
export const example = {
  title: 'Ví dụ: dùng CRAAP Test với hai nguồn',
  lead: 'Bạn đang tìm hiểu mối liên hệ giữa việc dùng mạng xã hội và chất lượng giấc ngủ. Hai nguồn này là nguồn giả định.',
  head: ['Tiêu chí', 'Nguồn A: bài báo khoa học', 'Nguồn B: blog cá nhân'],
  rows: [
    { id: 'currency', a: 'Mới xuất bản gần đây', b: 'Xuất bản từ nhiều năm trước' },
    { id: 'relevance', a: 'Tìm hiểu trực tiếp mối liên hệ giữa mạng xã hội và giấc ngủ', b: 'Nói chung về thói quen sống' },
    { id: 'authority', a: 'Do các nhà nghiên cứu viết', b: 'Không rõ tác giả có chuyên môn gì' },
    { id: 'accuracy', a: 'Nói rõ phương pháp và có tài liệu tham khảo', b: 'Đưa ra nhận định mà không có bằng chứng rõ ràng' },
    { id: 'purpose', a: 'Trình bày kết quả nghiên cứu', b: 'Chia sẻ trải nghiệm cá nhân' },
  ] satisfies { id: Craap; a: string; b: string }[],
  end: 'Bạn nên chọn nguồn A làm bằng chứng chính, vì nghiên cứu này đi thẳng vào chủ đề và nói rõ phương pháp. Nguồn B cho bạn thấy trải nghiệm của một người, nhưng chỉ một trải nghiệm thì chưa đủ để rút ra kết luận khoa học.',
};

export const summary = {
  title: 'Tóm tắt',
  points: [
    'Mỗi nhóm nguồn hợp với một việc khác nhau.',
    'Hình thức chuyên nghiệp không có nghĩa là đáng tin. Hãy xem tác giả, bằng chứng, đơn vị xuất bản và thiên kiến.',
    'CRAAP Test cho bạn năm câu hỏi để đánh giá một nguồn và giải thích lựa chọn của mình.',
    'Một nguồn tốt vừa đáng tin, vừa phù hợp với câu hỏi nghiên cứu.',
  ],
  end: 'Một nghiên cứu tốt không bắt đầu bằng việc gom thật nhiều tài liệu, mà bằng việc chọn đúng nguồn.',
};

/** What the student answers from memory at the end. `at` is the section to read again. */
export const recall: { ask: string; answer: string; at: Section['id'] }[] = [
  { at: 'types', ask: 'Ba nhóm nguồn là gì? Mỗi nhóm hợp với việc gì?', answer: 'Nguồn học thuật: tìm lý thuyết và kết quả nghiên cứu. Nguồn từ tổ chức: tìm số liệu và hiểu vấn đề ở quy mô lớn. Nguồn phổ thông: hiểu bối cảnh, sự kiện và các góc nhìn.' },
  { at: 'trust', ask: 'Bạn xem bốn điều nào để biết một nguồn có đáng tin không?', answer: 'Tác giả, bằng chứng, đơn vị xuất bản và thiên kiến.' },
  { at: 'craap', ask: 'Năm chữ cái trong CRAAP Test là viết tắt của những từ nào?', answer: 'Currency (tính cập nhật), Relevance (tính liên quan), Authority (thẩm quyền), Accuracy (độ chính xác) và Purpose (mục đích).' },
  { at: 'craap', ask: 'Vì sao một nguồn đáng tin vẫn có thể không phù hợp với nghiên cứu của bạn?', answer: 'Vì nguồn đó có thể nói về một vấn đề, một nhóm người hoặc một bối cảnh khác với câu hỏi của bạn.' },
  { at: 'compare', ask: 'Khi phải chọn một trong hai nguồn, bạn hỏi điều gì?', answer: 'Nguồn nào vừa đáng tin, vừa sát với câu hỏi nghiên cứu của mình nhất?' },
];
