/** The missions: one for each lesson, then the Research Report and Research Poster pathways. Also the name each is kept under. */
export const MISSIONS = [
  'question-mission', 'paper-detective', 'evidence-mission', 'citation-mission', 'brief-mission',
  'report-explorer', 'question-lab', 'literature-studio', 'method-designer', 'data-lab',
  'poster-explorer', 'findings-selector', 'chart-studio',
] as const;
export type MissionId = (typeof MISSIONS)[number];
export const isMission = (x: unknown): x is MissionId => MISSIONS.includes(x as MissionId);
