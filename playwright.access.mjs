import { defineConfig } from '@playwright/test';
import app from './playwright.config.mjs';

const baseURL = process.env.STUDIO_BASE_URL || 'http://127.0.0.1:4187/olivieStudio/';
export default defineConfig({
  ...app,
  testDir: './tests/access',
  use: { ...app.use, baseURL },
  webServer: process.env.STUDIO_BASE_URL ? undefined : {
    command: 'python3 -m http.server 4187 --bind 127.0.0.1 --directory build/protected',
    url: baseURL,
    stderr: 'ignore',
  },
});
