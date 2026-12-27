import type { Page } from '@playwright/test';
import { chart } from './own/chart.ts';
import { explore } from './own/explore.ts';
import { sheet } from './own/sheet.ts';
import { tree } from './own/tree.ts';

/** How to play the blocks that only one or two missions have. */
export const own = { tree, explore, sheet, chart } as unknown as Record<string, (page: Page, block: never, right: boolean) => Promise<void>>;
