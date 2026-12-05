import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { PATHS } from '../../config/routes';
import { cx } from '../../lib/cx';
import { Icon, type IconName } from '../ui/Icon';
import styles from './Page.module.css';

/** 메인 앱 본문 폭 컨테이너 */
export function PageContainer({
  children,
  narrow = false,
  className,
}: {
  children: ReactNode;
  narrow?: boolean;
  /** 화면별 조정용 (예: --page-pad-top 으로 PC 위 여백 변경) */
  className?: string | undefined;
}) {
  return <div className={cx(styles.wrap, narrow && styles.narrow, className)}>{children}</div>;
}

interface PageHeaderProps {
  title: string;
  description: ReactNode;
  /** 제목 오른쪽에 붙는 요약 정보 (선택) */
  aside?: ReactNode;
}

/** 서브 페이지 머리: '← 홈으로 돌아가기' + 제목 + 설명 */
export function PageHeader({ title, description, aside }: PageHeaderProps) {
  return (
    <>
      <Link to={PATHS.home} className={`${styles.back} hit-area`}>
        <Icon name="arrowLeft" size={18} /> 홈으로 돌아가기
      </Link>
      <div className={styles.header}>
        <div className={styles.headerText}>
          <h1 tabIndex={-1}>{title}</h1>
          <p>{description}</p>
        </div>
        {aside}
      </div>
    </>
  );
}

/** 안내 상자 (아이콘 + 제목 + 설명) */
export function Notice({ icon = 'shield', title, children }: { icon?: IconName; title?: string; children: ReactNode }) {
  return (
    <aside className={styles.notice}>
      <span className={styles.noticeIcon}>
        <Icon name={icon} size={22} />
      </span>
      <div>
        {title && <h2 className={styles.noticeTitle}>{title}</h2>}
        <p>{children}</p>
      </div>
    </aside>
  );
}
