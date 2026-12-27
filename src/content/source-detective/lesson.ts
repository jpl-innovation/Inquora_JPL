import type { Rubric, SourceCriterion } from '../../lib/types.ts';
import type { Word } from '../lesson-type.ts';

// From the team's lesson "Finding and evaluating research sources", in shorter sentences.

export const goals = [
  'phân biệt ba nhóm nguồn: academic, institutional và general',
  'nhận ra điều gì làm một nguồn đáng tin',
  'dùng CRAAP Test để so sánh hai nguồn và chọn một',
];

export const video = {
  recorded: null as string | null, // the address of the video once it exists
  transcript: [
    'Chào bạn. Bạn đã có một câu hỏi nghiên cứu. Giờ bạn cần tìm nguồn: những tài liệu cho bạn thông tin và số liệu.',
    'Có ba nhóm nguồn. Academic sources là bài báo khoa học và sách chuyên ngành. Institutional sources là báo cáo và số liệu của các tổ chức. General sources là báo chí và trang web.',
    'Không có nhóm nào luôn đúng, và cũng không có nhóm nào vô dụng. Một bài báo giúp bạn hiểu bối cảnh, nhưng thường chưa đủ để làm bằng chứng.',
    'Vậy làm sao chọn? Hãy làm như thám tử: đừng nhìn vẻ ngoài, hãy tìm manh mối. Ai viết? Khi nào? Bằng chứng ở đâu? Viết để làm gì?',
    'CRAAP Test gom các manh mối đó thành năm chữ cái: Currency, Relevance, Authority, Accuracy và Purpose.',
    'CRAAP Test không phải công thức tính ra đúng hay sai. Nó giúp bạn giải thích vì sao mình chọn nguồn này và cẩn thận với nguồn kia.',
    'Ở bước Simulation, bạn sẽ soi hai nguồn, chấm từng tiêu chí, rồi chọn một nguồn cho câu hỏi nghiên cứu.',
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
  { term: 'General Sources', vi: 'Nguồn phổ thông', items: ['Báo chí', 'Trang web', 'Bài viết cho mọi người'], use: 'Tìm hiểu bối cảnh, sự kiện và nhiều góc nhìn.', tone: 'coral' },
] as const;

/** The four things that make a source credible. The case study opens them one at a time, on two pages at once. */
export const credibility = [
  { id: 'author', name: 'Author', vi: 'tác giả', ask: 'Ai viết? Có chuyên môn không?', shiny: 'Không ghi tên ai. Chỉ có “Đội ngũ của chúng tôi”.', plain: 'Cô Đỗ Lan Chi, giáo viên Sinh học. Có địa chỉ email của trường.' },
  { id: 'evidence', name: 'Evidence', vi: 'bằng chứng', ask: 'Có số liệu và dẫn chứng không?', shiny: '“Các nhà khoa học đã chứng minh.” Không nói nhà khoa học nào.', plain: 'Bảng kết quả hỏi 86 học sinh, kèm mẫu phiếu hỏi.' },
  { id: 'publication', name: 'Publication', vi: 'đơn vị xuất bản', ask: 'Ai xuất bản? Có uy tín không?', shiny: 'Trang của một cửa hàng bán đèn ngủ.', plain: 'Kỷ yếu nghiên cứu của một trường THPT.' },
  { id: 'bias', name: 'Bias', vi: 'thiên kiến', ask: 'Người viết có lợi ích gì không?', shiny: 'Cuối bài có nút “Mua ngay”.', plain: 'Ghi rõ điểm yếu: chỉ hỏi học sinh một trường.' },
] as const;
export type Credibility = (typeof credibility)[number]['id'];

/** Hard words of the practice that are not ideas of the lesson themselves. */
export const words: Word[] = [
  { term: 'Peer review', vi: 'bình duyệt', meaning: 'Người cùng ngành đọc và kiểm tra bài trước khi bài được đăng.' },
  { term: 'Sample', vi: 'mẫu', meaning: 'Nhóm người thật sự được hỏi, trong tất cả những người bạn muốn nói tới.' },
  { term: 'Statistics', vi: 'số liệu thống kê', meaning: 'Con số được thu thập và tính toán từ nhiều người.' },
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
      2: 'Mình có lý do, nhưng chưa nối nó với câu hỏi nghiên cứu.',
      3: 'Mình nói được vì sao nguồn này hợp với câu hỏi nghiên cứu hơn.',
      4: 'Mình nói được vì sao, nguồn này còn thiếu gì, và sẽ bù chỗ thiếu bằng cách nào.',
    },
  },
};
