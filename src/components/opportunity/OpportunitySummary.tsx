import type { Opportunity } from '../../types/domain';
import { Icon } from '../ui/Icon';
import styles from './OpportunitySummary.module.css';

/** 목록 요약 상자: 추천 건수 · 평균 적합도 (모두 목록 데이터에서 계산) */
export function OpportunitySummary({ items, countLabel }: { items: Opportunity[]; countLabel: string }) {
  const average = items.length ? Math.round(items.reduce((sum, item) => sum + item.fitScore, 0) / items.length) : 0;
  return (
    <dl className={styles.summary}>
      <div>
        <dt>
          <span className={styles.icon}>
            <Icon name="target" size={20} />
          </span>
          {countLabel}
        </dt>
        <dd>{items.length}건</dd>
      </div>
      <div>
        <dt>
          <span className={styles.icon}>
            <Icon name="trendUp" size={20} />
          </span>
          평균 적합도
        </dt>
        <dd>{average}%</dd>
      </div>
    </dl>
  );
}
