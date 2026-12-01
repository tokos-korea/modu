import { expect, test, type Page } from '@playwright/test';
import { appUrl, freezeClock, waitForFonts } from './helpers';

/**
 * 디자인 회귀 검사 — Stitch 디자인 적용(2026-12-02) 화면을 기준 이미지로 저장해 두고,
 * 이후 변경으로 화면이 의도치 않게 달라지면 실패한다.
 *
 * 기준 이미지: tests/e2e/visual.spec.ts-snapshots/
 * 디자인을 일부러 바꾼 경우에는 화면을 눈으로 확인한 뒤 기준 이미지를 갱신한다:
 *   npm run build && npx playwright test visual --update-snapshots
 * 기준 이미지는 Windows(Chromium)에서 만든 것이라 다른 OS 에서는 글꼴 렌더링 차이로 실패할 수 있다.
 */

const FREEZE = '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}';

interface Scenario {
  name: string;
  path: string;
  action?: (page: Page) => Promise<void>;
}

const revealAll = async (page: Page) => {
  await page.keyboard.press('s');
};

const SCENARIOS: Scenario[] = [
  { name: 'interview', path: '/interview', action: revealAll },
  { name: 'analyzing', path: '/analyzing', action: (page) => page.clock.runFor(1_000) },
  { name: 'analyzing-done', path: '/analyzing', action: revealAll },
  { name: 'cluster', path: '/cluster', action: revealAll },
  { name: 'profile', path: '/profile', action: revealAll },
  { name: 'home', path: '/home' },
  { name: 'missions', path: '/missions' },
  { name: 'teams', path: '/teams' },
  { name: 'story', path: '/story' },
  {
    name: 'story-result',
    path: '/story',
    action: async (page) => {
      await page.getByRole('button', { name: 'AI로 생성하기' }).click();
      await page.clock.runFor(3_400);
      await page.evaluate(() => window.scrollTo(0, 0));
    },
  },
  { name: 'ranking', path: '/ranking' },
];

test.describe('디자인 회귀 검사', () => {
  test.skip(({ browserName }) => browserName !== 'chromium');

  for (const scenario of SCENARIOS) {
    test(scenario.name, async ({ page }) => {
      await freezeClock(page);
      await page.goto(appUrl(scenario.path));
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      await page.addStyleTag({ content: FREEZE });
      await waitForFonts(page);
      if (scenario.action) await scenario.action(page);
      await waitForFonts(page);
      await page.evaluate(() =>
        Promise.all([...document.images].filter((i) => !i.hidden).map((i) => i.decode().catch(() => {}))),
      );

      await expect(page).toHaveScreenshot(`${scenario.name}.png`, {
        fullPage: true,
        animations: 'disabled',
        maxDiffPixelRatio: 0.01,
      });
    });
  }
});
