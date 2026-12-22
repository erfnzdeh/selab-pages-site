import { defineConfig } from '@playwright/test';

const url = 'http://localhost:4173/selab-pages-site/';

// Tests the files in dist/, served as plain files under the same path as on
// GitHub Pages. Run "npm run build" first.
export default defineConfig({
  testDir: 'e2e',
  forbidOnly: Boolean(process.env.CI),
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { baseURL: url, channel: process.env.PW_CHANNEL || undefined, trace: 'retain-on-failure' },
  webServer: { command: 'npm run preview', url, reuseExistingServer: false },
});
