import type { Asks, StarterTopic } from '../../lib/types.ts';
import { topics as viTopics } from './topics.ts';

const asks: Record<string, Asks> = {
  'social-media': ['Which part?', 'In what way?', 'Who?', 'When?'],
  'school-transport': ['Which part?', 'In what way?', 'Which students?', 'When?'],
  'food-waste': ['Which food?', 'How much?', 'Who?', 'Where?'],
  'study-habits': ['Which habits?', 'What counts as success?', 'Which students?', 'When?'],
};

export const topics: StarterTopic[] = viTopics.map((topic) => ({ ...topic, asks: asks[topic.id]! }));
