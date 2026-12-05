import { cx } from '../../lib/cx';
import { ringColor, type RingItem } from './ringItems';
import styles from './ExperienceRings.module.css';

/**
 * 나이테 그래프 (디자인 v3 의 대표 요소, 2026-12-06)
 * 회원의 경험 연수(예: "경북 안동 45년")를 실제 나무 나이테처럼 그린다.
 * - 가는 선: 5년마다 한 겹 (가장 긴 경험까지)
 * - 굵은 고리: 경험 하나 = 고리 하나, 반지름 = 그 경험의 햇수
 * 정보는 옆의 목록(범례)이 글자로 전달하고, 그림은 장식(aria-hidden)이다.
 */

const RADIUS = 100;

/** 살짝 불규칙한 원 — 같은 입력이면 항상 같은 모양(무작위 없음) */
function ringPath(r: number, seed: number): string {
  const steps = 72;
  const points: string[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = (i / steps) * Math.PI * 2;
    const wobble = 1 + 0.018 * Math.sin(3 * t + seed) + 0.009 * Math.sin(7 * t + seed * 1.7);
    const x = Math.cos(t) * r * wobble;
    const y = Math.sin(t) * r * wobble;
    points.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return `${points.join(' ')}Z`;
}

export function ExperienceRings({ items, className }: { items: RingItem[]; className?: string | undefined }) {
  const maxYears = Math.max(5, ...items.map((item) => item.years));
  const yearlyLines = Array.from({ length: Math.floor(maxYears / 5) }, (_, index) => (index + 1) * 5);
  const scale = (years: number) => (years / maxYears) * RADIUS;

  return (
    <svg className={cx(styles.rings, className)} viewBox="-112 -112 224 224" aria-hidden="true" focusable="false">
      {yearlyLines.map((years, index) => (
        <path key={`y${years}`} d={ringPath(scale(years), index * 0.9)} className={styles.yearLine} />
      ))}
      {items.map((item, index) => (
        <path
          key={item.label}
          d={ringPath(scale(item.years), index * 2.3 + 0.4)}
          className={styles.ring}
          style={{
            stroke: ringColor(index),
            animationDelay: `${120 + index * 140}ms`,
          }}
          pathLength={1}
        />
      ))}
      <circle r="3.5" className={styles.pith} />
    </svg>
  );
}

/** 어두운 띠의 장식 무늬: 같은 나이테 선을 겹겹이 (글자 뒤 장식, 화면 읽기 프로그램에서 숨김) */
export function RingTexture({ className }: { className?: string | undefined }) {
  const rings = Array.from({ length: 11 }, (_, index) => (index + 1) * 9);
  return (
    <svg className={className} viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
      {rings.map((r, index) => (
        <path
          key={r}
          d={ringPath(r, index * 1.3)}
          fill="none"
          stroke="currentColor"
          strokeWidth={index % 4 === 3 ? 1.4 : 0.6}
        />
      ))}
    </svg>
  );
}
