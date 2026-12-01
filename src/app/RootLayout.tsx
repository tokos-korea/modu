import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router';
import { PAGE_TITLES, SITE_NAME, type AppPath } from '../config/routes';
import { SkipProvider } from './skip/SkipProvider';

/**
 * 모든 화면의 최상위 틀.
 * 화면이 바뀔 때마다: 맨 위로 스크롤(원본과 동일) · 탭 제목 갱신 · 제목(h1)으로 포커스 이동(화면 읽기 프로그램 안내).
 */
export function RootLayout() {
  const { pathname } = useLocation();
  const isFirstRender = useRef(true);

  useEffect(() => {
    const pageTitle = PAGE_TITLES[pathname as AppPath];
    document.title = pageTitle ? `${pageTitle} — ${SITE_NAME}` : `${SITE_NAME} — 시니어 경험자산 플랫폼`;
    window.scrollTo(0, 0);

    // 첫 진입 때는 브라우저 기본 동작을 유지하고, 이후 이동부터 제목에 포커스를 둔다
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <SkipProvider>
      <Outlet />
    </SkipProvider>
  );
}

/** 온보딩 화면들의 본문 영역 */
export function OnboardingLayout() {
  return (
    <main id="main">
      <Outlet />
    </main>
  );
}
