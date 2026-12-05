/** 나이테 그래프(ExperienceRings)용 데이터 변환 · 색 규칙 */

export interface RingItem {
  label: string;
  years: number;
}

/** "경북 안동 45년" → 45. 햇수가 없는 문구는 그래프에서 뺀다(목록에는 그대로 표시). */
export function parseRingItems(highlights: string[]): RingItem[] {
  return highlights.flatMap((label) => {
    const match = /(\d+)\s*년/.exec(label);
    const years = match ? Number(match[1]) : NaN;
    return Number.isFinite(years) && years > 0 ? [{ label, years }] : [];
  });
}

const RING_COLORS = ['var(--ring-1)', 'var(--ring-2)', 'var(--ring-3)'] as const;

export function ringColor(index: number): string {
  return RING_COLORS[index % RING_COLORS.length] ?? RING_COLORS[0];
}
