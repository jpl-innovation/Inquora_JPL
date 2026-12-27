'use client';

import { useState } from 'react';
import { topics } from '#content/question-builder/topics';
import { t } from '#words';
import { classAsks, nextHint } from '@/lib/class';
import { choose } from '@/lib/path';
import { ask, plain } from '@/lib/question';
import type { Path } from '@/lib/types';
import { AskTheClass } from './ask-the-class';
import { TopicTree } from './topic-tree';

/** The same tree and class as the lesson, one level shorter. Nothing here is stored. */
export function LandingDemo() {
  const [path, setPath] = useState<Path>(() => choose(topics, [], 0, topics[0]!));
  const area = topics.find((x) => x.id === path[0]?.id)?.areas.find((x) => x.id === path[1]?.id);
  const whole = area && path[2]; // the demo fills in the result, who and when
  const focus = (lang: 'en' | 'vi') => ({
    path: whole ? choose(topics, path, 3, area.outcomes[0]) : path,
    population: whole ? { en: 'Grade\u00a010 students', vi: 'học sinh lớp\u00a010' }[lang] : '',
    context: whole ? area.example[lang] : '',
  });
  const now = focus('en');
  const asks = classAsks(now, topics);
  return (
    <div className="frame">
      <div className="stage">
        <AskTheClass
          pieces={ask(now, 'en', topics)}
          lang="en"
          under={t.lang === 'vi' ? plain(ask(focus('vi'), 'vi', topics)) : undefined}
          asks={asks}
          axes={[now.path[2]?.name[t.lang] ?? '', now.path[3]?.name[t.lang] ?? '']}
          hint={nextHint(now, asks)}
        />
        <TopicTree path={path} levels={3} names={t.builder.levels} onPick={(level, choice) => setPath(choose(topics, path, level, choice))} />
      </div>
    </div>
  );
}
