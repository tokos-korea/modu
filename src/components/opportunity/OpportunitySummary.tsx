import type { Opportunity } from '../../types/domain';
import styles from './OpportunitySummary.module.css';

/**
 * 목록 요약: 추천 건수 · 평균 적합도 (모두 목록 데이터에서 계산)
 * 디자인 v3: 아이콘 동그라미를 빼고 홈 수치와 같은 '세로선으로 나눈 한 줄'로 통일
 */
export function OpportunitySummary({ items, countLabel }: { items: Opportunity[]; countLabel: string }) {
  const average = items.length ? Math.round(items.reduce((sum, item) => sum + item.fitScore, 0) / items.length) : 0;
  return (
    <dl className={styles.summary}>
      <div>
        <dt>{countLabel}</dt>
        <dd>
          {items.length}
          <small>건</small>
        </dd>
      </div>
      <div>
        <dt>평균 적합도</dt>
        <dd>
          {average}
          <small>%</small>
        </dd>
      </div>
    </dl>
  );
}
