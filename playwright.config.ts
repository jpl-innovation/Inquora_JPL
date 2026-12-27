import { defineConfig } from '@playwright/test';

const site = process.env.SITE; // test a copy that is already running, e.g. the published one

// Uses the Chrome that is already on this computer and the finished build in out/.
export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  workers: 4,
  timeout: 60_000, // a click waits until the page has finished sliding in
  expect: { timeout: 5_000 },
  reporter: [['list']],
  outputDir: 'test-results',
  use: { baseURL: site ?? 'http://localhost:4173', storageState: { cookies: [], origins: [{ origin: new URL(site ?? 'http://localhost:4173').origin, localStorage: [{ name: 'inquora:keep', value: 'yes' }] }] }, // the question about keeping work is answered; permission.spec.ts starts without that
    channel: 'chrome', actionTimeout: 5_000, screenshot: 'only-on-failure', trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
    { name: 'phone', use: { viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 } },
  ],
  webServer: site ? undefined : { command: 'node scripts/serve.mjs', url: 'http://localhost:4173', reuseExistingServer: true },
});
