import { FallbackImage } from '../../components/ui/FallbackImage';
import { PATHS } from '../../config/routes';
import { TIMINGS } from '../../config/timings';
import { ANALYZING_STAGES } from '../../data/mock/onboarding';
import { useLoadingSequence } from '../../hooks/useLoadingSequence';
import { formatNumber } from '../../lib/format';
import { cx } from '../../lib/cx';
import type { SampleCard } from '../../types/domain';
import { useOnboardingData } from '../../app/routeData';
import { NextLink, OnboardingStage } from './OnboardingStage';
import styles from './AnalyzingScreen.module.css';

/**
 * 카드 더미에서의 위치 (현재 카드 기준 몇 번째 뒤인지).
 * 0: 맨 앞(크게)  1·2: 뒤에서 위로 살짝 보임  마지막: 방금 지나간 카드(옆으로 비켜나 맨 뒤로 들어감)
 * 첫 화면(current 0)에서는 아직 지나간 카드가 없으므로 마지막 카드도 숨김으로 둔다.
 */
function deckPosition(index: number, current: number, total: number): string | undefined {
  const offset = (index - current + total) % total;
  if (offset === 0) return styles.pos0;
  if (offset === 1) return styles.pos1;
  if (offset === 2) return styles.pos2;
  if (offset === total - 1 && current > 0) return styles.posLeaving;
  return styles.posHidden;
}

function SampleCardView({ card, position }: { card: SampleCard; position: string | undefined }) {
  if (card.kind === 'cluster') {
    return (
      <article className={cx(styles.fcard, position)}>
        <div className={styles.fcMedia}>
          <FallbackImage
            src={card.imageUrl}
            alt=""
            className={styles.fcImg}
            fallback={<div className={styles.fcFallback} />}
          />
        </div>
        <div className={styles.fcStrip}>
          <div>
            <em>AI 경험 군집</em>
            <h3>{card.name}</h3>
          </div>
          <b>
            {card.sameClusterPercent}%<small>동일 군집</small>
          </b>
        </div>
      </article>
    );
  }
  return (
    <article className={cx(styles.fcard, styles.profileCard, position)}>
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
 * ⚠️ 실제 분석은 수행하지 않는다. 15초 연출 후 고정된 결과로 넘어간다.
 */
export function AnalyzingScreen() {
  const { onboarding, user } = useOnboardingData();
  const cards = onboarding.sampleCards;
  const { progress, stageIndex, cardIndex, done } = useLoadingSequence({
    totalMs: TIMINGS.analyzingTotalMs,
    tickMs: TIMINGS.analyzingTickMs,
    stageCount: ANALYZING_STAGES.length,
    cardCount: cards.length,
  });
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
          <div className={styles.cardStage} aria-hidden="true">
            {cards.map((card, index) => (
              <SampleCardView key={card.id} card={card} position={deckPosition(index, cardIndex, cards.length)} />
            ))}
          </div>

          <h1 className={styles.loadTitle} tabIndex={-1}>
            AI 군집 및 프로필을 생성중 입니다...
          </h1>
          <p className={styles.loadStatus}>{stageText}</p>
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
