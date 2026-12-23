import type { Milestone } from '../lib/types.ts';

export const milestones: Milestone[] = [
  {
    slug: 'question-builder',
    title: 'The Question Builder',
    skill: 'Nhận diện vấn đề, thu hẹp chủ đề và xây dựng câu hỏi nghiên cứu rõ ràng.',
    exercise: 'Topic Narrowing Tree',
    status: 'available',
  },
  {
    slug: 'source-detective',
    title: 'The Source Detective',
    skill: 'Tìm kiếm, đánh giá độ tin cậy và mức độ liên quan của nguồn thông tin.',
    exercise: 'Interactive Evaluation Table',
    status: 'coming-soon',
  },
  {
    slug: 'evidence-challenge',
    title: 'The Evidence Challenge',
    skill: 'Phân biệt luận điểm và bằng chứng, dùng dữ liệu để đưa ra nhận định có cơ sở.',
    exercise: 'Claim & Evidence Workspace',
    status: 'coming-soon',
  },
  {
    slug: 'citation-clinic',
    title: 'The Citation Clinic',
    skill: 'Trích dẫn nguồn, diễn giải thông tin và sử dụng tài liệu một cách có đạo đức.',
    exercise: 'Citation Builder',
    status: 'coming-soon',
  },
  {
    slug: 'knowledge-brief',
    title: 'The Knowledge Brief',
    skill: 'Tổng hợp thông tin từ nhiều nguồn và truyền đạt kiến thức một cách mạch lạc.',
    exercise: 'Knowledge Brief Editor',
    status: 'coming-soon',
  },
];

export const stageTwo = [
  { title: 'Research Report', skill: 'Đọc hiểu một báo cáo thật, rồi tự làm và viết báo cáo của bạn.' },
  { title: 'Research Poster', skill: 'Chọn kết quả chính, thiết kế poster và tập trình bày.' },
];
