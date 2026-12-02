import { expect, test } from '@playwright/test';
import { APP_ROUTES, appUrl, waitForFonts } from './helpers';

const WIDTHS = [320, 390, 768, 1024, 1440, 1920];

test.describe('반응형 · 가독성', () => {
  test.skip(({ browserName }) => browserName !== 'chromium');

  for (const width of WIDTHS) {
    test(`${width}px 폭에서 가로 스크롤이 생기지 않는다`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const route of APP_ROUTES) {
        await page.goto(appUrl(route.path));
        await waitForFonts(page);
        // 대기 · 로딩 중 상태(카드 넘김 포함)와 건너뛰기 후 상태를 모두 검사
        for (const phase of ['진행 중', '완료']) {
          if (phase === '완료') await page.keyboard.press('s');
          const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
          expect(overflow, `${route.path} @ ${width}px (${phase})`).toBeLessThanOrEqual(0);
        }
      }
    });
  }

  test('브라우저 글자 크기를 크게(20px) 설정하면 글자가 함께 커진다', async ({ page }) => {
    await page.goto(appUrl('/home'));
    const base = await page.getByRole('heading', { level: 1 }).evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    await page.addStyleTag({ content: 'html{font-size:20px}' });
    const larger = await page.getByRole('heading', { level: 1 }).evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    expect(larger).toBeGreaterThan(base);
  });

  test('휴대폰 가로 모드(844×390): 가로 넘침 없음 · 첫 화면에 제목이 보임 · 하단 메뉴 터치 영역 48px 이상', async ({ page }) => {
    await page.setViewportSize({ width: 844, height: 390 });
    for (const route of APP_ROUTES) {
      await page.goto(appUrl(route.path));
      await page.keyboard.press('s');
      await waitForFonts(page);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `${route.path} 가로 넘침`).toBeLessThanOrEqual(0);
      await expect(page.getByRole('heading', { level: 1 }), `${route.path} 제목`).toBeInViewport();
    }
    await page.goto(appUrl('/home'));
    for (const link of await page.getByRole('navigation', { name: '하단 메뉴' }).getByRole('link').all()) {
      const box = await link.boundingBox();
      expect(box?.height ?? 0).toBeGreaterThanOrEqual(48);
    }
  });
});
