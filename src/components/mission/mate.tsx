import type { ReactNode } from 'react';
import { Face } from '@/components/ui/face';
import { t } from '#words';
import type { MateId } from '@/lib/missions/type';

const shirts = { linh: 'coral', khoi: 'sky', an: 'yellow' } as const;

/** What a teammate says. The three are made up, and so are their names. */
export function MateSays({ who, children }: { who: MateId; children: ReactNode }) {
  return (
    <div className="mate">
      <Face hair={who} shirt={shirts[who]} />
      <div className="mate-says">
        <p className="font-semibold">{t.mission.mates[who]}</p>
        <div>{children}</div>
      </div>
    </div>
  );
}
