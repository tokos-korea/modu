import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { APP_ROUTES, appUrl } from './helpers';

/**
 * 자동 접근성 검사 (axe-core, WCAG 2.2 A/AA 규칙).
 * 자동 검사로 찾을 수 있는 문제는 전체의 일부이므로, 실제 화면 읽기 프로그램 확인은 별도로 필요하다 (PROGRESS.md).
 */
test.describe('접근성 (axe)', () => {
  for (const route of APP_ROUTES) {
    test(`${route.path}`, async ({ page }) => {
      await page.goto(appUrl(route.path));
      await expect(page.getByRole('heading', { level: 1 })).toContainText(route.heading);
      await page.keyboard.press('s'); // 숨은 버튼까지 모두 표시한 상태로 검사
      await page.evaluate(() => document.fonts.ready);
      await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' });

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      const summary = results.violations.map(
        (v) => `${v.id} [${v.impact}] ${v.help}\n    ${v.nodes.map((n) => n.target.join(' ')).join('\n    ')}`,
      );
      expect(results.violations, summary.join('\n')).toEqual([]);
    });
  }
});
