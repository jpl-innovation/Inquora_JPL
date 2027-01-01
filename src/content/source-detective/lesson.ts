import type { Rubric, SourceCriterion } from '../../lib/types.ts';
import type { Word } from '../lesson-type.ts';

// From the team's lesson "Finding and evaluating research sources", in shorter sentences.

export const goals = [
  'Phân biệt ba nhóm nguồn tài liệu thường gặp: nguồn học thuật, nguồn từ tổ chức và nguồn phổ thông',
  'Nhận diện các yếu tố ảnh hưởng đến độ tin cậy của một nguồn tài liệu',
  'Vận dụng CRAAP Test để đánh giá, so sánh hai nguồn và lựa chọn nguồn phù hợp với câu hỏi nghiên cứu',
];

/** The four things that make a source credible. The reading shows them on two pages side by side. */
export const credibility = [
  { id: 'author', name: 'Author', vi: 'tác giả', ask: 'Ai viết? Có chuyên môn không?', shiny: 'Không ghi tên ai. Chỉ có “Đội ngũ của chúng tôi”.', plain: 'Cô Đỗ Lan Chi, giáo viên Sinh học. Có địa chỉ email của trường.' },
  { id: 'evidence', name: 'Evidence', vi: 'bằng chứng', ask: 'Có số liệu và dẫn chứng không?', shiny: '“Các nhà khoa học đã chứng minh.” Không nói nhà khoa học nào, cũng không dẫn nghiên cứu hoặc dữ liệu cụ thể để bạn kiểm tra.', plain: 'Có kết quả khảo sát 86 học sinh, ghi rõ thời điểm khảo sát và kèm mẫu phiếu hỏi.' },
  { id: 'publication', name: 'Publisher', vi: 'đơn vị xuất bản', ask: 'Ai xuất bản? Có uy tín không?', shiny: 'Trang của một cửa hàng bán đèn ngủ.', plain: 'Kỷ yếu nghiên cứu của một trường THPT.' },
  { id: 'bias', name: 'Bias', vi: 'thiên kiến', ask: 'Người viết có lợi ích gì không?', shiny: 'Cuối bài có nút “Mua ngay”. Trang này có mục đích thương mại và có thể được lợi khi thuyết phục bạn mua đèn.', plain: 'Không bán gì. Ghi rõ giới hạn của khảo sát: dữ liệu chỉ được thu thập từ học sinh một trường, nên chưa thể đại diện cho toàn bộ học sinh THPT.' },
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
  inspection: { name: 'Đánh giá từng nguồn', meaning: 'Bạn đã xem đủ các tiêu chí chưa?', levels: { 1: 'Đánh giá theo cảm giác hoặc theo hình thức của nguồn.', 2: 'Có xem xét một số chi tiết nhưng bỏ qua vài tiêu chí.', 3: 'Đánh giá đủ năm tiêu chí ở cả hai nguồn.', 4: 'Đánh giá đủ năm tiêu chí và chỉ ra được cả điểm yếu của nguồn đã chọn.' } },
  'use-of-evidence': { name: 'Sử dụng chi tiết làm bằng chứng', meaning: 'Lời giải thích có dựa vào chi tiết trong nguồn không?', levels: { 1: 'Lời giải thích chỉ nói “đáng tin” hoặc “không đáng tin”.', 2: 'Lời giải thích nêu một tiêu chí, nhưng chưa chỉ ra chi tiết nào trong nguồn.', 3: 'Lời giải thích dùng một chi tiết cụ thể từ mỗi nguồn.', 4: 'Lời giải thích dùng chi tiết từ mỗi nguồn và nêu vì sao chi tiết đó quan trọng.' } },
  'justified-choice': { name: 'Lý do lựa chọn', meaning: 'Lựa chọn có được giải thích rõ không?', levels: { 1: 'Đã chọn một nguồn nhưng chưa nêu được lý do.', 2: 'Có lý do lựa chọn nhưng chưa giải thích nguồn này giúp trả lời câu hỏi nghiên cứu như thế nào.', 3: 'Giải thích được vì sao nguồn này phù hợp với câu hỏi nghiên cứu hơn.', 4: 'Giải thích rõ lý do lựa chọn, nêu thông tin còn thiếu và nơi sẽ tìm thông tin đó.' } },
};
