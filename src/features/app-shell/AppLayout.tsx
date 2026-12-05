import type { MouseEvent } from 'react';
import { Link, NavLink, Outlet } from 'react-router';
import { useCurrentUser } from '../../app/routeData';
import { FallbackImage } from '../../components/ui/FallbackImage';
import { Icon } from '../../components/ui/Icon';
import { IMAGES } from '../../config/assets';
import { PATHS, SITE_NAME, SITE_TAGLINE } from '../../config/routes';
import { BOTTOM_NAV_ITEMS, NAV_ITEMS } from './navItems';
import styles from './AppLayout.module.css';

/** 메인 앱 공통 틀: 상단 헤더(PC 메뉴) + 본문 + 하단 내비게이션(모바일·태블릿 세로) */
export function AppLayout() {
  const user = useCurrentUser();

  return (
    <>
      <a className="skip-link" href="#main" onClick={focusMain}>
        본문 바로가기
      </a>

      <header className={styles.header}>
        <div className={styles.headerIn}>
          <Link to={PATHS.home} className={`${styles.brand} hit-area`}>
            {/* 로고는 옆 글자(나이태)와 같은 뜻이라 화면 읽기에서는 건너뛴다 */}
            <FallbackImage
              src={IMAGES.logo}
              alt=""
              className={styles.brandLogo}
              fallback={
                <span className={styles.brandMark}>
                  <Icon name="groups" size={20} />
                </span>
              }
            />
            <span className={styles.brandText}>
              <strong>{SITE_NAME}</strong>
              <small>{SITE_TAGLINE}</small>
            </span>
          </Link>

          <nav className={styles.menu} aria-label="주 메뉴">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className={styles.me}>
            <span className={styles.meText}>
              {user.name} 님 <span>· 내 정보</span>
            </span>
            <span className={styles.avatar} aria-hidden="true">
              <Icon name="user" size={18} />
            </span>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1} className={styles.main}>
        <Outlet />
      </main>

      <nav className={styles.bottomNav} aria-label="하단 메뉴">
        <ul>
          {BOTTOM_NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} aria-label={item.label}>
                <Icon name={item.icon} size={24} />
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
