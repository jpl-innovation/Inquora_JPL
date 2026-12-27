import type { Rubric, SourceCriterion } from '../../lib/types.ts';
import type { Word } from '../lesson-type.ts';

// From the team's lesson "Finding and evaluating research sources", in shorter sentences.

export const goals = [
  'phân biệt ba nhóm nguồn: academic, institutional và general',
  'nhận ra điều gì làm một nguồn đáng tin',
  'dùng CRAAP Test để so sánh hai nguồn và chọn một nguồn phù hợp với câu hỏi nghiên cứu',
];

export const video = {
  recorded: null as string | null, // the address of the video once it exists
  transcript: [
    'Chào bạn. Bạn đã có Research Question (câu hỏi nghiên cứu). Giờ bạn cần tìm những nguồn tài liệu có thông tin và số liệu giúp bạn trả lời câu hỏi đó.',
    'Trong bài này, bạn sẽ gặp ba nhóm nguồn. Academic sources (nguồn học thuật) gồm bài báo khoa học và sách chuyên ngành. Institutional sources (nguồn từ tổ chức) gồm báo cáo và số liệu do các tổ chức công bố. General sources (nguồn phổ thông) gồm báo chí và các trang web dành cho mọi người.',
    'Không có nhóm nào luôn đúng, và cũng không có nhóm nào vô dụng. Một bản tin giúp bạn hiểu bối cảnh, nhưng thường chưa đủ để làm bằng chứng.',
    'Vậy làm sao chọn? Hãy làm như thám tử: đừng nhìn vẻ ngoài, hãy tìm manh mối. Ai viết? Khi nào? Bằng chứng ở đâu? Viết để làm gì?',
    'Mỗi chữ cái trong CRAAP Test là chữ đầu của một tiêu chí: Currency, Relevance, Authority, Accuracy và Purpose.',
    'CRAAP Test giúp bạn giải thích vì sao bạn chọn một nguồn và vì sao bạn cần thận trọng với nguồn khác. Điểm số không thể cho bạn biết chắc thông tin đúng hay sai.',
    'Trong Simulation, bạn sẽ xem kỹ hai nguồn, chấm điểm từng nguồn theo từng tiêu chí rồi chọn nguồn phù hợp hơn với Research Question.',
  ],
  keyPoints: [
    'Mỗi nhóm nguồn hợp với một việc khác nhau.',
    'Trình bày đẹp không có nghĩa là đáng tin.',
    'Soi manh mối trước, chấm điểm sau.',
  ],
};

export const sourceTypes = [
  { term: 'Academic Sources', vi: 'Nguồn học thuật', items: ['Bài báo khoa học', 'Tạp chí học thuật', 'Sách chuyên ngành'], use: 'Tìm lý thuyết và kết quả nghiên cứu đã công bố.', tone: 'yellow' },
  { term: 'Institutional Sources', vi: 'Nguồn từ tổ chức', items: ['Báo cáo của tổ chức', 'Số liệu thống kê', 'Tài liệu của cơ quan nghiên cứu'], use: 'Tìm số liệu và bối cảnh ở quy mô lớn.', tone: 'sky' },
  { term: 'General Sources', vi: 'Nguồn phổ thông', items: ['Báo chí', 'Trang web', 'Bài viết phổ thông'], use: 'Tìm hiểu bối cảnh, sự kiện và nhiều góc nhìn.', tone: 'coral' },
] as const;

/** The four things that make a source credible. The case study opens them one at a time, on two pages at once. */
export const credibility = [
  { id: 'author', name: 'Author', vi: 'tác giả', ask: 'Ai viết? Có chuyên môn không?', shiny: 'Không ghi tên ai. Chỉ có “Đội ngũ của chúng tôi”.', plain: 'Cô Đỗ Lan Chi, giáo viên Sinh học. Có địa chỉ email của trường.' },
  { id: 'evidence', name: 'Evidence', vi: 'bằng chứng', ask: 'Có số liệu và dẫn chứng không?', shiny: '“Các nhà khoa học đã chứng minh.” Không nói nhà khoa học nào.', plain: 'Bảng kết quả khảo sát 86 học sinh, kèm mẫu phiếu hỏi.' },
  { id: 'publication', name: 'Publication', vi: 'đơn vị xuất bản', ask: 'Ai xuất bản? Có uy tín không?', shiny: 'Trang của một cửa hàng bán đèn ngủ.', plain: 'Kỷ yếu nghiên cứu của một trường THPT.' },
  { id: 'bias', name: 'Bias', vi: 'thiên kiến', ask: 'Người viết có lợi ích gì không?', shiny: 'Cuối bài có nút “Mua ngay”.', plain: 'Ghi rõ điểm yếu: chỉ hỏi học sinh một trường.' },
] as const;
export type Credibility = (typeof credibility)[number]['id'];

/** Hard words of the practice that are not ideas of the lesson themselves. */
export const words: Word[] = [
  { term: 'Peer review', vi: 'bình duyệt', meaning: 'Người cùng ngành đọc và kiểm tra bài trước khi bài được đăng.' },
  { term: 'Sample', vi: 'mẫu', meaning: 'Nhóm người tham gia khảo sát trong số những người bạn muốn tìm hiểu.' },
  { term: 'Statistics', vi: 'số liệu thống kê', meaning: 'Số liệu tóm tắt dữ liệu, chẳng hạn như tỷ lệ học sinh ngủ đủ giấc.' },
  { term: 'Bias', vi: 'thiên kiến', meaning: 'Nghiêng về một phía, vì lợi ích hoặc vì đã tin sẵn.' },
];

export const rubric: Rubric<SourceCriterion> = {
  inspection: {
    name: 'Source Inspection',
    meaning: 'Soi kỹ từng nguồn',
    levels: {
      1: 'Mình chấm theo cảm giác hoặc theo vẻ ngoài của nguồn.',
      2: 'Mình có xem vài manh mối, nhưng bỏ qua một số tiêu chí.',
      3: 'Mình soi đủ năm tiêu chí ở cả hai nguồn.',
      4: 'Mình soi đủ năm tiêu chí, và thấy được cả điểm yếu của nguồn mình chọn.',
    },
  },
  'use-of-evidence': {
    name: 'Use of Evidence',
    meaning: 'Dùng chi tiết để giải thích',
    levels: {
      1: 'Lời giải thích chỉ nói “đáng tin” hoặc “không đáng tin”.',
      2: 'Lời giải thích nêu một tiêu chí, nhưng chưa chỉ ra chi tiết nào trong nguồn.',
      3: 'Lời giải thích dùng một chi tiết thật từ mỗi nguồn.',
      4: 'Lời giải thích dùng chi tiết từ mỗi nguồn và nói vì sao chi tiết đó quan trọng.',
    },
  },
  'justified-choice': {
    name: 'Justified Choice',
    meaning: 'Lựa chọn có lý do',
    levels: {
      1: 'Mình chọn một nguồn nhưng chưa nói được lý do.',
      2: 'Mình có lý do chọn nguồn này, nhưng chưa giải thích được nguồn này giúp trả lời Research Question thế nào.',
      3: 'Mình giải thích được vì sao nguồn này phù hợp với Research Question hơn.',
      4: 'Mình giải thích được vì sao mình chọn nguồn này, nguồn còn thiếu thông tin gì và mình sẽ tìm thông tin đó ở đâu.',
    },
  },
};
