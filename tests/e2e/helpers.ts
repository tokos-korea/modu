import { expect, type Page } from '@playwright/test';

/** 콘솔 오류 · 페이지 예외 · CSP 위반을 모아 테스트 끝에 검사한다 */
export function collectErrors(page: Page): () => void {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()} (${message.location().url})`);
  });
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  return () => expect(errors, errors.join('\n')).toEqual([]);
}

/** 웹 글꼴 로딩 완료까지 대기 (스크린샷 · 레이아웃 측정 전) */
export async function waitForFonts(page: Page): Promise<void> {
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
}

/** 현재 뷰포트 폭이 모바일 하단 내비게이션 구간(1024px 미만)인지 */
export function isNarrow(page: Page): boolean {
  return (page.viewportSize()?.width ?? 1280) < 1024;
}

export const APP_ROUTES = [
  { path: '/interview', heading: '어떤 삶을 살아오셨습니까?' },
  { path: '/analyzing', heading: 'AI 경험 카드 및 프로필을 생성 중입니다.' },
  { path: '/cluster', heading: '지역 경험자형' },
  { path: '/profile', heading: 'AI 프로필 작성이 완료되었습니다' },
  { path: '/home', heading: '김순자 님은 지역 경험자형입니다' },
  { path: '/missions', heading: '개인 미션' },
  { path: '/teams', heading: '팀 프로젝트' },
  { path: '/story', heading: '나만의 이야기 만들기' },
  { path: '/ranking', heading: '나의 랭킹' },
] as const;

/**
 * 페이지 시계를 고정한다. install() 만 하면 실제 시간도 계속 흐르므로,
 * 멈춰 두고 runFor() 로 정확히 원하는 만큼만 진행시킨다.
 */
export async function freezeClock(page: Page): Promise<void> {
  const start = new Date('2026-12-01T10:00:00+09:00');
  await page.clock.install({ time: start });
  await page.clock.pauseAt(new Date(start.getTime() + 1_000));
}

/**
 * 테스트 대상의 라우터 방식. hash(기본, GitHub Pages · npm run build) | browser(Cloudflare · npm run build:cloudflare)
 * 예) E2E_ROUTER_MODE=browser E2E_BASE_URL=https://modu-cf0.pages.dev npx playwright test
 */
export const ROUTER_MODE = process.env.E2E_ROUTER_MODE === 'browser' ? 'browser' : 'hash';

/** 화면 경로('/home')를 실제 접속 주소로 바꾼다 */
export function appUrl(path: string): string {
  return ROUTER_MODE === 'browser' ? path : `/#${path}`;
}

/** 현재 주소가 해당 화면인지 확인하는 정규식 */
export function urlFor(path: string): RegExp {
  // 화면 경로는 영문 소문자와 '/' 뿐이라 정규식 특수문자 처리가 필요 없다
  return ROUTER_MODE === 'browser' ? new RegExp(`${path}$`) : new RegExp(`#${path}$`);
}
