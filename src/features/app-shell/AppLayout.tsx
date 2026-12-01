import type { MouseEvent } from 'react';
import { NavLink, Outlet } from 'react-router';
import { useCurrentUser } from '../../app/routeData';
import { SITE_NAME } from '../../config/routes';
import { NAV_ITEMS } from './navItems';
import styles from './AppLayout.module.css';

/** 메인 앱 공통 틀: 상단 메뉴(PC) + 본문 + 하단 내비게이션(모바일·태블릿 세로) */
export function AppLayout() {
  const user = useCurrentUser();

  return (
    <>
      <a className="skip-link" href="#main" onClick={focusMain}>
        본문 바로가기
      </a>

      <header className={styles.nav}>
        <div className={styles.navIn}>
          <div className={styles.logo}>{SITE_NAME}</div>
          <nav className={styles.menu} aria-label="주 메뉴">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} className="hit-area">
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className={styles.me}>
            <div className={styles.avatar} aria-hidden="true">
              {user.initial}
            </div>
            <div className={styles.meText}>
              {user.name} 님<em>내 정보</em>
            </div>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>

      <nav className={styles.bottomNav} aria-label="하단 메뉴">
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} aria-label={item.label}>
                {item.icon}
                <span aria-hidden="true">{item.shortLabel}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

/** HashRouter 에서는 #main 앵커가 라우트로 해석되므로 직접 포커스를 옮긴다 */
function focusMain(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  const main = document.getElementById('main');
  main?.focus();
  main?.scrollIntoView();
}
