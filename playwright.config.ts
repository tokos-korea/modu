import { defineConfig, devices } from '@playwright/test';
import { APP_URL } from './tests/e2e/urls';

/**
 * 실제 브라우저 테스트.
 *   - 새 앱: 프로덕션 빌드(dist)를 vite preview 로 띄워 검사 (실제 배포물과 동일)
 *   - 디자인 회귀: tests/e2e/visual.spec.ts-snapshots/ 의 기준 이미지와 비교
 * 브라우저: Playwright Chromium + Windows 에 설치된 Microsoft Edge
 * 실행 전 `npm run build` 가 필요하다 (`npm run verify` 는 자동으로 수행).
 */

/** 배포된 사이트 검사: E2E_BASE_URL=https://modu-cf0.pages.dev npx playwright test (현재 테스트는 HashRouter 주소 기준) */
const REMOTE_URL = process.env.E2E_BASE_URL;

export default defineConfig({
  testDir: './tests/e2e',
  outputDir: './test-results',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never', outputFolder: 'playwright-report' }]],
  use: {
    baseURL: REMOTE_URL ?? APP_URL,
    locale: 'ko-KR',
    timezoneId: 'Asia/Seoul',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium-desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } } },
    {
      // PC 큰 모니터 (Full HD) — 디자인 회귀 검사만
      name: 'chromium-wide',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1920, height: 1080 } },
      testMatch: /visual/,
    },
    {
      name: 'chromium-mobile',
      use: { ...devices['Desktop Chrome'], viewport: { width: 390, height: 844 }, hasTouch: true },
      testMatch: /flows|a11y|visual/,
    },
    {
      name: 'chromium-tablet',
      use: { ...devices['Desktop Chrome'], viewport: { width: 820, height: 1180 }, hasTouch: true },
      testMatch: /flows|a11y/,
    },
    {
      name: 'edge-desktop',
      use: { ...devices['Desktop Edge'], channel: 'msedge', viewport: { width: 1280, height: 800 } },
      testMatch: /flows|a11y/,
    },
  ],
  // 배포된 사이트를 검사할 때는 로컬 서버를 띄우지 않는다
  webServer: REMOTE_URL
    ? []
    : [
        {
          command: 'npm run preview',
          url: APP_URL,
          reuseExistingServer: !process.env.CI,
          timeout: 60_000,
        },
      ],
});

