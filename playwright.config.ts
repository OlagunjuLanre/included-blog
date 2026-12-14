import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  reporter: 'list',
  use: { baseURL: 'http://localhost:4321' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: { command: 'npm run build && python3 -m http.server 4321 --bind 127.0.0.1 --directory dist', port: 4321, reuseExistingServer: !process.env.CI, timeout: 180_000 },
});
