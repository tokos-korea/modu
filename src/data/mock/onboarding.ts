import { IMAGES } from '../../config/assets';
import type { OnboardingContent } from '../../types/domain';

/**
 * 시연용 온보딩 콘텐츠. 로딩 화면은 경험 카드 예시 5장(테두리 없는 예시 그림)과 프로필 예시 3장을 번갈아 보여 준다.
 * ⚠️ 로딩 카드는 서비스 소개용 예시 — 실제 회원 데이터가 아니다.
 */
export const MOCK_ONBOARDING: OnboardingContent = {
  sampleCards: [
    {
      kind: 'experience',
      id: 's-regional',
      sameClusterPercent: 8,
      card: {
        id: 'ex-regional',
        experienceType: 'regional',
        keywords: ['원도심 골목 변천사', '전통시장 상권 변화', '마을 공동체 활동'],
        duration: '45년',
        region: '안동시',
        expertise: '지역 기록',
      },
    },
    {
      kind: 'experience',
      id: 's-living',
      sameClusterPercent: 11,
      card: {
        id: 'ex-living',
        experienceType: 'living',
        keywords: ['제철 장아찌 담그기', '살림 정리 비법', '알뜰 장보기'],
        duration: '40년',
        region: '청주시',
        expertise: '살림 노하우',
      },
    },
    {
      kind: 'profile',
      id: 'p-kwon',
      name: '권경자',
      initial: '경',
      age: 68,
      region: '경북 안동',
      clusterName: '생활 노하우형',
      chips: ['원도심 45년 거주', '포목점 28년', '안동 방언', '제례 음식'],
      cardCount: 6,
      experienceScore: 1980,
      trustScore: 92,
    },
    {
      kind: 'experience',
      id: 's-craft',
      sameClusterPercent: 9,
      card: {
        id: 'ex-craft',
        experienceType: 'craft',
        keywords: ['선반 정밀 가공', '공작기계 정비', '설계 도면 해석'],
        duration: '34년',
        region: '창원시',
        expertise: '기계 가공',
      },
    },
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
    {
      kind: 'experience',
      id: 's-care',
      sameClusterPercent: 17,
      card: {
        id: 'ex-care',
        experienceType: 'care',
        keywords: ['손주 돌봄', '놀이·학습 지도', '아이 건강 관리'],
        duration: '30년',
        region: '대구시',
        expertise: '아이 돌봄',
      },
    },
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
    {
      kind: 'experience',
      id: 's-hobby',
      sameClusterPercent: 14,
      card: {
        id: 'ex-hobby',
        experienceType: 'hobby',
        keywords: ['민물낚시 포인트', '낚시 채비 만들기', '계절별 어종 이해'],
        duration: '25년',
        region: '충주시',
        expertise: '낚시',
      },
    },
  ],
  clusterResult: {
    name: '지역 경험자형',
    tags: ['한 지역 45년 거주', '지역 상권 변화', '생활·돌봄', '방언·음식문화'],
    sameClusterPercent: 8,
    imageUrl: IMAGES.clusterRegional,
    imageAlt:
      '지역 경험자형 경험 카드 — 지도를 든 어르신과 성곽이 보이는 도시 풍경. 오랜 거주와 생활 경험으로 지역의 변화와 가치를 잘 아는 전문가',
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
