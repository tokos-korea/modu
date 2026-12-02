import type { CSSProperties } from 'react';
import { EXPERIENCE_ART_IMAGES } from '../../config/assets';
import { ART_HEIGHT, ART_WIDTH, EXPERIENCE_CARD_LAYOUTS, type TextSlot } from '../../config/experienceCardLayouts';
import { EXPERIENCE_TYPES, resolveArtId, type ExperienceArtVariant } from '../../config/experienceTypes';
import { cx } from '../../lib/cx';
import { fitFontSize } from '../../lib/fitText';
import type { ExperienceCardData } from '../../types/domain';
import { FallbackImage } from '../ui/FallbackImage';
import styles from './ExperienceCard.module.css';

interface ExperienceCardProps {
  card: ExperienceCardData;
  /**
   * card    : 테두리까지 포함된 경험 카드 본 규격 (기본)
   * example : 테두리 없는 예시 그림 (로딩 화면용). 예시 그림이 없는 유형은 본 규격을 쓴다.
   */
  variant?: ExperienceArtVariant;
  /** 장식으로만 쓸 때(로딩 화면 등) 화면 읽기 프로그램에서 숨긴다 */
  decorative?: boolean;
  className?: string | undefined;
}

/** 빈 값 · 공백은 "없음"으로 본다 */
function clean(value: string | undefined): string {
  return value?.trim() ?? '';
}

function slotStyle(slot: TextSlot, text: string): CSSProperties {
  return {
    '--x': `${(slot.x / ART_WIDTH) * 100}%`,
    '--y': `${(slot.y / ART_HEIGHT) * 100}%`,
    '--w': `${(slot.maxWidth / ART_WIDTH) * 100}%`,
    '--fs': fitFontSize(text, slot.fontSize, slot.maxWidth),
    '--fw': slot.fontWeight,
  } as CSSProperties;
}

function SlotText({ slot, text }: { slot: TextSlot; text: string }) {
  return (
    <span
      className={cx(styles.text, slot.align === 'center' && styles.center)}
      style={slotStyle(slot, text)}
      title={text}
    >
      {text}
    </span>
  );
}

/**
 * 나이태 경험 카드.
 * 로고 · 제목 · 설명 · 아이콘 · 공란은 모두 그림에 들어 있고, 이 컴포넌트는 그림의 빈 6칸
 * (키워드 3 · 경험 기간 · 주요 활동 지역 · 주요 경험 분야)에 데이터만 얹는다.
 * 좌표는 그림별 설정(config/experienceCardLayouts.ts)을 쓰며, 값이 없는 칸은 비워 둔다.
 */
export function ExperienceCard({ card, variant = 'card', decorative = false, className }: ExperienceCardProps) {
  const type = EXPERIENCE_TYPES[card.experienceType];
  const artId = resolveArtId(card, variant);
  const layout = EXPERIENCE_CARD_LAYOUTS[artId];
  const keywords = card.keywords
    .map((keyword) => keyword.trim())
    .filter(Boolean)
    .slice(0, layout.keywords.length);
  const bottom = [
    { label: '경험 기간', value: clean(card.duration), slot: layout.duration },
    { label: '주요 활동 지역', value: clean(card.region), slot: layout.region },
    { label: '주요 경험 분야', value: clean(card.expertise), slot: layout.expertise },
  ];

  return (
    <figure
      className={cx(styles.card, artId.startsWith('example-') ? undefined : styles.framed, className)}
      aria-hidden={decorative || undefined}
      data-art={artId}
    >
      <FallbackImage
        src={EXPERIENCE_ART_IMAGES[artId]}
        alt={decorative ? '' : `${type.label} 경험 카드 — ${type.description}`}
        className={styles.art}
        fallback={<div className={styles.artFallback} />}
      />
      <figcaption className={styles.layer}>
        {keywords.length > 0 ? (
          <ul aria-label="경험 키워드">
            {keywords.map((keyword, index) => {
              const slot = layout.keywords[index];
              return slot ? (
                <li key={`${index}-${keyword}`}>
                  <SlotText slot={slot} text={keyword} />
                </li>
              ) : null;
            })}
          </ul>
        ) : (
          <p className="sr-only">경험 키워드 미등록</p>
        )}
        <dl>
          {bottom.map((item) => (
            <div key={item.label}>
              <dt className="sr-only">{item.label}</dt>
              <dd>
                {item.value ? <SlotText slot={item.slot} text={item.value} /> : <span className="sr-only">미등록</span>}
              </dd>
            </div>
          ))}
        </dl>
      </figcaption>
    </figure>
  );
}
