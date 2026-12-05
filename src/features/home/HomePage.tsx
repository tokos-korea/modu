import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router';
import { useCurrentUser, useHomeData } from '../../app/routeData';
import { PageContainer } from '../../components/layout/Page';
import { ButtonLink } from '../../components/ui/Button';
import { FallbackImage } from '../../components/ui/FallbackImage';
import { Icon } from '../../components/ui/Icon';
import { IMAGES } from '../../config/assets';
import { HIGH_FIT_THRESHOLD } from '../../config/display';
import { PATHS, type AppPath } from '../../config/routes';
import { cx } from '../../lib/cx';
import { formatNumber } from '../../lib/format';
import { teamFillPercent } from '../../lib/team';
import type { Mission, TeamProject } from '../../types/domain';
import styles from './HomePage.module.css';

/** 배경 그림은 config/assets 에서 가져와 CSS 변수로 넘긴다 (화면 폭에 따라 PC/휴대폰 그림을 CSS 가 고름) */
function backgroundVars(pc: string, mobile: string): CSSProperties {
  return { '--bg-pc': `url("${pc}")`, '--bg-mobile': `url("${mobile}")` } as CSSProperties;
}
const HERO_BG = backgroundVars(IMAGES.homeHeroBgPc, IMAGES.homeHeroBgMobile);
const STORY_BG = backgroundVars(IMAGES.homeStoryBgPc, IMAGES.homeStoryBgMobile);

interface PanelProps {
  title: string;
  subtitle: string;
  to: AppPath;
  count: number;
  children: ReactNode;
}

/** 홈 요약 패널 (개인 미션 / 팀 프로젝트) */
function Panel({ title, subtitle, to, count, children }: PanelProps) {
  return (
    <section className={styles.panel} aria-label={title}>
      <div className={styles.panelHead}>
        <div>
          <h2>
            {title} <span className={styles.count}>{count}건</span>
          </h2>
          <p>{subtitle}</p>
        </div>
        <Link to={to} className={`${styles.more} hit-area`} aria-label={`${title} 전체보기`}>
          전체보기 <Icon name="chevronRight" size={16} />
        </Link>
      </div>
      <ul className={styles.items}>{children}</ul>
    </section>
  );
}

function MissionItem({ mission }: { mission: Mission }) {
  return (
    <li className={styles.item}>
      <div className={cx(styles.fit, mission.fitScore >= HIGH_FIT_THRESHOLD && styles.fitHigh)}>
        <span className="sr-only">적합도 </span>
        <b>{mission.fitScore}%</b>
        <small aria-hidden="true">일치</small>
      </div>
      <div className={styles.itemBody}>
        <h3>{mission.title}</h3>
        <p className={styles.meta}>
          <span>{mission.organization}</span>
          <span>{mission.summary}</span>
        </p>
      </div>
    </li>
  );
}

function TeamItem({ team }: { team: TeamProject }) {
  const percent = teamFillPercent(team);
  return (
    <li className={cx(styles.item, styles.teamItem)}>
      <div className={styles.badges}>
        <span className={cx(styles.badge, team.fitScore >= HIGH_FIT_THRESHOLD ? styles.badgeStrong : styles.badgeSoft)}>
          <span className="sr-only">적합도 </span>
          {team.fitScore}% 적합
        </span>
        <span className={cx(styles.badge, styles.badgeGold)}>{team.openSlots}자리 남음</span>
      </div>
      <h3>{team.title}</h3>
      <p className={styles.meta}>
        <span>{team.organization}</span>
        <span>{team.summary}</span>
      </p>
      <span className={styles.teamBar} aria-hidden="true">
        <i style={{ width: `${percent}%` }} />
      </span>
    </li>
  );
}

function weeklyChangeText(change: number): string {
  if (change > 0) return `지난주보다 ${change}계단 올랐습니다`;
  if (change < 0) return `지난주보다 ${Math.abs(change)}계단 내려갔습니다`;
  return '지난주와 순위가 같습니다';
}

export function HomePage() {
  const user = useCurrentUser();
  const { missions, teams, ranking } = useHomeData();
  const myIndex = ranking.entries.findIndex((entry) => entry.isMe);

  return (
    <PageContainer>
      <section className={styles.hero} style={HERO_BG}>
        <div className={styles.heroMain}>
          <div className={styles.heroText}>
            {/* 유형 이름은 색으로 한 단어만 강조하지 않고, 줄을 나눠 구조로 강조한다 */}
            <h1 tabIndex={-1}>
              {user.name} 님은 <span className={styles.heroType}>{user.clusterName}입니다</span>
            </h1>
            <ul className={styles.highlights} aria-label="주요 경험">
              {user.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </div>
          <dl className={styles.scores}>
            <div className={styles.score}>
              <dt>경험 점수</dt>
              <dd>
                {formatNumber(user.experienceScore)}
                <small>점</small>
              </dd>
            </div>
            <div className={styles.score}>
              <dt>신뢰 지수</dt>
              <dd className={styles.scoreGold}>
                {user.trustScore}
                <small>%</small>
              </dd>
            </div>
            <div className={styles.score}>
              <dt>경험자산 카드</dt>
              <dd>
                {user.assets.length}
                <small>장</small>
              </dd>
            </div>
          </dl>
        </div>
        {/* 경험 카드 이미지(3:2, 글자가 그림 안에 있음)는 자르지 않고 전체를 보여 준다 */}
        <FallbackImage src={IMAGES.homeHero} alt="" className={styles.heroImg} />
      </section>

      <div className={styles.grid}>
        <Panel
          title="개인 미션"
          subtitle="AI가 회원님의 경험에 맞춰 고른 맞춤 미션"
          to={PATHS.missions}
          count={missions.length}
        >
          {missions.map((mission) => (
            <MissionItem key={mission.id} mission={mission} />
          ))}
        </Panel>
        <Panel title="팀 프로젝트" subtitle="같은 경험군끼리 팀으로 수행하는 프로젝트" to={PATHS.teams} count={teams.length}>
          {teams.map((team) => (
            <TeamItem key={team.id} team={team} />
          ))}
        </Panel>
      </div>

      <div className={styles.duo}>
        <section className={styles.story} style={STORY_BG}>
          <div>
            <h2>나만의 이야기 만들러 가기</h2>
            <p>
              45년을 살아온 이야기를 AI가 소설/에세이, 영상 컨텐츠, 자기계발서로 만들어 드립니다.{' '}
              <strong>글을 쓸 줄 몰라도 괜찮습니다.</strong>
            </p>
          </div>
          <ButtonLink to={PATHS.story} variant="gold" aria-label="나만의 이야기 만들기 시작하기">
            <Icon name="edit" size={18} />
            시작하기
          </ButtonLink>
        </section>

        <section className={styles.rankbox} aria-label="나의 랭킹">
          <div className={styles.rankHead}>
            <div>
              <h2>나의 랭킹</h2>
              <p>{ranking.clusterName} 기준</p>
            </div>
            <Icon name="trophy" size={22} className={styles.trophy} />
          </div>
          {myIndex >= 0 && (
            <div className={styles.myrank}>
              <b>
                {myIndex + 1}
                <small>위</small>
              </b>
              <p>전체 {formatNumber(ranking.totalMembers)}명 중</p>
              <p className={styles.trend}>
                <Icon name="trendUp" size={16} />
                {weeklyChangeText(ranking.weeklyChange)}
              </p>
            </div>
          )}
          <ButtonLink to={PATHS.ranking} variant="line">
            나의 랭킹 보기 <Icon name="arrowRight" size={18} />
          </ButtonLink>
        </section>
      </div>
    </PageContainer>
  );
}
