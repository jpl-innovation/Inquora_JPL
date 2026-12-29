import type { Rubric, SourceCriterion } from '../../lib/types.ts';
import type { Word } from '../lesson-type.ts';

// From the team's lesson "Finding and evaluating research sources", in shorter sentences.

export const goals = [
  'phân biệt ba nhóm nguồn: academic, institutional và general',
  'nhận ra điều gì làm một nguồn đáng tin',
  'dùng CRAAP Test để so sánh hai nguồn và chọn một nguồn phù hợp với câu hỏi nghiên cứu',
];

/** The four things that make a source credible. The reading shows them on two pages side by side. */
export const credibility = [
  { id: 'author', name: 'Author', vi: 'tác giả', ask: 'Ai viết? Có chuyên môn không?', shiny: 'Không ghi tên ai. Chỉ có “Đội ngũ của chúng tôi”.', plain: 'Cô Đỗ Lan Chi, giáo viên Sinh học. Có địa chỉ email của trường.' },
  { id: 'evidence', name: 'Evidence', vi: 'bằng chứng', ask: 'Có số liệu và dẫn chứng không?', shiny: '“Các nhà khoa học đã chứng minh.” Không nói nhà khoa học nào.', plain: 'Bảng kết quả khảo sát 86 học sinh, kèm mẫu phiếu hỏi.' },
  { id: 'publication', name: 'Publisher', vi: 'đơn vị xuất bản', ask: 'Ai xuất bản? Có uy tín không?', shiny: 'Trang của một cửa hàng bán đèn ngủ.', plain: 'Kỷ yếu nghiên cứu của một trường THPT.' },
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
