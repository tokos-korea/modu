import type { MouseEvent } from 'react';
import { Link, NavLink, Outlet } from 'react-router';
import { useCurrentUser } from '../../app/routeData';
import { FallbackImage } from '../../components/ui/FallbackImage';
import { Icon } from '../../components/ui/Icon';
import { IMAGES } from '../../config/assets';
import { PATHS, SITE_NAME, SITE_TAGLINE } from '../../config/routes';
import { useTextSize } from '../../hooks/useTextSize';
import { cx } from '../../lib/cx';
import { BOTTOM_NAV_ITEMS, NAV_ITEMS } from './navItems';
import styles from './AppLayout.module.css';

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link to={PATHS.home} className={cx(styles.brand, 'hit-area')}>
      {/* 로고는 옆 글자(나이태)와 같은 뜻이라 화면 읽기에서는 건너뛴다 */}
      <FallbackImage
        src={IMAGES.logo}
        alt=""
        className={styles.brandLogo}
        fallback={
          <span className={styles.brandMark}>
            <Icon name="groups" size={18} />
          </span>
        }
      />
      <span className={styles.brandText}>
        <strong>{SITE_NAME}</strong>
        {!compact && <small>{SITE_TAGLINE}</small>}
      </span>
    </Link>
  );
}

/** 큰 글씨 전환 버튼 — 눌린 상태를 aria-pressed 로 알린다 */
function TextSizeToggle({ withLabel, isLarge, toggle }: { withLabel: boolean; isLarge: boolean; toggle: () => void }) {
  return (
    <button
      type="button"
      className={cx(styles.textToggle, withLabel && styles.textToggleWide)}
      aria-pressed={isLarge}
      onClick={toggle}
    >
      <Icon name="textSize" size={20} />
      {withLabel ? <span>큰 글씨{isLarge ? ' 켜짐' : ''}</span> : <span className="sr-only">큰 글씨</span>}
    </button>
  );
}

/**
 * 메인 앱 공통 틀 (디자인 v3)
 * - PC(1024px 이상): 왼쪽 고정 메뉴 — 로고 · 주 메뉴 · 큰 글씨 · 회원
 * - 휴대폰 · 태블릿: 위쪽 바(로고 · 큰 글씨 · 회원) + 아래쪽 메뉴
 */
export function AppLayout() {
  const user = useCurrentUser();
  // PC 왼쪽 메뉴와 휴대폰 위쪽 바의 버튼이 같은 상태를 보도록 한 곳에서 관리
  const { isLarge, toggle } = useTextSize();

  return (
    <div className={styles.shell}>
      <a className="skip-link" href="#main" onClick={focusMain}>
        본문 바로가기
      </a>

      <aside className={styles.sidebar}>
        <Brand />
        <nav className={styles.menu} aria-label="주 메뉴">
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to}>
                  <Icon name={item.icon} size={20} />
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.sideFoot}>
          <TextSizeToggle withLabel isLarge={isLarge} toggle={toggle} />
          <div className={styles.me}>
            <span className={styles.avatar} aria-hidden="true">
              {user.initial}
            </span>
            <span className={styles.meText}>
              <strong>{user.name} 님</strong>
              <span>{user.clusterName}</span>
            </span>
          </div>
        </div>
      </aside>

      <header className={styles.topbar}>
        <Brand compact />
        <div className={styles.topActions}>
          <TextSizeToggle withLabel={false} isLarge={isLarge} toggle={toggle} />
          <span className={styles.avatar} aria-hidden="true">
            {user.initial}
          </span>
          <span className="sr-only">{user.name} 님</span>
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
    </div>
  );
}

/** HashRouter 에서는 #main 앵커가 라우트로 해석되므로 직접 포커스를 옮긴다 */
function focusMain(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  const main = document.getElementById('main');
  main?.focus();
  main?.scrollIntoView();
}
