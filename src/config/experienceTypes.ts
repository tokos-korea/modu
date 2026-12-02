import type { ExampleArtTypeId, ExperienceArtId } from './assets';
import type { ExperienceCardData, ExperienceTypeId } from '../types/domain';

/**
 * 나이태 경험 유형 12종 정리.
 * ⚠️ 경험 유형 자동 분류 기능은 아직 없다 — 향후 AI 분류 결과(유형 ID)를 이 목록과 연결한다.
 * 이름 · 설명은 경험 카드 그림 안에 적힌 문구와 같다 (그림 설명 · 화면 읽기 프로그램용).
 */
export interface ExperienceTypeInfo {
  id: ExperienceTypeId;
  /** 유형 이름 (그림 속 제목) */
  label: string;
  /** 유형 기본 설명 (그림 속 설명 문구) */
  description: string;
  /** 경험 카드 그림 (테두리 포함 본 규격) */
  cardArt: ExperienceArtId;
  /** 테두리 없는 예시 그림 — 있는 유형만 (로딩 화면 예시용) */
  exampleArt?: `example-${ExampleArtTypeId}`;
}

export const EXPERIENCE_TYPES: Record<ExperienceTypeId, ExperienceTypeInfo> = {
  regional: {
    id: 'regional',
    label: '지역 경험자형',
    description: '오랜 거주와 생활 경험으로 지역의 변화와 가치를 잘 아는 전문가',
    cardArt: 'regional',
    exampleArt: 'example-regional',
  },
  craft: {
    id: 'craft',
    label: '연륜 기술형',
    description: '오랜 실무 경험으로 쌓은 숙련된 기술과 현장 노하우를 가진 전문가',
    cardArt: 'craft',
    exampleArt: 'example-craft',
  },
  heritage: {
    id: 'heritage',
    label: '생활문화 전승형',
    description: '오랜 삶 속에서 지켜온 생활문화와 지혜를 다음 세대에 전하는 전문가',
    cardArt: 'heritage',
  },
  care: {
    id: 'care',
    label: '돌봄·양육 경험형',
    description: '가족과 아이들을 돌보고 키우며 쌓은 따뜻한 돌봄 노하우와 실전 경험을 가진 전문가',
    cardArt: 'care',
    exampleArt: 'example-care',
  },
  living: {
    id: 'living',
    label: '생활 노하우형',
    description: '오랜 생활 속에서 쌓은 실용적인 살림·생활 꿀팁을 나누는 전문가',
    cardArt: 'living',
    exampleArt: 'example-living',
  },
  industrial: {
    id: 'industrial',
    label: '산업현장 경험형',
    description: '제조, 건설, 설비 등 산업 현장에서 쌓은 실무 경험과 안전 노하우를 가진 전문가',
    cardArt: 'industrial',
  },
  business: {
    id: 'business',
    label: '경영·상업 경험형',
    description: '사업 기획부터 운영, 매출 관리까지 직접 경험한 실전 사업 노하우를 가진 전문가',
    cardArt: 'business',
  },
  history: {
    id: 'history',
    label: '문화·역사 경험형',
    description: '지역의 역사와 문화, 전통을 이해하고 그 가치를 전하는 경험을 가진 전문가',
    cardArt: 'history',
  },
  hobby: {
    id: 'hobby',
    label: '취미·여가 경험형',
    description: '오랜 취미 활동으로 쌓은 실전 노하우와 즐거움을 나누는 전문가',
    cardArt: 'hobby',
    exampleArt: 'example-hobby',
  },
  consumer: {
    id: 'consumer',
    label: '소비·사용 경험형',
    description: '다양한 제품과 서비스의 사용 경험으로 실제적인 활용·비교 노하우를 가진 전문가',
    cardArt: 'consumer',
  },
  education: {
    id: 'education',
    label: '교육·지식 전수형',
    description: '오랜 경험과 전문 지식을 바탕으로 다음 세대에 배움과 인사이트를 전하는 경험',
    cardArt: 'education',
  },
  agriculture: {
    id: 'agriculture',
    label: '농업·자연 경험형',
    description: '농업과 자연 속에서 쌓아온 실전 경험으로 지속 가능한 삶과 노하우를 전하는 유형',
    cardArt: 'agriculture',
  },
};

/** 표시 순서 */
export const EXPERIENCE_TYPE_IDS = Object.keys(EXPERIENCE_TYPES) as ExperienceTypeId[];

export function isExperienceTypeId(value: unknown): value is ExperienceTypeId {
  return typeof value === 'string' && Object.hasOwn(EXPERIENCE_TYPES, value);
}

/** card: 테두리 포함 본 규격 · example: 테두리 없는 예시 그림 (로딩 화면) */
export type ExperienceArtVariant = 'card' | 'example';

/** 카드에 쓸 그림 ID. 예시 그림이 없는 유형은 본 규격 그림을 쓴다. */
export function resolveArtId(card: ExperienceCardData, variant: ExperienceArtVariant): ExperienceArtId {
  const type = EXPERIENCE_TYPES[card.experienceType];
  return variant === 'example' && type.exampleArt ? type.exampleArt : type.cardArt;
}
