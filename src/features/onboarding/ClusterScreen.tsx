import { FallbackImage } from '../../components/ui/FallbackImage';
import { PATHS } from '../../config/routes';
import { TIMINGS } from '../../config/timings';
import { useDelayedReveal } from '../../hooks/useDelayedReveal';
import { useOnboardingData } from '../../app/routeData';
import { NextLink, OnboardingStage } from './OnboardingStage';
import styles from './ClusterScreen.module.css';

/** 3단계 — 배정된 AI 군집 결과 (현재 시연용 고정 결과) */
export function ClusterScreen() {
  const { clusterResult: cluster } = useOnboardingData().onboarding;
  const showNext = useDelayedReveal(TIMINGS.clusterRevealMs);

  return (
    <OnboardingStage step={3}>
      <p className={styles.lead}>당신의 AI 군집은</p>

      <div className={styles.card}>
        <FallbackImage
          src={cluster.imageUrl}
          alt={cluster.imageAlt}
          className={styles.photo}
          fallback={<div className={styles.fallback} />}
        />
        <div className={styles.scrim} aria-hidden="true" />
        <div className={styles.body}>
          <h1 className={styles.name} tabIndex={-1}>
            {cluster.name}
          </h1>
          <ul className={styles.tags} aria-label="군집 특징">
            {cluster.tags.map((tag) => (
              <li key={tag} className={styles.tag}>
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.stat}>
        <b>{cluster.sameClusterPercent}%</b>
        <span>회원님과 동일한 군집 인원</span>
      </div>

      <p className={styles.note}>
        한 사람은 하나의 군집에만 속하지 않습니다. 활동이 쌓이면 새로운 경험군이 함께 열립니다.
      </p>

      <NextLink to={PATHS.profile} visible={showNext} />
    </OnboardingStage>
  );
}
