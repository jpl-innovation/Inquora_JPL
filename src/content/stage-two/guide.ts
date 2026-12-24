import type { PosterStep, ReportStep } from '../../lib/types.ts';
import type { Kind } from '../lesson-type.ts';

/** What each step teaches, before the student does it with their own project. */
export const guide: Record<ReportStep | PosterStep, { milestone: string; title: string; lead: string; learn: string[]; criterion?: string }> = {
  'read-report': { milestone: 'The Research Report Explorer', title: 'Đọc một báo cáo mẫu', lead: 'Trước khi viết báo cáo, hãy xem một báo cáo gồm những phần nào và mỗi phần làm việc gì.', learn: ['Báo cáo có sáu phần, mỗi phần trả lời một câu hỏi khác nhau.', 'Results nói thấy gì. Discussion nói điều đó có nghĩa gì.', 'Một báo cáo tốt nói rõ cả hạn chế của mình.'] },
  ask: { milestone: 'The Research Question Lab', title: 'Câu hỏi của dự án', lead: 'Cả dự án đi theo câu hỏi này. Hãy chọn một câu hỏi bạn thật sự làm được trong vài tuần.', learn: ['Đi từ chủ đề, tới vấn đề, rồi mới tới câu hỏi.', 'Hỏi về người bạn gặp được: lớp bạn, trường bạn.', 'Nếu cần nhiều tháng hoặc nhiều tiền, hãy thu hẹp lại.'], criterion: 'question' },
  literature: { milestone: 'The Literature Review Studio', title: 'Người khác đã biết gì?', lead: 'Ghi mỗi nghiên cứu vào một hàng. Đặt cạnh nhau, bạn sẽ thấy điều đã có và điều còn thiếu.', learn: ['Ghi cùng một loại thông tin cho mọi nghiên cứu thì mới so sánh được.', 'Đọc theo cột, đừng chỉ đọc theo hàng.', 'Research gap là điều chưa ai trả lời, hoặc chưa ai hỏi nhóm người của bạn.'], criterion: 'literature' },
  method: { milestone: 'The Methodology Designer', title: 'Bạn sẽ làm thế nào?', lead: 'Chọn cách làm hợp với câu hỏi, rồi viết đủ rõ để một bạn khác làm lại được.', learn: ['Câu hỏi quyết định phương pháp, không phải ngược lại.', 'Thử phiếu hỏi với hai ba bạn trước khi gửi cho mọi người.', 'Người tham gia cần biết mục đích, được đồng ý, và được dừng lại.'], criterion: 'method' },
  data: { milestone: 'The Data Analysis Lab', title: 'Dữ liệu cho bạn thấy gì?', lead: 'Nhập số liệu, xem biểu đồ, rồi mô tả bằng lời điều bạn thấy.', learn: ['Nhìn biểu đồ trước, rồi mới nhìn con số.', 'Số trung bình có thể che mất những người khác biệt.', 'Đi cùng nhau chưa phải là gây ra nhau.'], criterion: 'data' },
  write: { milestone: 'The Research Report Builder', title: 'Viết báo cáo', lead: 'Những gì bạn đã làm ở các bước trước có thể đưa thẳng vào đây. Việc còn lại là viết cho liền mạch.', learn: ['Viết Methodology và Results trước, vì bạn đã có sẵn.', 'Viết Discussion và Conclusion sau cùng.', 'Mỗi phần chỉ làm một việc. Nếu lạc sang việc khác, hãy chuyển câu đó đi.'], criterion: 'report' },
  'read-poster': { milestone: 'The Poster Explorer', title: 'Đọc một poster mẫu', lead: 'Người xem đứng trước poster rất ngắn. Hãy xem một poster dùng khoảng thời gian đó thế nào.', learn: ['Poster không phải là báo cáo thu nhỏ.', 'Kết quả chiếm chỗ lớn nhất.', 'Chữ ít, để người xem còn hỏi bạn.'] },
  findings: { milestone: 'The Key Findings Selector', title: 'Chọn điều quan trọng nhất', lead: 'Chọn tối đa ba ý từ báo cáo, xếp ý mạnh nhất lên đầu, rồi viết lại cho ngắn.', learn: ['Ý nào trả lời thẳng câu hỏi nghiên cứu thì giữ.', 'Ý nào phải giải thích dài mới hiểu thì bỏ.', 'Kèm con số nếu có.'], criterion: 'findings' },
  chart: { milestone: 'The Data Visualisation Studio', title: 'Một biểu đồ, một ý', lead: 'Chọn loại biểu đồ hợp với dữ liệu, rồi đặt tiêu đề nói thẳng điều người xem cần thấy.', learn: ['Hai cột số: biểu đồ chấm. So sánh các nhóm: biểu đồ cột.', 'Cột luôn bắt đầu từ 0, nếu không sẽ làm khác biệt trông lớn hơn thật.', 'Tiêu đề nên là điều thấy được, không chỉ là tên hai trục.'], criterion: 'chart' },
  design: { milestone: 'The Poster Design Studio', title: 'Thiết kế poster', lead: 'Kéo các khối tới chỗ bạn muốn. Bạn cũng có thể dùng các nút trên mỗi khối.', learn: ['Mắt đi từ trái sang phải, từ trên xuống dưới. Hãy xếp theo thứ tự đó.', 'Chỗ trống giúp mắt nghỉ, đừng lấp đầy.', 'Lùi lại ba mét. Còn đọc được tiêu đề không?'], criterion: 'design' },
  present: { milestone: 'The Research Presentation Arena', title: 'Trình bày và trả lời câu hỏi', lead: 'Đây là những câu người nghe hay hỏi. Hãy trả lời thành tiếng trước, rồi ghi lại ý chính.', learn: ['Nghe hết câu hỏi rồi mới trả lời.', 'Trả lời bằng chi tiết trong nghiên cứu của bạn.', 'Không biết thì nói không biết, và nói bạn sẽ tìm hiểu thế nào.'], criterion: 'present' },
};

export const methods: (Kind & { fits: string })[] = [
  { id: 'survey', name: 'Survey', vi: 'khảo sát', meaning: 'Hỏi nhiều người cùng một bộ câu hỏi.', fits: 'Hợp khi bạn muốn biết điều gì phổ biến đến đâu, hoặc hai điều có đi cùng nhau không.' },
  { id: 'interview', name: 'Interview', vi: 'phỏng vấn', meaning: 'Nói chuyện kỹ với vài người.', fits: 'Hợp khi bạn muốn hiểu vì sao người ta nghĩ hoặc làm như vậy.' },
  { id: 'experiment', name: 'Experiment', vi: 'thí nghiệm', meaning: 'Thay đổi một điều, giữ nguyên những điều khác.', fits: 'Hợp khi bạn muốn biết điều này có gây ra điều kia không.' },
  { id: 'observation', name: 'Observation', vi: 'quan sát', meaning: 'Nhìn và ghi lại điều đang diễn ra.', fits: 'Hợp khi bạn muốn biết người ta làm gì, không phải họ nói mình làm gì.' },
];
export const feasible: Kind[] = [
  { id: 'time', name: 'Thời gian', vi: '', meaning: 'Mình làm xong được trong thời gian mình có.' },
  { id: 'people', name: 'Người tham gia', vi: '', meaning: 'Mình gặp được đủ người cần hỏi.' },
  { id: 'measure', name: 'Đo được', vi: '', meaning: 'Mình biết sẽ đếm, đo hoặc hỏi điều gì.' },
  { id: 'safe', name: 'An toàn', vi: '', meaning: 'Không ai bị tổn thương hoặc bị lộ chuyện riêng.' },
];

/** What listeners and judges often ask. INQUORA's own list; the team can add the ones their judges really asked. */
export const judgeQuestions: { id: string; part: string; en: string; vi: string; good: string[]; from: string[] }[] = [
  { id: 'why', part: 'Câu hỏi', en: 'Why does this question matter?', vi: 'Vì sao câu hỏi này đáng tìm hiểu?', good: ['Nói ai cần câu trả lời', 'Nêu một chuyện có thật khiến bạn tò mò'], from: ['problem', 'question'] },
  { id: 'new', part: 'Tài liệu', en: 'What does your study add to what we already know?', vi: 'Nghiên cứu của bạn thêm được điều gì mới?', good: ['Nhắc tới một tài liệu đã đọc', 'Nói đúng research gap của bạn'], from: ['gap'] },
  { id: 'method', part: 'Phương pháp', en: 'Why did you choose this research method?', vi: 'Vì sao bạn chọn phương pháp này?', good: ['Nối phương pháp với câu hỏi', 'So với một cách khác bạn đã cân nhắc'], from: ['question', 'tool'] },
  { id: 'who', part: 'Phương pháp', en: 'How did you choose your participants?', vi: 'Bạn chọn người tham gia như thế nào?', good: ['Nói số người và cách chọn', 'Nói nhóm nào chưa được hỏi tới'], from: ['who'] },
  { id: 'ethics', part: 'Phương pháp', en: 'How did you protect the people who took part?', vi: 'Bạn đã bảo vệ người tham gia ra sao?', good: ['Họ biết mục đích và đã đồng ý', 'Không ai bị nhận ra trong bài'], from: ['ethics'] },
  { id: 'surprise', part: 'Dữ liệu', en: 'What surprised you in your data?', vi: 'Điều gì trong dữ liệu làm bạn bất ngờ?', good: ['Chỉ vào một điểm trên biểu đồ', 'Nói bạn nghĩ vì sao nó khác'], from: ['reading'] },
  { id: 'cause', part: 'Kết luận', en: 'Does your study prove that one thing causes the other?', vi: 'Nghiên cứu của bạn có chứng minh điều này gây ra điều kia không?', good: ['Phân biệt correlation với causation', 'Nêu một cách giải thích khác'], from: ['r:discussion', 'reading'] },
  { id: 'limits', part: 'Kết luận', en: 'What are the limitations of your study?', vi: 'Nghiên cứu của bạn có những hạn chế nào?', good: ['Nêu hạn chế thật, không nói “không có”', 'Nói hạn chế đó ảnh hưởng tới kết luận ra sao'], from: ['r:discussion', 'who'] },
  { id: 'next', part: 'Kết luận', en: 'What would you do differently next time?', vi: 'Nếu làm lại, bạn sẽ làm khác đi điều gì?', good: ['Một thay đổi cụ thể', 'Thay đổi đó giúp trả lời rõ hơn điều gì'], from: ['r:conclusion'] },
  { id: 'use', part: 'Kết luận', en: 'Who can use your findings, and how?', vi: 'Ai dùng được kết quả này, và dùng thế nào?', good: ['Một người hoặc một nhóm cụ thể', 'Một việc họ làm được ngay'], from: ['r:conclusion', 'problem'] },
];
