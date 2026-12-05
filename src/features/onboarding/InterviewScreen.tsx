import { useState } from 'react';
import { FallbackImage } from '../../components/ui/FallbackImage';
import { IMAGES } from '../../config/assets';
import { PATHS } from '../../config/routes';
import { WAVE_BAR_COUNT } from '../../config/display';
import { TIMINGS } from '../../config/timings';
import { useDelayedReveal } from '../../hooks/useDelayedReveal';
import { NextLink, OnboardingStage } from './OnboardingStage';
import styles from './InterviewScreen.module.css';

/** 음파 막대마다 무작위 속도·지연 (마운트 시 한 번만 계산) */
function createWaveBars() {
  return Array.from({ length: WAVE_BAR_COUNT }, () => ({
    duration: `${(0.55 + Math.random() * 0.75).toFixed(2)}s`,
    delay: `${(Math.random() * 1.1).toFixed(2)}s`,
  }));
}

/** 이미지가 없을 때 대신 그리는 기본 로봇 */
function RobotIllustration() {
  return (
    <svg className={styles.bot} viewBox="0 0 120 120" aria-hidden="true">
      <g fill="none" stroke="#FFFDF6" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        <line x1="60" y1="17" x2="60" y2="31" />
        <rect x="25" y="31" width="70" height="57" rx="21" />
        <path d="M25 52h-7a5 5 0 0 0-5 5v7a5 5 0 0 0 5 5h7" />
        <path d="M95 52h7a5 5 0 0 1 5 5v7a5 5 0 0 1-5 5h-7" />
        <path d="M48 72q12 9 24 0" />
      </g>
      <circle className={styles.antenna} cx="60" cy="12" r="5" fill="#FFD37A" />
      <circle className={styles.eye} cx="47" cy="55" r="6.4" fill="#FFD37A" />
      <circle className={`${styles.eye} ${styles.eyeRight}`} cx="73" cy="55" r="6.4" fill="#FFD37A" />
    </svg>
  );
}

/**
 * 1단계 — AI 경험 인터뷰 (시연 화면).
 * ⚠️ 실제 음성 녹음·인식은 구현되어 있지 않다. 화면 연출만 재현한다.
 */
export function InterviewScreen() {
  const [waveBars] = useState(createWaveBars);
  const showNext = useDelayedReveal(TIMINGS.interviewRevealMs);

  return (
    <OnboardingStage step={1} footer="편하게 말씀하시면 됩니다. 다 마치시면 다음으로 넘어가세요.">
      <div className={styles.orbWrap}>
        <div className={styles.spinTrack} aria-hidden="true" />
        <div className={styles.spinRing} aria-hidden="true" />
        <div className={styles.orb}>
          <FallbackImage
            mode="reveal"
            src={IMAGES.aiGuideRobot}
            alt="AI 상담 로봇"
            className={styles.botImg}
            fallback={<RobotIllustration />}
          />
        </div>
      </div>

      <div className={styles.wave} aria-hidden="true">
        {waveBars.map((bar, index) => (
          <span
            key={index}
            style={{
              animationDuration: bar.duration,
              animationDelay: bar.delay,
            }}
          />
        ))}
      </div>

      <h1 className={styles.ask} tabIndex={-1}>
        어떤 삶을 살아오셨습니까?
      </h1>

      <div className={styles.listening}>
        <b aria-hidden="true" /> 듣고 있습니다
      </div>

      <NextLink to={PATHS.analyzing} visible={showNext} compact />
    </OnboardingStage>
  );
}
