'use client';

import { WorkExercise, WorkLesson } from '@/components/worksheet/work-lesson';
import { lesson } from '@/content/evidence-challenge/lesson';
import { EvidenceCase } from './evidence-case';
import { EvidenceWorkspace } from './evidence-workspace';

const it = { kind: 'evidence-argument', tone: 'coral', content: lesson, Tool: EvidenceWorkspace } as const;
export const EvidenceLesson = () => <WorkLesson {...it} slug="evidence-challenge" name="The Evidence Challenge" Case={EvidenceCase} />;
export const EvidenceExercise = () => <WorkExercise {...it} start="statements" />;
