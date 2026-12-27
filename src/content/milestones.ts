import type { Milestone } from '../lib/types.ts';

export const milestones: Milestone[] = [
  {
    slug: 'question-builder',
    title: 'The Question Builder',
    skill: 'Xác định vấn đề, thu hẹp chủ đề và đặt Research Question (câu hỏi nghiên cứu) rõ ràng.',
    exercise: 'Topic Narrowing Tree',
  },
  {
    slug: 'source-detective',
    title: 'The Source Detective',
    skill: 'Tìm nguồn tài liệu và đánh giá xem từng nguồn có đáng tin cậy và liên quan đến câu hỏi nghiên cứu hay không.',
    exercise: 'Interactive Evaluation Table',
  },
  {
    slug: 'evidence-challenge',
    title: 'The Evidence Challenge',
    skill: 'Phân biệt Claim (nhận định) với Evidence (bằng chứng) và dùng dữ liệu để đưa ra kết luận có cơ sở.',
    exercise: 'Claim & Evidence Workspace',
  },
  {
    slug: 'citation-clinic',
    title: 'The Citation Clinic',
    skill: 'Trích dẫn nguồn, diễn giải thông tin và tuân thủ các nguyên tắc đạo đức khi sử dụng tài liệu.',
    exercise: 'Citation Builder',
  },
  {
    slug: 'knowledge-brief',
    title: 'The Knowledge Brief',
    skill: 'Tổng hợp thông tin từ nhiều nguồn rồi trình bày rõ ràng, mạch lạc.',
    exercise: 'Knowledge Brief Editor',
  },
];

export const stageTwo: Milestone[] = [
  {
    slug: 'research-report',
    title: 'Research Report',
    skill: 'Đọc một báo cáo mẫu, rồi tự làm nghiên cứu và viết báo cáo của bạn.',
    exercise: 'Research Report Builder',
  },
  {
    slug: 'research-poster',
    title: 'Research Poster',
    skill: 'Chọn các phát hiện chính, thiết kế poster và tập trả lời câu hỏi.',
    exercise: 'Poster Design Studio',
  },
];
