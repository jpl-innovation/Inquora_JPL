import type { PathSlug } from '../../lib/types.ts';
import type { Kind, Word } from '../lesson-type.ts';

/** Hard words of each pathway. */
export const words: Record<PathSlug, Word[]> = {
  'research-report': [
    { term: 'Introduction', vi: 'giới thiệu', meaning: 'Nói vấn đề là gì và vì sao đáng tìm hiểu.' },
    { term: 'Literature Review', vi: 'tổng quan tài liệu', meaning: 'Điều người khác đã tìm thấy, và điều còn thiếu.' },
    { term: 'Research gap', vi: 'khoảng trống nghiên cứu', meaning: 'Câu hỏi các nghiên cứu trước chưa trả lời đầy đủ, có thể vì chưa ai khảo sát nhóm người bạn muốn tìm hiểu.' },
    { term: 'Methodology', vi: 'phương pháp nghiên cứu', meaning: 'Bạn đã làm gì, với ai, theo thứ tự nào.' },
    { term: 'Results', vi: 'kết quả', meaning: 'Điều dữ liệu cho thấy, chưa giải thích.' },
    { term: 'Discussion', vi: 'thảo luận', meaning: 'Kết quả có ý nghĩa gì và có thể áp dụng cho những nhóm nào.' },
    { term: 'Consent', vi: 'sự đồng ý', meaning: 'Người tham gia biết mục đích, đồng ý, và được dừng lại bất cứ lúc nào.' },
    { term: 'Limitation', vi: 'giới hạn', meaning: 'Điểm yếu hoặc phạm vi của nghiên cứu khiến kết quả cần được hiểu thận trọng, ví dụ mẫu nhỏ.' },
  ],
  'research-poster': [
    { term: 'Key finding', vi: 'phát hiện chính', meaning: 'Điều quan trọng nhất bạn tìm thấy, nói trong một câu.' },
    { term: 'Scatter plot', vi: 'biểu đồ phân tán', meaning: 'Mỗi chấm biểu diễn hai giá trị của cùng một người (hoặc một lần đo). Dùng để xem hai biến số có liên hệ với nhau không.' },
    { term: 'Bar chart', vi: 'biểu đồ cột', meaning: 'Mỗi cột là một nhóm. Dùng khi so sánh các nhóm.' },
    { term: 'Axis', vi: 'trục', meaning: 'Đường ngang và đường dọc của biểu đồ, luôn cần có tên.' },
    { term: 'Layout', vi: 'bố cục', meaning: 'Cách xếp các phần trên poster.' },
    { term: 'Q&A', vi: 'hỏi đáp', meaning: 'Phần người nghe đặt câu hỏi cho bạn.' },
  ],
};

export const methods: (Kind & { fits: string })[] = [
  { id: 'survey', name: 'Survey', vi: 'khảo sát bằng bảng hỏi', meaning: 'Thu thập dữ liệu trên diện rộng thông qua một bộ câu hỏi chuẩn hóa.', fits: 'Phù hợp khi muốn đo mức độ phổ biến của một hiện tượng, hoặc xác định mối tương quan giữa hai yếu tố.' },
  { id: 'interview', name: 'Interview', vi: 'phỏng vấn sâu', meaning: 'Trao đổi chuyên sâu với một số lượng đối tượng nhất định.', fits: 'Phù hợp khi muốn tìm hiểu lý do, quan điểm và động cơ đằng sau hành vi của đối tượng.' },
  { id: 'experiment', name: 'Experiment', vi: 'thực nghiệm', meaning: 'Người nghiên cứu chủ động thay đổi một yếu tố (biến độc lập), giữ nguyên các điều kiện khác rồi so sánh kết quả.', fits: 'Phù hợp khi muốn kiểm chứng mối quan hệ nhân quả giữa các yếu tố.' },
  { id: 'observation', name: 'Observation', vi: 'quan sát khoa học', meaning: 'Theo dõi và ghi chép có hệ thống các hành vi, sự kiện đang diễn ra thực tế.', fits: 'Phù hợp khi muốn ghi nhận hành vi thực tế của đối tượng thay vì chỉ dựa trên lời tự thuật.' },
];

/** What listeners and judges often ask. INQUORA's own list; the team can add the ones their judges really asked. */
export const judgeQuestions: { id: string; part: string; en: string; vi: string; good: string[]; from: string[] }[] = [
  { id: 'why', part: 'Ý nghĩa', en: 'Why does this question matter?', vi: 'Vì sao câu hỏi này đáng tìm hiểu?', good: ['Nêu rõ ai cần câu trả lời', 'Nêu bối cảnh thực tế dẫn đến câu hỏi'], from: ['problem', 'question'] },
  { id: 'new', part: 'Ý nghĩa', en: 'What does your study add to what we already know?', vi: 'Nghiên cứu của bạn thêm được điều gì mới?', good: ['Nhắc tới một tài liệu đã đọc', 'Nêu rõ khoảng trống nghiên cứu mà nghiên cứu của bạn muốn giải quyết'], from: ['gap'] },
  { id: 'method', part: 'Phương pháp', en: 'Why did you choose this research method?', vi: 'Vì sao bạn chọn phương pháp này?', good: ['Nối phương pháp với câu hỏi', 'So với một cách khác bạn đã cân nhắc'], from: ['question', 'tool'] },
  { id: 'who', part: 'Phương pháp', en: 'How did you choose your participants?', vi: 'Bạn chọn người tham gia như thế nào?', good: ['Nêu cỡ mẫu và cách chọn mẫu', 'Nêu nhóm nào chưa được khảo sát'], from: ['who'] },
  { id: 'ethics', part: 'Phương pháp', en: 'How did you protect the people who took part?', vi: 'Bạn đã bảo vệ người tham gia ra sao?', good: ['Họ biết mục đích và đã đồng ý', 'Không ai bị nhận ra trong bài'], from: ['ethics'] },
  { id: 'surprise', part: 'Kết quả và diễn giải', en: 'What surprised you in your data?', vi: 'Điều gì trong dữ liệu làm bạn bất ngờ?', good: ['Chỉ vào một điểm trên biểu đồ', 'Giải thích vì sao điểm đó khác biệt'], from: ['reading'] },
  { id: 'cause', part: 'Kết quả và diễn giải', en: 'Does your study prove that one thing causes the other?', vi: 'Nghiên cứu của bạn có chứng minh điều này gây ra điều kia không?', good: ['Phân biệt tương quan với quan hệ nhân quả', 'Nêu một cách giải thích khác'], from: ['r:discussion', 'reading'] },
  { id: 'limits', part: 'Giới hạn và hướng tiếp theo', en: 'What are the limitations of your study?', vi: 'Nghiên cứu của bạn có những giới hạn nào?', good: ['Nêu giới hạn cụ thể, không trả lời “không có”', 'Giải thích giới hạn đó ảnh hưởng đến kết luận như thế nào'], from: ['r:discussion', 'who'] },
  { id: 'next', part: 'Giới hạn và hướng tiếp theo', en: 'What would you do differently next time?', vi: 'Nếu làm lại, bạn sẽ làm khác đi điều gì?', good: ['Một thay đổi cụ thể', 'Thay đổi đó giúp trả lời rõ hơn điều gì'], from: ['r:conclusion'] },
  { id: 'use', part: 'Ý nghĩa', en: 'Who can use your findings, and how?', vi: 'Ai dùng được kết quả này, và dùng thế nào?', good: ['Một người hoặc một nhóm cụ thể', 'Một ứng dụng cụ thể từ kết quả'], from: ['r:conclusion', 'problem'] },
];
