import { isExperienceTypeId } from '../../config/experienceTypes';
import type { ExperienceCardData } from '../../types/domain';

/**
 * ⚠️ 가정한 AI API 응답 형식 (아직 API 없음). 실제 형식이 정해지면 이 타입과 아래 변환만 고친다.
 * 화면(ExperienceCard)은 항상 ExperienceCardData 만 받으므로 수정할 필요가 없다.
 */
export interface ExperienceCardDto {
  id: string | number;
  experience_type: string;
  keywords?: (string | null)[] | null;
  /** 경험 기간(년) — 숫자로 올 수도, "38년" 같은 문자열로 올 수도 있다고 가정 */
  duration_years?: number | string | null;
  region?: string | null;
  expertise?: string | null;
}

const MAX_KEYWORDS = 3;

function text(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed ? trimmed : undefined;
}

function duration(value: ExperienceCardDto['duration_years']): string | undefined {
  if (typeof value === 'number') return Number.isFinite(value) && value > 0 ? `${Math.round(value)}년` : undefined;
  return text(value);
}

/**
 * API 응답 한 건 → 경험 카드 데이터.
 * 알 수 없는 유형이면 null (카드를 만들지 않는다). 비어 있는 값은 채우지 않고 빼 둔다.
 */
export function toExperienceCardData(dto: ExperienceCardDto): ExperienceCardData | null {
  if (!isExperienceTypeId(dto.experience_type)) return null;
  const card: ExperienceCardData = {
    id: String(dto.id),
    experienceType: dto.experience_type,
    keywords: (dto.keywords ?? [])
      .map(text)
      .filter((k): k is string => k !== undefined)
      .slice(0, MAX_KEYWORDS),
  };
  const durationText = duration(dto.duration_years);
  const region = text(dto.region);
  const expertise = text(dto.expertise);
  if (durationText) card.duration = durationText;
  if (region) card.region = region;
  if (expertise) card.expertise = expertise;
  return card;
}

/** 여러 건 변환 — 변환할 수 없는 항목은 건너뛴다 */
export function toExperienceCards(dtos: readonly ExperienceCardDto[]): ExperienceCardData[] {
  return dtos.map(toExperienceCardData).filter((card): card is ExperienceCardData => card !== null);
}
