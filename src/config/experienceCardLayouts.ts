import type { ExperienceArtId } from './assets';

/**
 * 경험 카드 그림별 동적 텍스트 좌표.
 *
 * 좌표계: 원본 그림 1536×1024 픽셀 (화면에서는 그림 크기에 비례해 % · 컨테이너 단위로 환산 → 카드가 커지거나 줄어도 같은 자리).
 * 값은 그림을 픽셀 단위로 직접 측정해 정했다 (2026-12-03). 그림마다 아이콘 · 공란 · 구분선 위치가 조금씩 달라
 * 일괄 좌표를 쓰지 않는다. 그림을 바꾸면 이 값도 다시 측정해야 한다.
 *
 *   키워드 3칸: 가로형 공란의 세로 중앙(y), 왼쪽 아이콘 오른쪽 끝 + 여백(x), 공란 오른쪽 테두리 안쪽까지(maxWidth)
 *   하단 3칸 : 달력 · 위치 · 가방 아이콘 오른쪽 + 여백(x), 다음 구분선 앞까지(maxWidth), 아이콘 세로 중앙(y)
 */
export type TextAlign = 'left' | 'center';

export interface TextSlot {
  /** 텍스트 시작점(정렬이 center 면 가운데) X — 1536 기준 픽셀 */
  x: number;
  /** 텍스트 세로 중앙 Y — 1024 기준 픽셀 */
  y: number;
  /** 최대 너비 — 넘으면 글자를 줄이고, 그래도 넘으면 말줄임 */
  maxWidth: number;
  /** 글자 크기 — 1536 기준 픽셀 */
  fontSize: number;
  fontWeight: number;
  align: TextAlign;
}

export interface ExperienceCardLayout {
  keywords: [TextSlot, TextSlot, TextSlot];
  duration: TextSlot;
  region: TextSlot;
  expertise: TextSlot;
}

/** 그림 원본 크기 */
export const ART_WIDTH = 1536;
export const ART_HEIGHT = 1024;

/** 측정값 → 슬롯. 측정값 자체는 아래 표에서 그림마다 따로 적는다. */
interface Measured {
  /** 키워드 공란 3줄의 세로 중앙 */
  rows: [number, number, number];
  /** 키워드 아이콘(3개 중 가장 넓은 것)의 오른쪽 끝 */
  iconRight: number;
  /** 키워드 공란 오른쪽 테두리 */
  pillRight: number;
  /** 하단 아이콘 세로 중앙 */
  bottomY: number;
  /** 달력 · 위치 · 가방 아이콘 오른쪽 끝 */
  calendarRight: number;
  pinRight: number;
  bagRight: number;
  /** 하단 구분선 2개 */
  divider1: number;
  divider2: number;
}

const KEYWORD_FONT = { fontSize: 30, fontWeight: 600 } as const;
const BOTTOM_FONT = { fontSize: 28, fontWeight: 600 } as const;
const ICON_GAP = 22;
const EDGE_GAP = 16;
/** 가방 아이콘 옆 분야 칸은 오른쪽 구분선이 없어 최대 너비를 따로 정한다 */
const EXPERTISE_MAX_WIDTH = 280;

function fromMeasured(m: Measured): ExperienceCardLayout {
  const keywordX = m.iconRight + ICON_GAP;
  const keyword = (y: number): TextSlot => ({
    x: keywordX,
    y,
    maxWidth: m.pillRight - ICON_GAP - keywordX,
    align: 'left',
    ...KEYWORD_FONT,
  });
  const bottom = (x: number, maxWidth: number): TextSlot => ({
    x,
    y: m.bottomY,
    maxWidth,
    align: 'left',
    ...BOTTOM_FONT,
  });
  const durationX = m.calendarRight + EDGE_GAP;
  const regionX = m.pinRight + EDGE_GAP;
  const expertiseX = m.bagRight + EDGE_GAP;
  return {
    keywords: [keyword(m.rows[0]), keyword(m.rows[1]), keyword(m.rows[2])],
    duration: bottom(durationX, m.divider1 - EDGE_GAP - durationX),
    region: bottom(regionX, m.divider2 - EDGE_GAP - regionX),
    expertise: bottom(expertiseX, EXPERTISE_MAX_WIDTH),
  };
}

/** 그림별 측정값 (1536×1024 기준 픽셀) */
const MEASURED: Record<ExperienceArtId, Measured> = {
  // — 경험 카드 본 규격 12종 —
  regional: {
    rows: [551, 641, 731],
    iconRight: 171,
    pillRight: 548,
    bottomY: 873,
    calendarRight: 120,
    pinRight: 355,
    bagRight: 663,
    divider1: 285,
    divider2: 585,
  },
  craft: {
    rows: [551, 641, 730],
    iconRight: 172,
    pillRight: 548,
    bottomY: 873,
    calendarRight: 121,
    pinRight: 355,
    bagRight: 663,
    divider1: 285,
    divider2: 584,
  },
  heritage: {
    rows: [550, 641, 730],
    iconRight: 178,
    pillRight: 548,
    bottomY: 873,
    calendarRight: 120,
    pinRight: 355,
    bagRight: 663,
    divider1: 285,
    divider2: 585,
  },
  care: {
    rows: [550, 641, 730],
    iconRight: 183,
    pillRight: 548,
    bottomY: 872,
    calendarRight: 120,
    pinRight: 355,
    bagRight: 662,
    divider1: 285,
    divider2: 584,
  },
  living: {
    rows: [550, 640, 730],
    iconRight: 183,
    pillRight: 548,
    bottomY: 872,
    calendarRight: 120,
    pinRight: 355,
    bagRight: 662,
    divider1: 285,
    divider2: 584,
  },
  industrial: {
    rows: [550, 640, 729],
    iconRight: 173,
    pillRight: 548,
    bottomY: 872,
    calendarRight: 120,
    pinRight: 355,
    bagRight: 662,
    divider1: 285,
    divider2: 584,
  },
  business: {
    rows: [550, 640, 729],
    iconRight: 178,
    pillRight: 548,
    bottomY: 872,
    calendarRight: 120,
    pinRight: 354,
    bagRight: 662,
    divider1: 285,
    divider2: 584,
  },
  history: {
    rows: [550, 640, 729],
    iconRight: 184,
    pillRight: 548,
    bottomY: 872,
    calendarRight: 120,
    pinRight: 354,
    bagRight: 662,
    divider1: 285,
    divider2: 584,
  },
  hobby: {
    rows: [550, 640, 729],
    iconRight: 184,
    pillRight: 548,
    bottomY: 872,
    calendarRight: 120,
    pinRight: 354,
    bagRight: 662,
    divider1: 285,
    divider2: 583,
  },
  consumer: {
    rows: [550, 640, 729],
    iconRight: 180,
    pillRight: 548,
    bottomY: 872,
    calendarRight: 120,
    pinRight: 354,
    bagRight: 662,
    divider1: 284,
    divider2: 583,
  },
  // 교육 · 농업: 두 번째 구분선(519)과 가방 아이콘(584~622)이 왼쪽에 있어 지역 칸이 좁다
  education: {
    rows: [549, 640, 729],
    iconRight: 188,
    pillRight: 548,
    bottomY: 871,
    calendarRight: 120,
    pinRight: 354,
    bagRight: 622,
    divider1: 285,
    divider2: 519,
  },
  agriculture: {
    rows: [550, 640, 729],
    iconRight: 188,
    pillRight: 548,
    bottomY: 872,
    calendarRight: 120,
    pinRight: 354,
    bagRight: 621,
    divider1: 284,
    divider2: 519,
  },

  // — 테두리 없는 예시 규격 5종 (로딩 화면) —
  'example-regional': {
    rows: [551, 641, 731],
    iconRight: 171,
    pillRight: 548,
    bottomY: 873,
    calendarRight: 120,
    pinRight: 355,
    bagRight: 663,
    divider1: 284,
    divider2: 584,
  },
  'example-living': {
    rows: [550, 640, 730],
    iconRight: 183,
    pillRight: 548,
    bottomY: 872,
    calendarRight: 120,
    pinRight: 355,
    bagRight: 662,
    divider1: 284,
    divider2: 583,
  },
  'example-craft': {
    rows: [551, 641, 730],
    iconRight: 172,
    pillRight: 548,
    bottomY: 872,
    calendarRight: 121,
    pinRight: 355,
    bagRight: 662,
    divider1: 284,
    divider2: 584,
  },
  // 돌봄 예시: 전체가 왼쪽으로 8~9px 이동해 있다
  'example-care': {
    rows: [548, 639, 729],
    iconRight: 176,
    pillRight: 545,
    bottomY: 873,
    calendarRight: 113,
    pinRight: 347,
    bagRight: 655,
    divider1: 275,
    divider2: 578,
  },
  'example-hobby': {
    rows: [550, 640, 729],
    iconRight: 184,
    pillRight: 548,
    bottomY: 871,
    calendarRight: 119,
    pinRight: 354,
    bagRight: 662,
    divider1: 284,
    divider2: 583,
  },
};

export const EXPERIENCE_CARD_LAYOUTS = Object.fromEntries(
  Object.entries(MEASURED).map(([id, m]) => [id, fromMeasured(m)]),
) as Record<ExperienceArtId, ExperienceCardLayout>;
