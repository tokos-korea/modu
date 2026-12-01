import type { TeamProject } from '../types/domain';

/** 팀 충원율(%) = 확정 인원 / 전체 인원. 기존 데이터에서 계산한다 (예: 5인 중 2인 → 40%). */
export function teamFillPercent(team: Pick<TeamProject, 'confirmedMembers' | 'openSlots'>): number {
  const total = team.confirmedMembers.length + team.openSlots;
  return total > 0 ? Math.round((team.confirmedMembers.length / total) * 100) : 0;
}
