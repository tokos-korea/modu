import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router';
import { useCurrentUser, useHomeData } from '../../app/routeData';
import { ExperienceRings } from '../../components/experience/ExperienceRings';
import { parseRingItems, ringColor } from '../../components/experience/ringItems';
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

interface PanelProps {
  title: string;
  subtitle: string;
  to: AppPath;
  count: number;
  children: ReactNode;
}

/** 홈 목록 (개인 미션 / 팀 프로젝트) — 구분선 목록 */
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
        <Link to={to} className={cx(styles.more, 'hit-area')} aria-label={`${title} 전체보기`}>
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
        <small aria-hidden="true">적합</small>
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
      <div className={styles.itemBody}>
        <h3>{team.title}</h3>
        <p className={styles.meta}>
          <span>{team.organization}</span>
          <span>{team.summary}</span>
        </p>
        <div className={styles.teamFoot}>
          <span className={styles.teamBar} aria-hidden="true">
            <i style={{ width: `${percent}%` }} />
          </span>
          <span className={cx(styles.badge, styles.badgeGold)}>{team.openSlots}자리 남음</span>
        </div>
      </div>
      <span className={cx(styles.badge, team.fitScore >= HIGH_FIT_THRESHOLD ? styles.badgeStrong : styles.badgeSoft)}>
        <span className="sr-only">적합도 </span>
        {team.fitScore}% 적합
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
  const rings = parseRingItems(user.highlights);
  const maxYears = Math.max(1, ...rings.map((ring) => ring.years));
  const podium = ranking.entries.slice(0, 3);
  const me = myIndex >= 0 ? ranking.entries[myIndex] : undefined;

  const heroStyle = {
    '--hero-pc': `url(${IMAGES.homeHeroBgPc})`,
    '--hero-mobile': `url(${IMAGES.homeHeroBgMobile})`,
  } as CSSProperties;
  const storyStyle = {
    '--story-pc': `url(${IMAGES.homeStoryBgPc})`,
    '--story-mobile': `url(${IMAGES.homeStoryBgMobile})`,
  } as CSSProperties;

  return (
    <div className={styles.page}>
      {/* 1. 첫 화면: 나이테 배경 그림 위에 이름 · 유형 · 핵심 수치, 오른쪽에 경험 카드 */}
      <section className={styles.hero} style={heroStyle}>
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <h1 tabIndex={-1}>
              <span className={styles.heroName}>{user.name} 님은</span>{' '}
              <span className={styles.heroType}>{user.clusterName}입니다</span>
            </h1>
            <dl className={styles.scores}>
              <div className={cx(styles.score, styles.scoreLead)}>
                <dt>경험 점수</dt>
                <dd>
                  {formatNumber(user.experienceScore)}
                  <small>점</small>
                </dd>
              </div>
              <div className={styles.score}>
                <dt>신뢰 지수</dt>
                <dd>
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
          <div className={styles.cardFrame}>
            <FallbackImage src={IMAGES.homeHero} alt="" className={styles.card} />
          </div>
        </div>
      </section>

      <div className={styles.body}>
        {/* 2. 경험 나이테(경험 구성) + 나의 랭킹 */}
        <div className={styles.overview}>
          <section className={styles.rings} aria-labelledby="home-rings-title">
            <h2 id="home-rings-title" className={styles.sectionTitle}>
              경험 나이테
            </h2>
            <div className={styles.ringBlock}>
              <ExperienceRings items={rings} className={styles.ringChart} />
              <ul className={styles.legend} aria-label="주요 경험">
                {user.highlights.map((highlight) => {
                  const ringIndex = rings.findIndex((ring) => ring.label === highlight);
                  const ring = ringIndex >= 0 ? rings[ringIndex] : undefined;
                  return (
                    <li key={highlight}>
                      <span className={styles.legendLabel}>{highlight}</span>
                      <span className={styles.legendBar} aria-hidden="true">
                        <i
                          style={{
                            width: `${ring ? (ring.years / maxYears) * 100 : 0}%`,
                            background: ringColor(Math.max(ringIndex, 0)),
                          }}
                        />
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          <section className={styles.rank} aria-label="나의 랭킹">
            <div className={styles.rankHead}>
              <h2 className={styles.sectionTitle}>나의 랭킹</h2>
              <p>{ranking.clusterName} 기준</p>
            </div>
            {me && (
              <div className={styles.myrank}>
                <b>
                  {myIndex + 1}
                  <small>위</small>
                </b>
                <p>
                  전체 {formatNumber(ranking.totalMembers)}명 중
                  <span className={styles.trend}>
                    <Icon name="trendUp" size={16} />
                    {weeklyChangeText(ranking.weeklyChange)}
                  </span>
                </p>
              </div>
            )}
            <ol className={styles.podium} aria-label="상위 3명">
              {podium.map((entry, index) => (
                <li key={entry.name}>
                  <span className={styles.podiumRank}>{index + 1}</span>
                  <span className={styles.podiumName}>{entry.name}</span>
                  <span className={styles.podiumScore}>{formatNumber(entry.score)}점</span>
                </li>
              ))}
            </ol>
            <ButtonLink to={PATHS.ranking} variant="line">
              나의 랭킹 보기
            </ButtonLink>
          </section>
        </div>

        {/* 3. 추천 기회 */}
        <div className={styles.grid}>
          <Panel title="개인 미션" subtitle="경험에 맞춰 고른 미션" to={PATHS.missions} count={missions.length}>
            {missions.map((mission) => (
              <MissionItem key={mission.id} mission={mission} />
            ))}
          </Panel>
          <Panel
            title="팀 프로젝트"
            subtitle="비슷한 경험을 가진 분들과 함께하는 프로젝트"
            to={PATHS.teams}
            count={teams.length}
          >
            {teams.map((team) => (
              <TeamItem key={team.id} team={team} />
            ))}
          </Panel>
        </div>
      </div>

      {/* 4. 이야기 띠: 책 · 펜 · 마이크 그림 위 */}
      <section className={styles.story} style={storyStyle} aria-labelledby="home-story-title">
        <div className={styles.storyInner}>
          <h2 id="home-story-title">
            살아온 이야기는
            <br />한 권의 책이 됩니다
          </h2>
          <p>말로 들려주시면 AI가 에세이, 영상 콘텐츠, 자기계발서로 정리해 드립니다.</p>
          <ButtonLink to={PATHS.story} variant="gold">
            나만의 이야기 만들기
            <Icon name="arrowRight" size={18} />
          </ButtonLink>
        </div>
      </section>
    </div>
  );
}
