import { defineConfig } from '@playwright/test';

const local = 'http://127.0.0.1:4173/olivieStudio/';
const live = process.env.STUDIO_BASE_URL;

export default defineConfig({
  testDir: './tests/browser',
  workers: 1,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  use: { baseURL: live || local, screenshot: 'only-on-failure' },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
    { name: 'desktop-firefox', use: { browserName: 'firefox', viewport: { width: 1440, height: 900 } } },
    { name: 'mobile-webkit', use: { browserName: 'webkit', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
  webServer: live ? undefined : {
    command: 'python3 -m http.server 4173 --bind 127.0.0.1 --directory build',
    url: local,
    reuseExistingServer: false,
    stderr: 'ignore',
  },
});
