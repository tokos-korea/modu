import { ExperienceCard } from '../../components/experience/ExperienceCard';
import { EXPERIENCE_TYPES } from '../../config/experienceTypes';
import { PREVIEW_EDGE_CASES, PREVIEW_EXPERIENCE_CARDS } from '../../data/mock/experienceCards';
import { MOCK_ONBOARDING } from '../../data/mock/onboarding';
import type { ExperienceCardData } from '../../types/domain';
import styles from './ExperienceCardPreview.module.css';

function Caption({ title, card }: { title: string; card: ExperienceCardData }) {
  const parts = [card.keywords.join(' · ') || '키워드 없음', card.duration, card.region, card.expertise].filter(Boolean);
  return (
    <figcaption className={styles.caption}>
      <strong>{title}</strong>
      <span>{parts.join(' / ')}</span>
    </figcaption>
  );
}

/**
 * ⚠️ 개발 모드 전용 확인 화면 (npm run dev → /dev/experience-cards). 배포 빌드에는 포함되지 않는다.
 * 경험 카드 12종 · 로딩 화면 예시 5종 · 데이터 누락/긴 글자 예외를 한 화면에서 확인한다.
 */
export function ExperienceCardPreview() {
  const examples = MOCK_ONBOARDING.sampleCards.flatMap((sample) => (sample.kind === 'experience' ? [sample.card] : []));
  return (
    <main id="main" className={styles.page}>
      <h1 tabIndex={-1}>경험 카드 미리보기 (개발 모드 전용)</h1>
      <p className={styles.note}>테스트용 가상 데이터입니다. 실제 회원 데이터가 아닙니다.</p>

      <h2>경험 카드 12종 (본 규격 그림)</h2>
      <div className={styles.grid}>
        {PREVIEW_EXPERIENCE_CARDS.map((card) => (
          <figure key={card.id} className={styles.item} data-preview={card.experienceType}>
            <ExperienceCard card={card} />
            <Caption title={EXPERIENCE_TYPES[card.experienceType].label} card={card} />
          </figure>
        ))}
      </div>

      <h2>로딩 화면 예시 5종 (테두리 없는 예시 그림)</h2>
      <div className={styles.grid}>
        {examples.map((card) => (
          <figure key={card.id} className={styles.item} data-preview={`example-${card.experienceType}`}>
            <ExperienceCard card={card} variant="example" />
            <Caption title={`${EXPERIENCE_TYPES[card.experienceType].label} (예시)`} card={card} />
          </figure>
        ))}
      </div>

      <h2>예외 처리</h2>
      <div className={styles.grid}>
        {PREVIEW_EDGE_CASES.map(({ label, card }) => (
          <figure key={card.id} className={styles.item} data-preview={card.id}>
            <ExperienceCard card={card} />
            <Caption title={label} card={card} />
          </figure>
        ))}
      </div>

      <h2>작은 크기 (휴대폰 폭 비례 확인)</h2>
      <div className={styles.small}>
        {PREVIEW_EXPERIENCE_CARDS.slice(0, 3).map((card) => (
          <ExperienceCard key={card.id} card={card} />
        ))}
      </div>
    </main>
  );
}
