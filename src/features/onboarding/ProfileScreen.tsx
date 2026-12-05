import { PATHS } from '../../config/routes';
import { TIMINGS } from '../../config/timings';
import { useDelayedReveal } from '../../hooks/useDelayedReveal';
import { Icon } from '../../components/ui/Icon';
import { formatNumber } from '../../lib/format';
import { useOnboardingData } from '../../app/routeData';
import { NextLink, OnboardingStage } from './OnboardingStage';
import styles from './ProfileScreen.module.css';

/** 4단계 — AI 프로필 완성 (시연용 가상 회원) */
export function ProfileScreen() {
  const { user } = useOnboardingData();
  const showNext = useDelayedReveal(TIMINGS.profileRevealMs);

  const stats = [
    { label: '경험자산 카드', value: String(user.assets.length), unit: '장' },
    {
      label: '경험 점수',
      value: formatNumber(user.experienceScore),
      unit: '점',
    },
    { label: '신뢰 지수', value: String(user.trustScore), unit: '%' },
    {
      label: '연결 가능 미션',
      value: String(user.connectableMissionCount),
      unit: '건',
    },
  ];

  return (
    <OnboardingStage step={4}>
      <h1 className={styles.doneBadge} tabIndex={-1}>
        <Icon name="check" size={18} /> AI 프로필 작성이 완료되었습니다
      </h1>

      <section className={styles.profile} aria-label={`${user.name} 님의 AI 프로필`}>
        <div className={styles.top}>
          <div className={styles.avatar} aria-hidden="true">
            {user.initial}
          </div>
          <div className={styles.identity}>
            <h2>{user.name}</h2>
            <p>
              {user.age}세 · {user.regionFull} · {user.joinedLabel}
            </p>
          </div>
          <div className={styles.badge}>{user.clusterName}</div>
        </div>

        <dl className={styles.stats}>
          {stats.map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <dt>{stat.label}</dt>
              <dd>
                {stat.value}
                <small>{stat.unit}</small>
              </dd>
            </div>
          ))}
        </dl>

        <div className={styles.body}>
          <h3 className={styles.heading}>대화에서 찾아낸 경험자산</h3>
          <ul className={styles.cards}>
            {user.assets.map((asset) => (
              <li key={asset.id} className={styles.card}>
                <i>{asset.category}</i>
                <h4>{asset.title}</h4>
                <p>{asset.detail}</p>
              </li>
            ))}
          </ul>
          <p className={styles.foot}>
            이 프로필은 회원님이 직접 고치실 수 있습니다. 원문 대화는 그대로 보관되며, 어떤 항목을 기업에 공개할지는
            회원님이 정하십니다.
          </p>
        </div>
      </section>

      <NextLink to={PATHS.home} visible={showNext} />
    </OnboardingStage>
  );
}
