import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { PATHS } from '../../config/routes';
import styles from './Page.module.css';

/** 메인 앱 본문 폭 컨테이너 */
export function PageContainer({ children }: { children: ReactNode }) {
  return <div className={styles.wrap}>{children}</div>;
}

interface PageHeaderProps {
  title: string;
  description: ReactNode;
}

/** 서브 페이지 머리: '← 홈으로' + 제목 + 설명 */
export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <>
      <Link to={PATHS.home} className={`${styles.back} hit-area`}>
        <span aria-hidden="true">←</span> 홈으로
      </Link>
      <div className={styles.header}>
        <h1 tabIndex={-1}>{title}</h1>
        <p>{description}</p>
      </div>
    </>
  );
}

/** 페이지 하단 안내 상자 */
export function Tip({ children }: { children: ReactNode }) {
  return <p className={styles.tip}>{children}</p>;
}
