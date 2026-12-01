import type { RankingBoard } from '../../types/domain';

/** 시연용 랭킹 (원본 RANKS 배열) */
export const MOCK_RANKING: RankingBoard = {
  clusterName: '지역 경험자형',
  totalMembers: 1240,
  weeklyChange: 2,
  entries: [
    { name: '박영수', description: '경북 상주 · 농기계 정비 38년', score: 2840 },
    { name: '이말순', description: '전남 담양 · 대나무 공예 41년', score: 2610 },
    { name: '정갑수', description: '부산 영도 · 조선소 34년', score: 2455 },
    { name: '최명자', description: '강원 정선 · 시장 상업 36년', score: 2310 },
    { name: '김도현', description: '충남 서산 · 어업 30년', score: 2180 },
    { name: '한복례', description: '경북 영주 · 육아·돌봄 33년', score: 2045 },
    { name: '김순자', description: '경북 안동 · 포목·상업 28년', score: 1980, isMe: true },
    { name: '오태석', description: '전북 남원 · 임업 29년', score: 1870 },
    { name: '서금옥', description: '제주 서귀포 · 해녀 35년', score: 1745 },
    { name: '윤병철', description: '경기 여주 · 도예 27년', score: 1690 },
  ],
};
