import type { CSSProperties } from 'react';
import { ExperienceCard } from '../../components/experience/ExperienceCard';
import { EXPERIENCE_ART_IMAGES } from '../../config/assets';
import { resolveArtId } from '../../config/experienceTypes';
import { PATHS } from '../../config/routes';
import { TIMINGS } from '../../config/timings';
import { ANALYZING_STAGES } from '../../data/mock/onboarding';
import { usePreloadImages } from '../../hooks/usePreloadImages';
import { formatNumber } from '../../lib/format';
import { cx } from '../../lib/cx';
import type { SampleCard } from '../../types/domain';
import { useOnboardingData } from '../../app/routeData';
import { NextLink, OnboardingStage } from './OnboardingStage';
import { useAnalysis } from './useAnalysis';
import { useCardCrossfade } from './useCardCrossfade';
import styles from './AnalyzingScreen.module.css';

/** fade: 교차 중 나타나는 카드(in) · 사라지는 카드(out) · 그대로 있는 카드(undefined) */
function SampleCardView({ card, fade }: { card: SampleCard; fade: string | undefined }) {
  if (card.kind === 'experience') {
    // 유형 이름 · 설명은 그림 안에 있으므로 아래 줄에는 다시 쓰지 않는다 (동일 군집 비율만)
    return (
      <article className={cx(styles.fcard, fade)} data-card={card.id}>
        <div className={styles.fcMedia}>
          <ExperienceCard card={card.card} variant="example" decorative className={styles.fcArt} />
        </div>
        <div className={styles.fcStrip}>
          <div>
            <em>AI 경험 군집</em>
            <p>같은 경험군에 속한 이용자</p>
          </div>
          <b>
            {card.sameClusterPercent}%<small>동일 군집</small>
          </b>
        </div>
      </article>
    );
  }
  return (
    <article className={cx(styles.fcard, styles.profileCard, fade)} data-card={card.id}>
      <div className={styles.fpTop}>
        <div className={styles.fpAvatar}>{card.initial}</div>
        <div>
          <h3>{card.name}</h3>
          <p>
            {card.age}세 · {card.region}
          </p>
        </div>
        <span className={styles.fpTag}>{card.clusterName}</span>
      </div>
      <div className={styles.fpChips}>
        {card.chips.map((chip) => (
          <span key={chip}>{chip}</span>
        ))}
      </div>
      <div className={styles.fpStats}>
        <div className={styles.fpStat}>
          <em>경험 카드</em>
          <b>{card.cardCount}장</b>
        </div>
        <div className={styles.fpStat}>
          <em>Experience</em>
          <b>{formatNumber(card.experienceScore)}</b>
        </div>
        <div className={styles.fpStat}>
          <em>Trust</em>
          <b>{card.trustScore}%</b>
        </div>
      </div>
    </article>
  );
}

/**
 * 2단계 — AI 분석 로딩 (시연 화면).
 * - 분석 진행(useAnalysis)과 카드 교차 연출(useCardCrossfade)은 서로 독립이다.
 *   카드는 분석이 끝날 때까지 같은 자리에서 반복해서 교차하고, 완료는 분석 응답으로만 정해진다.
 * ⚠️ 실제 분석은 수행하지 않는다. mock 은 TIMINGS.mockAnalysisMs 뒤 고정된 결과로 넘어간다.
 */
export function AnalyzingScreen() {
  const { onboarding, user } = useOnboardingData();
  const cards = onboarding.sampleCards;
  const { progress, stageIndex, done } = useAnalysis(ANALYZING_STAGES.length);
  const { current, previous } = useCardCrossfade(cards.length, {
    intervalMs: TIMINGS.analyzingCardMs,
    fadeMs: TIMINGS.analyzingCrossfadeMs,
    active: !done,
  });
  // 카드가 바뀔 때 그림이 늦게 뜨지 않도록 예시 그림을 미리 불러온다
  usePreloadImages(
    cards.flatMap((card) => (card.kind === 'experience' ? [EXPERIENCE_ART_IMAGES[resolveArtId(card.card, 'example')]] : [])),
  );
  const stageText = ANALYZING_STAGES[stageIndex] ?? '';
  const doneText = `경험자산 카드 ${user.assets.length}장이 만들어졌습니다`;

  return (
    <OnboardingStage step={2}>
      {/* 화면 읽기 프로그램용 진행 알림 (항상 존재해야 변경이 읽힌다) */}
      <p className="sr-only" role="status">
        {done ? `AI 군집 및 프로필 설정이 완료되었습니다. ${doneText}` : stageText}
      </p>

      {!done ? (
        <div>
          {/* 고정된 카드 영역: 이전 카드와 다음 카드를 같은 자리에 겹쳐 두고 투명도만 교차한다 */}
          <div className={styles.cardStage} aria-hidden="true" style={{ '--fade-ms': `${TIMINGS.analyzingCrossfadeMs}ms` } as CSSProperties}>
            {cards.map((card, index) => {
              if (index === previous) return <SampleCardView key={card.id} card={card} fade={styles.fadeOut} />;
              if (index === current) {
                return <SampleCardView key={card.id} card={card} fade={previous === null ? undefined : styles.fadeIn} />;
              }
              return null;
            })}
          </div>

          <h1 className={styles.loadTitle} tabIndex={-1}>
            AI 군집 및 프로필을 생성중 입니다...
          </h1>
          <p className={styles.loadStatus}>
            <span key={stageIndex} className={styles.statusText}>
              {stageText}
            </span>
          </p>
          <div
            className={styles.bar}
            role="progressbar"
            aria-label="분석 진행률"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
          >
            <i style={{ width: `${progress}%` }} />
          </div>
        </div>
      ) : (
        <div>
          <div className={styles.check} aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M4 12.5 9.5 18 20 6.5" />
            </svg>
          </div>
          <h1 className={styles.loadTitle} tabIndex={-1}>
            AI 군집 및 프로필 설정이
            <br />
            완료되었습니다.
          </h1>
          <p className={cx(styles.loadStatus, styles.loadStatusDone)}>{doneText}</p>
          <NextLink to={PATHS.cluster} visible />
        </div>
      )}
    </OnboardingStage>
  );
}
