import type { ReactNode } from 'react';
import { ONBOARDING_FLOW, SITE_NAME, SITE_TAGLINE, type AppPath } from '../../config/routes';
import { ButtonLink } from '../../components/ui/Button';
import { FallbackImage } from '../../components/ui/FallbackImage';
import { IMAGES } from '../../config/assets';
import { cx } from '../../lib/cx';
import styles from './OnboardingStage.module.css';

interface OnboardingStageProps {
  /** 1부터 시작하는 현재 단계 */
  step: number;
  /** true 면 위 여백을 줄여 내용을 위로 올린다 (PC에서 큰 그림 + '다음' 버튼을 한 화면에 담을 때) */
  raised?: boolean;
  footer?: ReactNode;
  children: ReactNode;
}

/** 온보딩 화면 공통 틀: 위쪽 줄(로고 · 이름 · 부제목 | 단계 표시) + 본문 + 하단 안내 */
export function OnboardingStage({ step, raised = false, footer, children }: OnboardingStageProps) {
  const total = ONBOARDING_FLOW.length;
  return (
    <div className={cx(styles.stage, raised && styles.raised)}>
      <div className={styles.topbar}>
        <div className={styles.brandmark} aria-hidden="true">
          <FallbackImage src={IMAGES.logo} alt="" className={styles.logo} fallback={null} />
          <span className={styles.brandText}>
            <span className={styles.brandName}>{SITE_NAME}</span>
            <span className={styles.brandTagline}>{SITE_TAGLINE}</span>
          </span>
        </div>
        <div className={styles.progress}>
          <span className={styles.stepText} aria-hidden="true">
            {step} / {total}
          </span>
          <div className={styles.steps} role="img" aria-label={`전체 ${total}단계 중 ${step}단계`}>
            {ONBOARDING_FLOW.map((path, index) => (
              <i key={path} className={cx(index < step && styles.on)} />
            ))}
          </div>
        </div>
      </div>
      {children}
      {footer && <p className={styles.stageFoot}>{footer}</p>}
    </div>
  );
}

interface NextLinkProps {
  to: AppPath;
  /** false 면 보이지 않고, 키보드·화면 읽기 프로그램에서도 건너뛴다 */
  visible: boolean;
  compact?: boolean;
  label?: string;
}

/** 일정 시간 뒤 나타나는 '다음' 버튼 */
export function NextLink({ to, visible, compact = false, label = '다음' }: NextLinkProps) {
  return (
    <div className={cx(styles.next, compact && styles.compact, visible && styles.show)} inert={!visible}>
      <ButtonLink to={to} variant="lg">
        {label}
      </ButtonLink>
    </div>
  );
}
