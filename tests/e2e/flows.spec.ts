import { expect, test } from '@playwright/test';
import { APP_ROUTES, appUrl, collectErrors, freezeClock, isNarrow, urlFor } from './helpers';

test.describe('기능 흐름', () => {
  test('온보딩 4단계 → 홈 (실제 대기 시간 흐름, 시계 제어)', async ({ page }) => {
    const assertNoErrors = collectErrors(page);
    await freezeClock(page);
    await page.goto('/');
    await expect(page).toHaveURL(urlFor('/interview'));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('어떤 삶을 살아오셨습니까?');

    // 숨은 '다음' 버튼은 Tab 으로도 도달할 수 없어야 한다 (inert)
    const next = page.getByRole('link', { name: '다음' });
    // 역할(role) 검색은 inert 내부를 아예 보지 않으므로 CSS 로 찾는다
    const hiddenNext = page.locator('[inert] a', { hasText: '다음' });
    await expect(hiddenNext).toHaveCount(1);
    for (let i = 0; i < 5; i += 1) {
      await page.keyboard.press('Tab');
      expect(await page.evaluate(() => document.activeElement?.textContent?.trim())).not.toBe('다음');
    }

    await page.clock.runFor(14_900);
    await expect(hiddenNext).toHaveCount(1);
    await page.clock.runFor(200);
    await expect(hiddenNext).toHaveCount(0);
    await expect(next).toBeVisible();
    await next.click();

    await expect(page).toHaveURL(urlFor('/analyzing'));
    await expect(page.getByRole('progressbar')).toBeVisible();
    await page.clock.runFor(15_000);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('AI 경험 카드 및 프로필생성이 완료되었습니다.');
    await page.getByRole('link', { name: '다음' }).click();

    await expect(page).toHaveURL(urlFor('/cluster'));
    // 화면이 그려져 대기 타이머가 등록된 뒤에 시계를 진행한다 (주소만 바뀐 시점에는 아직 등록 전일 수 있음)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('지역 경험자형');
    await page.clock.runFor(5_000);
    await page.getByRole('link', { name: '다음' }).click();

    await expect(page).toHaveURL(urlFor('/profile'));
    await expect(page.getByRole('heading', { name: '김순자' })).toBeVisible();
    await page.clock.runFor(3_000);
    await page.getByRole('link', { name: '다음' }).click();

    await expect(page).toHaveURL(urlFor('/home'));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('김순자 님은 지역 경험자형입니다');
    assertNoErrors();
  });

  test('숨은 건너뛰기: S 키 / 더블클릭', async ({ page }) => {
    await page.goto(appUrl('/interview'));
    await page.keyboard.press('s');
    await page.getByRole('link', { name: '다음' }).click();
    await page.locator('body').dblclick({ position: { x: 5, y: 5 } });
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/완료되었습니다/);
  });

  test('모든 주소는 새로고침해도 그대로 열린다 (HashRouter)', async ({ page }) => {
    const assertNoErrors = collectErrors(page);
    for (const route of APP_ROUTES) {
      await page.goto(appUrl(route.path));
      await page.reload();
      await expect(page.getByRole('heading', { level: 1 })).toContainText(route.heading);
      await expect(page).toHaveTitle(/나이태/);
    }
    assertNoErrors();
  });

  test('메뉴 이동 · 뒤로가기 · 제목으로 포커스 이동', async ({ page }) => {
    await page.goto(appUrl('/home'));
    const menuName = isNarrow(page) ? '하단 메뉴' : '주 메뉴';
    const menu = page.getByRole('navigation', { name: menuName });

    await menu.getByRole('link', { name: '랭킹' }).click();
    await expect(page).toHaveURL(urlFor('/ranking'));
    await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
    await expect(menu.getByRole('link', { name: '랭킹' })).toHaveAttribute('aria-current', 'page');

    await menu.getByRole('link', { name: '이야기 만들기' }).click();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('나만의 이야기 만들기');

    await page.goBack();
    await expect(page).toHaveURL(urlFor('/ranking'));
    await page.getByRole('link', { name: '홈으로 돌아가기' }).click();
    await expect(page).toHaveURL(urlFor('/home'));
  });

  test('화면 폭에 따라 상단 메뉴 / 하단 내비게이션 전환', async ({ page }) => {
    await page.goto(appUrl('/home'));
    const top = page.getByRole('navigation', { name: '주 메뉴' });
    const bottom = page.getByRole('navigation', { name: '하단 메뉴' });
    if (isNarrow(page)) {
      await expect(top).toBeHidden();
      await expect(bottom).toBeVisible();
      for (const link of await bottom.getByRole('link').all()) {
        const box = await link.boundingBox();
        expect(box?.height ?? 0).toBeGreaterThanOrEqual(48);
        expect(box?.width ?? 0).toBeGreaterThanOrEqual(48);
      }
      // 하단 내비게이션이 본문 마지막 내용을 가리지 않는다
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      const navTop = (await bottom.boundingBox())?.y ?? 0;
      const lastButton = page.getByRole('link', { name: '나의 랭킹 보기' });
      const lastBox = await lastButton.boundingBox();
      expect((lastBox?.y ?? 0) + (lastBox?.height ?? 0)).toBeLessThanOrEqual(navTop);
    } else {
      await expect(top).toBeVisible();
      await expect(bottom).toBeHidden();
    }
  });

  test('이야기 만들기: 형식 선택 · 생성 · 프로토타입 안내', async ({ page }) => {
    await freezeClock(page);
    await page.goto(appUrl('/story'));
    await expect(page.getByRole('button', { name: '인터뷰 원고' })).toHaveCount(0);
    await page.getByRole('button', { name: '영상 콘텐츠' }).click();
    await expect(page.getByRole('button', { name: '영상 콘텐츠' })).toHaveAttribute('aria-pressed', 'true');

    const generate = page.getByRole('button', { name: 'AI로 생성하기' });
    await generate.click();
    await expect(generate).toBeDisabled();
    await page.clock.runFor(3_400);
    await expect(page.getByRole('heading', { name: '우물이 있던 자리 — 안동 구시장 45년' })).toBeVisible();
    await expect(generate).toBeEnabled();

    // alert 는 페이지를 멈추므로 클릭 전에 처리기를 등록한다
    const messages: string[] = [];
    page.once('dialog', (dialog) => {
      messages.push(dialog.message());
      void dialog.dismiss();
    });
    await page.getByRole('button', { name: '내 프로필에 저장' }).click();
    await expect.poll(() => messages).toEqual(['프로토타입 화면입니다.']);

    // 음성 입력 프로토타입
    const mic = page.getByRole('button', { name: '음성으로 입력하기' });
    await mic.click();
    await expect(mic).toHaveAttribute('aria-pressed', 'true');
    await page.clock.runFor(3_200);
    await expect(mic).toHaveAttribute('aria-pressed', 'false');
  });

  test('이미지를 불러오지 못해도 화면이 깨지지 않는다', async ({ page }) => {
    await page.route(/\.(png|webp)$/, (route) => route.abort());
    await page.goto(appUrl('/cluster'));
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('지역 경험자형');
    await expect(page.locator('img')).toHaveCount(0);
    await page.goto(appUrl('/interview'));
    await expect(page.locator('svg[aria-hidden="true"]').first()).toBeVisible(); // 기본 로봇 그림
  });
});
