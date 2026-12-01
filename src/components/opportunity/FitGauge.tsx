import styles from './OpportunityCard.module.css';

/** 적합도(%)를 원형 게이지로 표시. 숫자는 화면 읽기 프로그램용 문구로도 제공한다. */
export function FitGauge({ value, label, size = 72 }: { value: number; label: string; size?: number }) {
  const radius = 15.5;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={styles.gauge} style={{ width: size, height: size }}>
      <svg viewBox="0 0 36 36" aria-hidden="true" focusable="false">
        <circle cx="18" cy="18" r={radius} className={styles.gaugeTrack} />
        <circle
          cx="18"
          cy="18"
          r={radius}
          className={styles.gaugeValue}
          strokeDasharray={`${(clamped / 100) * circumference} ${circumference}`}
        />
      </svg>
      <span className={styles.gaugeText} aria-hidden="true">
        {clamped}
        <small>%</small>
      </span>
      <span className="sr-only">
        {label} {clamped}%
      </span>
    </div>
  );
}
