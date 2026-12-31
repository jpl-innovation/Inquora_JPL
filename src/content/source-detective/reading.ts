import type { Craap } from '../../lib/types.ts';
import type { Said } from '../lesson-type.ts';

// The long reading of lesson 2, from the team's lecture notes ("Nội dung mẫu một bài học" and "BÀI GIẢNG - S1", Milestone 02).
// The explanation on the left, its key note on the right as a question with its answer, and a summary at the end.

/** `craap` takes its names from sources.ts, so the practice uses the same words. */
export type Note = ({ id: string; term: string; vi: string } | { id: Craap; craap: true }) & { said: Said[]; ask: string; note: string };
export type Section = { id: 'types' | 'trust' | 'craap' | 'compare'; title: string; notes: Note[] };

export const lead =
  'Bạn đã có câu hỏi nghiên cứu. Giờ bạn cần tìm những tài liệu giúp mình trả lời câu hỏi đó. Bài này giúp bạn nhận ra một nguồn đáng tin, và giải thích được vì sao mình chọn nó.';
export const how = 'Mỗi phần có bài giảng và ghi nhớ. Đọc xong bài giảng, bạn hãy che ghi nhớ lại và thử tự trả lời câu hỏi ở đó.';

export const sections: Section[] = [
  {
    id: 'types',
    title: 'Ba nhóm nguồn tài liệu',
    notes: [
      {
        id: 'what', term: 'Research sources', vi: 'nguồn tài liệu nghiên cứu', ask: 'Có mấy nhóm nguồn thường gặp?',
        said: [
          'Nguồn tài liệu nghiên cứu là những tài liệu cho bạn thông tin, dữ liệu hoặc kiến thức để làm nghiên cứu. Bạn dùng chúng để:',
          [
            { text: 'Tìm hiểu vấn đề.' },
            { text: 'Xây dựng lập luận.' },
            { text: 'Làm cơ sở cho kết luận.' },
          ],
          'Không nhóm nguồn nào luôn đúng, cũng không nhóm nào vô dụng. Mỗi nhóm hợp với một việc khác nhau.',
        ],
        note: 'Ba nhóm: nguồn học thuật, nguồn từ tổ chức và nguồn phổ thông.',
      },
      {
        id: 'academic', term: 'Academic sources', vi: 'nguồn học thuật', ask: 'Khi nào bạn cần nguồn học thuật?',
        said: [
          [
            { term: 'Gồm có', text: 'Bài báo khoa học, tạp chí học thuật và sách chuyên ngành.' },
            { term: 'Dùng khi', text: 'Bạn cần lý thuyết, những nghiên cứu trước đây hoặc kết quả đã được công bố.' },
            { term: 'Điểm mạnh', text: 'Bài báo khoa học thường nói rõ nghiên cứu được làm thế nào và dựa trên tài liệu nào, nên người đọc kiểm tra lại được.' },
            { term: 'Tìm ở đâu', text: 'Bạn có thể bắt đầu với Google Scholar.' },
          ],
        ],
        note: 'Khi cần lý thuyết hoặc kết quả nghiên cứu.',
      },
      {
        id: 'institutional', term: 'Institutional sources', vi: 'nguồn từ tổ chức', ask: 'Bạn tìm số liệu của cả một đất nước ở đâu?',
        said: [
          [
            { term: 'Gồm có', text: 'Báo cáo, số liệu thống kê và tài liệu do các tổ chức, cơ quan nghiên cứu hoặc cơ quan nhà nước công bố.' },
            { term: 'Dùng khi', text: 'Bạn cần số liệu thực tế, một báo cáo chuyên đề, hoặc muốn hiểu một vấn đề ở quy mô lớn.' },
            { term: 'Ví dụ', text: 'Báo cáo của World Bank, UNESCO hay Cục Thống kê Việt Nam.' },
          ],
        ],
        note: 'Trong báo cáo và thống kê của các tổ chức, cơ quan nhà nước.',
      },
      {
        id: 'general', term: 'General sources', vi: 'nguồn phổ thông', ask: 'Báo chí và trang web giúp được gì?',
        said: [
          [
            { term: 'Gồm có', text: 'Báo chí, các trang web thông tin và những bài viết dành cho mọi người, chẳng hạn một bài trên VnExpress.' },
            { term: 'Dùng khi', text: 'Bạn muốn làm quen với vấn đề, theo dõi sự kiện mới và biết thêm nhiều góc nhìn.' },
            { term: 'Cần chú ý', text: 'Chất lượng của các trang web rất khác nhau. Một bài báo chưa chắc đủ để làm bằng chứng học thuật. Nếu bài đó nhắc tới một nghiên cứu, hãy tìm đọc nghiên cứu gốc.' },
          ],
        ],
        note: 'Giúp bạn hiểu bối cảnh, nhưng chưa chắc đủ làm bằng chứng.',
      },
    ],
  },
  {
    id: 'trust',
    title: 'Điều gì làm một nguồn đáng tin?',
    notes: [
      {
        id: 'credibility', term: 'Source credibility', vi: 'độ tin cậy của nguồn', ask: 'Cần xem những gì để biết nguồn có đáng tin không?',
        said: [
          'Độ tin cậy cho biết bạn có thể dựa vào thông tin trong nguồn đến mức nào. Một nguồn đáng tin có:',
          [
            { text: 'Cơ sở rõ ràng.' },
            { text: 'Thông tin kiểm chứng được.' },
            { text: 'Người viết hoặc tổ chức có chuyên môn phù hợp.' },
          ],
          'Ví dụ, một bài báo khoa học nói rõ phương pháp thường hợp làm bằng chứng hơn một blog không ghi tên tác giả.',
        ],
        note: 'Bốn điều: tác giả, bằng chứng, đơn vị xuất bản và thiên kiến.',
      },
      {
        id: 'author', term: 'Author', vi: 'tác giả', ask: 'Tài liệu không ghi tên ai thì sao?',
        said: [
          [
            { text: 'Người viết là ai, làm ở đâu?' },
            { text: 'Họ có kiến thức hoặc chuyên môn về chủ đề này không?' },
            { text: 'Họ đã viết gì về chủ đề đó?' },
          ],
        ],
        note: 'Nếu cũng không có tên tổ chức nào, bạn cần cẩn thận hơn.',
      },
      {
        id: 'evidence', term: 'Evidence', vi: 'bằng chứng', ask: 'Thấy câu “các nhà khoa học đã chứng minh”, bạn hỏi gì?',
        said: [
          [
            { text: 'Thông tin có đi kèm dữ liệu, nghiên cứu hoặc tài liệu tham khảo không?' },
            { text: 'Bạn có tự kiểm tra được những bằng chứng đó không?' },
          ],
        ],
        note: 'Đó là nghiên cứu nào, và nghiên cứu đó thấy gì?',
      },
      {
        id: 'publication', term: 'Publisher', vi: 'đơn vị xuất bản', ask: 'Vì sao cần xem nơi xuất bản?',
        said: [
          [
            { text: 'Ai công bố tài liệu này: một tạp chí khoa học, một cơ quan nhà nước, một tờ báo hay một cửa hàng?' },
            { text: 'Nơi đó có uy tín không?' },
          ],
          'Nhiều tạp chí khoa học nhờ các chuyên gia cùng ngành đọc và nhận xét trước khi đăng. Bước này gọi là bình duyệt (peer review).',
        ],
        note: 'Nơi xuất bản kiểm tra càng kỹ trước khi đăng thì bạn càng có cơ sở để tin.',
      },
      {
        id: 'bias', term: 'Bias', vi: 'thiên kiến', ask: 'Người viết được lợi thì có phải là nói sai không?',
        said: [
          [
            { text: 'Người viết có mục đích gì?' },
            { text: 'Lợi ích của họ có ảnh hưởng tới cách họ trình bày không?' },
          ],
          'Ví dụ, một cửa hàng bán đèn ngủ có thể nhấn mạnh rằng nhiều người ngủ kém để bán được đèn.',
        ],
        note: 'Chưa chắc, nhưng bạn nên tìm thêm một nguồn khác để đối chiếu.',
      },
    ],
  },
  {
    id: 'craap',
    title: 'CRAAP Test: năm câu hỏi cho mọi nguồn',
    notes: [
      {
        id: 'craap', term: 'CRAAP Test', vi: '', ask: 'CRAAP Test có cho biết nguồn đúng hay sai không?',
        said: [
          'CRAAP Test là cách đánh giá một nguồn bằng năm câu hỏi. Mỗi chữ cái trong tên là chữ đầu của một tiêu chí:',
          [
            { term: 'Currency (tính cập nhật)', text: 'Thông tin có đủ mới cho điều bạn đang tìm hiểu không?' },
            { term: 'Relevance (tính liên quan)', text: 'Nguồn có nói đúng điều bạn đang tìm hiểu không?' },
            { term: 'Authority (thẩm quyền)', text: 'Ai viết và ai xuất bản?' },
            { term: 'Accuracy (độ chính xác)', text: 'Có bằng chứng để bạn kiểm tra lại không?' },
            { term: 'Purpose (mục đích)', text: 'Nguồn được viết ra để làm gì?' },
          ],
          'Bốn điều bạn học ở phần II (tác giả, đơn vị xuất bản, bằng chứng và thiên kiến) nằm trong ba câu hỏi cuối. Hai câu hỏi đầu là mới.',
          'Người tạo ra CRAAP Test là Sarah Blakeslee, ở thư viện Meriam, California State University, Chico.',
        ],
        note: 'Không. Nó giúp bạn giải thích vì sao mình dùng một nguồn, và cần cẩn thận ở chỗ nào.',
      },
      {
        id: 'currency', craap: true, ask: 'Có phải lúc nào cũng cần nguồn mới nhất không?',
        said: [
          [
            { text: 'Xem nguồn được xuất bản khi nào.' },
            { text: 'Công nghệ và y học thay đổi nhanh, nên bạn thường cần nguồn mới.' },
            { text: 'Lý thuyết nền tảng và nghiên cứu kinh điển vẫn có thể rất quan trọng.' },
            { text: 'Khi tìm hiểu lịch sử, bạn còn cần tài liệu từ chính thời kỳ đó.' },
          ],
        ],
        note: 'Không. Nguồn cũ không phải lúc nào cũng hết giá trị.',
      },
      {
        id: 'relevance', craap: true, ask: 'Một nguồn rất đáng tin có thể không phù hợp không?',
        said: [
          [
            { text: 'Nguồn có nói đúng vấn đề không?' },
            { text: 'Có đúng nhóm người không?' },
            { text: 'Có đúng bối cảnh trong câu hỏi nghiên cứu của bạn không?' },
          ],
          'Ví dụ, một nghiên cứu về sinh viên đại học chưa chắc trả lời được câu hỏi về học sinh THPT.',
        ],
        note: 'Có, nếu nguồn đó nói về nhóm người hoặc bối cảnh khác với câu hỏi của bạn.',
      },
      {
        id: 'authority', craap: true, ask: 'Người viết giỏi thì đã đủ chưa?',
        said: [
          [
            { text: 'Tìm tên tác giả, nơi họ làm việc và kinh nghiệm của họ trong lĩnh vực này.' },
            { text: 'Nếu tác giả là một tổ chức, hãy xem tổ chức đó làm gì.' },
          ],
          'Ví dụ, một bác sĩ tim mạch chưa chắc là chuyên gia về mạng xã hội.',
        ],
        note: 'Chưa. Chuyên môn của họ cần khớp với chủ đề.',
      },
      {
        id: 'accuracy', craap: true, ask: 'Làm sao kiểm tra một con số trong bài?',
        said: [
          [
            { text: 'Tìm dữ liệu, phương pháp nghiên cứu và tài liệu tham khảo.' },
            { text: 'Đối chiếu thông tin với một nguồn đáng tin khác.' },
          ],
          'Một nguồn kém tin cậy hơn khi người viết đưa ra nhận định mà không có bằng chứng, hoặc dùng số liệu mà không ghi rõ lấy từ đâu.',
        ],
        note: 'Xem số đó lấy từ đâu, rồi đối chiếu với tài liệu gốc.',
      },
      {
        id: 'purpose', craap: true, ask: 'Biết mục đích của người viết để làm gì?',
        said: [
          'Một nguồn có thể được viết để cung cấp thông tin, thuyết phục, giải trí hoặc bán hàng. Khi biết mục đích của người viết, hãy tự hỏi:',
          [
            { text: 'Họ chọn những thông tin nào để phục vụ mục đích đó?' },
            { text: 'Họ có bỏ qua điều gì quan trọng không?' },
          ],
        ],
        note: 'Để nhận ra họ nhấn mạnh điều gì và có thể đã bỏ qua điều gì.',
      },
    ],
  },
  {
    id: 'compare',
    title: 'So sánh hai nguồn',
    notes: [
      {
        id: 'compare', term: 'Chọn nguồn làm bằng chứng chính', vi: '', ask: 'Phải chọn một nguồn thì chọn thế nào?',
        said: [
          'Đánh giá nguồn không chỉ là chia ra “tin được” và “không tin được”. Nguồn nào cũng có điểm mạnh và hạn chế, nên hai nguồn có thể bổ sung cho nhau:',
          [
            { term: 'Báo cáo của tổ chức', text: 'Có thể cho bạn số liệu.' },
            { term: 'Bài báo khoa học', text: 'Giải thích kỹ hơn phương pháp nghiên cứu.' },
          ],
        ],
        note: 'Chọn nguồn vừa đáng tin, vừa sát với câu hỏi nghiên cứu của mình nhất.',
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
