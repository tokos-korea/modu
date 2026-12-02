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
        await page.keyboard.press('s');
        await waitForFonts(page);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, `${route.path} @ ${width}px`).toBeLessThanOrEqual(0);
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
});
