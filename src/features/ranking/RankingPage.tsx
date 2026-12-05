import { useRankingData } from '../../app/routeData';
import { RingTexture } from '../../components/experience/ExperienceRings';
import { Notice, PageContainer, PageHeader } from '../../components/layout/Page';
import { formatNumber } from '../../lib/format';
import { cx } from '../../lib/cx';
import styles from './RankingPage.module.css';

/** 랭킹 (시연용 데이터, 주간 갱신은 미구현) */
export function RankingPage() {
  const { ranking } = useRankingData();
  const myIndex = ranking.entries.findIndex((entry) => entry.isMe);
  const me = myIndex >= 0 ? ranking.entries[myIndex] : undefined;
  const ahead = myIndex > 0 ? ranking.entries[myIndex - 1] : undefined;
  const gap = me && ahead ? ahead.score - me.score : 0;
  const change = ranking.weeklyChange;

  return (
    <PageContainer narrow>
      <PageHeader
        title="나의 랭킹"
        description="미션으로 쌓은 활동 점수 순위입니다. 상위권 회원께는 특별 프로모션을 드립니다."
      />

      {me && (
        <section className={styles.mySpot} aria-label="내 순위 요약">
          <RingTexture className={styles.texture} />
          <div className={styles.myRank}>
            <span className={styles.myLabel}>{ranking.clusterName}</span>
            <strong>
              {myIndex + 1}
              <small>위</small>
            </strong>
            <span className={styles.myOf}>전체 {formatNumber(ranking.totalMembers)}명 중</span>
          </div>
          <dl className={styles.myStats}>
            <div>
              <dt>내 점수</dt>
              <dd>
                {formatNumber(me.score)}
                <small>점</small>
              </dd>
            </div>
            <div>
              <dt>지난주보다</dt>
              <dd className={cx(change > 0 && styles.up, change < 0 && styles.down)}>
                {change === 0 ? '변동 없음' : `${Math.abs(change)}계단 ${change > 0 ? '상승' : '하락'}`}
              </dd>
            </div>
            {ahead && (
              <div>
                <dt>{myIndex}위까지</dt>
                <dd>
                  {formatNumber(gap)}
                  <small>점</small>
                </dd>
              </div>
            )}
          </dl>
        </section>
      )}

      <ol className={styles.list} aria-label={`${ranking.clusterName} 순위`}>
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
