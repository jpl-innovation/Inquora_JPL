import type { PathSlug } from '../../lib/types.ts';
import type { Kind, Word } from '../lesson-type.ts';

/** Hard words of each pathway. */
export const words: Record<PathSlug, Word[]> = {
  'research-report': [
    { term: 'Introduction', vi: 'mở đầu', meaning: 'Nói vấn đề là gì và vì sao đáng tìm hiểu.' },
    { term: 'Literature Review', vi: 'tổng quan tài liệu', meaning: 'Điều người khác đã tìm thấy, và điều còn thiếu.' },
    { term: 'Research gap', vi: 'khoảng trống', meaning: 'Câu hỏi các nghiên cứu trước chưa trả lời đầy đủ, có thể vì họ chưa khảo sát nhóm người bạn muốn tìm hiểu.' },
    { term: 'Methodology', vi: 'phương pháp', meaning: 'Bạn đã làm gì, với ai, theo thứ tự nào.' },
    { term: 'Results', vi: 'kết quả', meaning: 'Điều dữ liệu cho thấy, chưa giải thích.' },
    { term: 'Discussion', vi: 'bàn luận', meaning: 'Kết quả có ý nghĩa gì và có thể áp dụng cho những nhóm nào.' },
    { term: 'Consent', vi: 'sự đồng ý', meaning: 'Người tham gia biết mục đích, đồng ý, và được dừng lại bất cứ lúc nào.' },
    { term: 'Limitation', vi: 'hạn chế', meaning: 'Điều nghiên cứu chưa làm được, hoặc chưa trả lời được.' },
  ],
  'research-poster': [
    { term: 'Key finding', vi: 'ý chính', meaning: 'Điều quan trọng nhất bạn tìm thấy, nói trong một câu.' },
    { term: 'Scatter plot', vi: 'biểu đồ chấm', meaning: 'Mỗi chấm biểu diễn hai giá trị của cùng một người. Dùng để xem hai biến số có liên hệ với nhau không.' },
    { term: 'Bar chart', vi: 'biểu đồ cột', meaning: 'Mỗi cột là một nhóm. Dùng khi so sánh các nhóm.' },
    { term: 'Axis', vi: 'trục', meaning: 'Đường ngang và đường dọc của biểu đồ, luôn cần có tên.' },
    { term: 'Layout', vi: 'bố cục', meaning: 'Cách xếp các phần trên poster.' },
    { term: 'Q&A', vi: 'hỏi đáp', meaning: 'Phần người nghe đặt câu hỏi cho bạn.' },
  ],
};

export const methods: (Kind & { fits: string })[] = [
  { id: 'survey', name: 'Survey', vi: 'khảo sát', meaning: 'Hỏi nhiều người cùng một bộ câu hỏi.', fits: 'Hợp khi bạn muốn biết điều gì phổ biến đến đâu, hoặc hai điều có đi cùng nhau không.' },
  { id: 'interview', name: 'Interview', vi: 'phỏng vấn', meaning: 'Nói chuyện kỹ với vài người.', fits: 'Hợp khi bạn muốn hiểu vì sao người ta nghĩ hoặc làm như vậy.' },
  { id: 'experiment', name: 'Experiment', vi: 'thí nghiệm', meaning: 'Thay đổi một điều, giữ nguyên những điều khác.', fits: 'Hợp khi bạn muốn biết điều này có gây ra điều kia không.' },
  { id: 'observation', name: 'Observation', vi: 'quan sát', meaning: 'Nhìn và ghi lại điều đang diễn ra.', fits: 'Hợp khi bạn muốn biết người ta làm gì, không phải họ nói mình làm gì.' },
];

/** What listeners and judges often ask. INQUORA's own list; the team can add the ones their judges really asked. */
export const judgeQuestions: { id: string; part: string; en: string; vi: string; good: string[]; from: string[] }[] = [
  { id: 'why', part: 'Câu hỏi', en: 'Why does this question matter?', vi: 'Vì sao câu hỏi này đáng tìm hiểu?', good: ['Nói ai cần câu trả lời', 'Nêu một chuyện có thật khiến bạn tò mò'], from: ['problem', 'question'] },
  { id: 'new', part: 'Tài liệu', en: 'What does your study add to what we already know?', vi: 'Nghiên cứu của bạn thêm được điều gì mới?', good: ['Nhắc tới một tài liệu đã đọc', 'Nêu rõ Research Gap mà nghiên cứu của bạn muốn giải quyết'], from: ['gap'] },
  { id: 'method', part: 'Phương pháp', en: 'Why did you choose this research method?', vi: 'Vì sao bạn chọn phương pháp này?', good: ['Nối phương pháp với câu hỏi', 'So với một cách khác bạn đã cân nhắc'], from: ['question', 'tool'] },
  { id: 'who', part: 'Phương pháp', en: 'How did you choose your participants?', vi: 'Bạn chọn người tham gia như thế nào?', good: ['Nói số người và cách chọn', 'Nói nhóm nào chưa được hỏi tới'], from: ['who'] },
  { id: 'ethics', part: 'Phương pháp', en: 'How did you protect the people who took part?', vi: 'Bạn đã bảo vệ người tham gia ra sao?', good: ['Họ biết mục đích và đã đồng ý', 'Không ai bị nhận ra trong bài'], from: ['ethics'] },
  { id: 'surprise', part: 'Dữ liệu', en: 'What surprised you in your data?', vi: 'Điều gì trong dữ liệu làm bạn bất ngờ?', good: ['Chỉ vào một điểm trên biểu đồ', 'Nói bạn nghĩ vì sao nó khác'], from: ['reading'] },
  { id: 'cause', part: 'Kết luận', en: 'Does your study prove that one thing causes the other?', vi: 'Nghiên cứu của bạn có chứng minh điều này gây ra điều kia không?', good: ['Phân biệt tương quan với quan hệ nhân quả', 'Nêu một cách giải thích khác'], from: ['r:discussion', 'reading'] },
  { id: 'limits', part: 'Kết luận', en: 'What are the limitations of your study?', vi: 'Nghiên cứu của bạn có những hạn chế nào?', good: ['Nêu hạn chế thật, không nói “không có”', 'Nói hạn chế đó ảnh hưởng tới kết luận ra sao'], from: ['r:discussion', 'who'] },
  { id: 'next', part: 'Kết luận', en: 'What would you do differently next time?', vi: 'Nếu làm lại, bạn sẽ làm khác đi điều gì?', good: ['Một thay đổi cụ thể', 'Thay đổi đó giúp trả lời rõ hơn điều gì'], from: ['r:conclusion'] },
  { id: 'use', part: 'Kết luận', en: 'Who can use your findings, and how?', vi: 'Ai dùng được kết quả này, và dùng thế nào?', good: ['Một người hoặc một nhóm cụ thể', 'Một việc họ làm được ngay'], from: ['r:conclusion', 'problem'] },
];
