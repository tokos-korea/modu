import { useRankingData } from '../../app/routeData';
import { Notice, PageContainer, PageHeader } from '../../components/layout/Page';
import { formatNumber } from '../../lib/format';
import { cx } from '../../lib/cx';
import styles from './RankingPage.module.css';

/** 랭킹 (시연용 데이터, 주간 갱신은 미구현) */
export function RankingPage() {
  const { ranking } = useRankingData();

  return (
    <PageContainer narrow className={styles.page}>
      <PageHeader
        title="나의 랭킹"
        description="미션을 통해 회원님이 쌓아둔 활동 점수를 매긴 랭킹입니다. 상위권 회원님께는 특별 프로모션이 제공됩니다."
      />

      <ol className={styles.list} aria-label={`${ranking.clusterName} 군집 순위`}>
        {ranking.entries.map((entry, index) => (
          <li
            key={entry.name}
            className={cx(styles.row, entry.isMe && styles.mine)}
            aria-current={entry.isMe ? 'true' : undefined}
          >
            <div className={cx(styles.rank, index < 3 && styles.top)}>
              <span className="sr-only">순위 </span>
              {index + 1}
            </div>
            <div className={styles.name}>
              <h2>
                {entry.name}
                {entry.isMe && (
                  <>
                    {' '}
                    <i>나</i>
                  </>
                )}
              </h2>
              <p>{entry.description}</p>
            </div>
            <div className={styles.points}>
              {formatNumber(entry.score)}
              <small>점</small>
            </div>
          </li>
        ))}
      </ol>

      <Notice icon="info">순위는 매주 월요일에 갱신됩니다. 미션을 완료하면 점수가 오릅니다.</Notice>
    </PageContainer>
  );
}
