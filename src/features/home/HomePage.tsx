import { Link } from 'react-router';
import { useCurrentUser, useHomeData } from '../../app/routeData';
import { PageContainer } from '../../components/layout/Page';
import { ButtonLink } from '../../components/ui/Button';
import { FallbackImage } from '../../components/ui/FallbackImage';
import { IMAGES } from '../../config/assets';
import { PATHS, type AppPath } from '../../config/routes';
import { HIGH_FIT_THRESHOLD } from '../../config/display';
import { formatNumber } from '../../lib/format';
import { cx } from '../../lib/cx';
import type { Opportunity } from '../../types/domain';
import styles from './HomePage.module.css';

interface SummaryPanelProps {
  title: string;
  subtitle: string;
  to: AppPath;
  items: Opportunity[];
}

/** 홈의 개인 미션 / 팀 프로젝트 요약 패널 */
function SummaryPanel({ title, subtitle, to, items }: SummaryPanelProps) {
  return (
    <section className={styles.panel} aria-label={title}>
      <div className={styles.panelHead}>
        <h2>{title}</h2>
        <Link to={to} className="hit-area" aria-label={`${title} 자세히 보기`}>
          자세히 보기
        </Link>
      </div>
      <p className={styles.panelSub}>{subtitle}</p>
      <ul>
        {items.map((item) => (
          <li key={item.id} className={styles.item}>
            <div className={cx(styles.fit, item.fitScore >= HIGH_FIT_THRESHOLD && styles.fitHigh)}>
              <span className="sr-only">적합도 </span>
              {item.fitScore}%
            </div>
            <div className={styles.itemBody}>
              <h3>{item.title}</h3>
              <p>
                {item.organization} · {item.summary}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function HomePage() {
  const user = useCurrentUser();
  const { missions, teams, ranking } = useHomeData();
  const myIndex = ranking.entries.findIndex((entry) => entry.isMe);

  return (
    <PageContainer>
      <section className={styles.hero}>
        <FallbackImage src={IMAGES.homeHero} alt="" className={styles.heroImg} />
        <div className={styles.heroOverlay} aria-hidden="true" />
        <div>
          <h1 tabIndex={-1}>
            {user.name} 님은 <span>{user.clusterName}</span>입니다
          </h1>
          <p>
            {user.highlights.join(' · ')} — 경험자산 카드 {user.assets.length}장
          </p>
        </div>
        <dl className={styles.scores}>
          <div className={styles.score}>
            <dt>Experience Score</dt>
            <dd>
              {formatNumber(user.experienceScore)}
              <small>점</small>
            </dd>
          </div>
          <div className={styles.score}>
            <dt>Trust Score</dt>
            <dd>
              {user.trustScore}
              <small>%</small>
            </dd>
          </div>
        </dl>
      </section>

      <div className={styles.grid}>
        <SummaryPanel
          title="개인 미션"
          subtitle={`AI가 회원님의 경험에 맞춰 고른 ${missions.length}건`}
          to={PATHS.missions}
          items={missions}
        />
        <SummaryPanel
          title="팀 프로젝트"
          subtitle={`같은 경험군끼리 팀으로 수행하는 ${teams.length}건`}
          to={PATHS.teams}
          items={teams}
        />
      </div>

      <div className={styles.duo}>
        <section className={styles.story}>
          <div>
            <h2>
              나만의 이야기
              <br />
              만들러 가기
            </h2>
            <p>
              45년을 살아온 이야기를 AI가 인터뷰 원고, 에세이, 영상 대본, 교육 자료로 정리해 드립니다. 글을 쓸 줄
              몰라도 괜찮습니다.
            </p>
          </div>
          <ButtonLink to={PATHS.story} variant="gold" aria-label="나만의 이야기 만들기 시작하기">
            시작하기
          </ButtonLink>
        </section>

        <section className={styles.rankbox} aria-label="나의 랭킹">
          <div className={styles.panelHead}>
            <h2>나의 랭킹</h2>
          </div>
          <p className={styles.panelSub}>{ranking.clusterName} 군집 기준</p>
          {myIndex >= 0 && (
            <div className={styles.myrank}>
              <b>
                {myIndex + 1}
                <small>위</small>
              </b>
              <p>
                전체 {formatNumber(ranking.totalMembers)}명 중
                <br />
                <em>
                  {ranking.weeklyChange > 0
                    ? `지난주보다 ${ranking.weeklyChange}계단 올랐습니다`
                    : ranking.weeklyChange < 0
                      ? `지난주보다 ${Math.abs(ranking.weeklyChange)}계단 내려갔습니다`
                      : '지난주와 순위가 같습니다'}
                </em>
              </p>
            </div>
          )}
          <ButtonLink to={PATHS.ranking} variant="line">
            나의 랭킹 보기
          </ButtonLink>
        </section>
      </div>
    </PageContainer>
  );
}
