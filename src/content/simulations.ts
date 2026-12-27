import type { Tone } from '../components/art/cover.tsx';
import type { ArtName } from '../components/art/cover-art.tsx';
import type { MissionId } from '../lib/missions/ids.ts';
import type { StepId } from '../lib/types.ts';

export type Skill = 'question' | 'sources' | 'design' | 'evidence' | 'writing' | 'present';

/** The practice tools of the five lessons. Each opens on its own page, with data made up for practice. */
export const exercises = [
  { id: 'topic-tree', milestone: 1, tone: 'coral', art: 'tree', skills: ['question'] },
  { id: 'evaluation-table', milestone: 2, tone: 'sky', art: 'table', skills: ['sources'] },
  { id: 'evidence-workspace', milestone: 3, tone: 'yellow', art: 'evidence', skills: ['evidence'] },
  { id: 'citation-builder', milestone: 4, tone: 'ink', art: 'citation', skills: ['writing', 'sources'] },
  { id: 'brief-editor', milestone: 5, tone: 'coral', art: 'brief', skills: ['writing', 'sources'] },
] as const satisfies { id: string; milestone: number; tone: Tone; art: ArtName; skills: Skill[] }[];

/** The tools of Stage 2 work on the student's own project, so they open inside it. */
export const projectTools: { step: StepId; path: 'research-report' | 'research-poster'; name: string; text: string; skills: Skill[] }[] = [
  { step: 'read-report', path: 'research-report', name: 'Annotated Research Report Viewer', text: 'Xem từng phần của một báo cáo mẫu làm việc gì.', skills: ['writing', 'sources'] },
  { step: 'ask', path: 'research-report', name: 'Research Question Builder', text: 'Đi từ chủ đề, tới vấn đề, tới một câu hỏi làm được.', skills: ['question'] },
  { step: 'literature', path: 'research-report', name: 'Literature Matrix', text: 'Đặt các nghiên cứu cạnh nhau để tìm research gap.', skills: ['sources'] },
  { step: 'method', path: 'research-report', name: 'Research Design Canvas', text: 'Chọn phương pháp, người tham gia, công cụ và các bước.', skills: ['design'] },
  { step: 'data', path: 'research-report', name: 'Interactive Spreadsheet', text: 'Nhập số liệu, xem biểu đồ và đọc xu hướng.', skills: ['evidence'] },
  { step: 'write', path: 'research-report', name: 'Guided Report Editor', text: 'Viết báo cáo từ những gì bạn đã làm.', skills: ['writing'] },
  { step: 'read-poster', path: 'research-poster', name: 'Annotated Poster Viewer', text: 'Xem từng khu vực của một poster mẫu làm việc gì.', skills: ['present'] },
  { step: 'findings', path: 'research-poster', name: 'Key Findings Workspace', text: 'Chọn và xếp tối đa ba ý quan trọng nhất.', skills: ['present', 'evidence'] },
  { step: 'chart', path: 'research-poster', name: 'Chart Builder', text: 'Biến số liệu của bạn thành một biểu đồ dễ hiểu.', skills: ['present', 'evidence'] },
  { step: 'design', path: 'research-poster', name: 'Drag-and-drop Poster Editor', text: 'Kéo thả các khối thành một poster rồi in ra.', skills: ['present'] },
  { step: 'present', path: 'research-poster', name: 'Q&A Simulator', text: 'Tập trả lời những câu người nghe hay hỏi.', skills: ['present'] },
];

/** What each mission practises, for the search. */
export const missionSkills: Record<MissionId, Skill[]> = {
  'question-mission': ['question'], 'paper-detective': ['sources', 'evidence'], 'evidence-mission': ['evidence', 'writing'], 'citation-mission': ['writing', 'sources'], 'brief-mission': ['writing', 'sources'],
  'report-explorer': ['sources', 'writing'], 'question-lab': ['question'], 'literature-studio': ['sources', 'writing'], 'method-designer': ['design'], 'data-lab': ['evidence', 'present'],
  'poster-explorer': ['present'], 'findings-selector': ['present', 'evidence'], 'chart-studio': ['present', 'evidence'],
};
