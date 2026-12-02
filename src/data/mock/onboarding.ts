import { IMAGES } from '../../config/assets';
import type { OnboardingContent } from '../../types/domain';

/** 시연용 온보딩 콘텐츠. 로딩 카드는 군집 → 프로필 → 군집 … 순서로 표시된다. */
export const MOCK_ONBOARDING: OnboardingContent = {
  sampleCards: [
    { kind: 'cluster', id: 'c-culture', name: '생활문화 전승형', sameClusterPercent: 11, imageUrl: IMAGES.clusterCulture },
    {
      kind: 'profile',
      id: 'p-kwon',
      name: '권경자',
      initial: '경',
      age: 68,
      region: '경북 안동',
      clusterName: '생활문화 전승형',
      chips: ['원도심 45년 거주', '포목점 28년', '안동 방언', '제례 음식'],
      cardCount: 6,
      experienceScore: 1980,
      trustScore: 92,
    },
    { kind: 'cluster', id: 'c-craft', name: '연륜 기술형', sameClusterPercent: 9, imageUrl: IMAGES.clusterCraft },
    {
      kind: 'profile',
      id: 'p-park',
      name: '박영수',
      initial: '영',
      age: 71,
      region: '경북 상주',
      clusterName: '연륜 기술형',
      chips: ['농기계 정비 38년', '용접·판금', '수리 교육', '귀농 상담'],
      cardCount: 7,
      experienceScore: 2840,
      trustScore: 96,
    },
    { kind: 'cluster', id: 'c-care', name: '돌봄·양육 경험형', sameClusterPercent: 17, imageUrl: IMAGES.clusterCare },
    {
      kind: 'profile',
      id: 'p-lee',
      name: '이말순',
      initial: '말',
      age: 69,
      region: '전남 담양',
      clusterName: '돌봄·양육 경험형',
      chips: ['육아·돌봄 33년', '대나무 공예 41년', '마을 품앗이', '전통 장 담그기'],
      cardCount: 5,
      experienceScore: 2610,
      trustScore: 94,
    },
  ],
  clusterResult: {
    name: '지역 경험자형',
    tags: ['한 지역 45년 거주', '지역 상권 변화', '생활·돌봄', '방언·음식문화'],
    sameClusterPercent: 8,
    imageUrl: IMAGES.clusterRegional,
    imageAlt: '지역 경험자형 경험 카드 — 지도를 든 어르신과 성곽이 보이는 도시 풍경. 오랜 거주와 생활 경험으로 지역의 변화와 가치를 잘 아는 전문가',
  },
};

/** 2단계 로딩 중 분석 진행률에 따라 순서대로 바뀌는 상태 문구 */
export const ANALYZING_STAGES = [
  '대화에서 경험을 추출하는 중',
  '경험 데이터를 구조화하는 중',
  '유사 경험을 가진 이용자와 비교하는 중',
  '적합한 경험군을 분석하는 중',
  '경험군을 확정하고 프로필을 생성하는 중',
] as const;
