import type { ExperienceCardData } from '../../types/domain';

/**
 * 경험 카드 12종 확인용 가상 데이터 (개발 모드 미리보기 · 테스트 전용).
 * ⚠️ 테스트용 값이다 — 실제 회원 데이터로 쓰지 않는다.
 */
export const PREVIEW_EXPERIENCE_CARDS: ExperienceCardData[] = [
  {
    id: 'pv-regional',
    experienceType: 'regional',
    keywords: ['지역 상권 변화', '지역 역사·문화', '지역 커뮤니티 활동'],
    duration: '38년',
    region: '수원시',
    expertise: '지역 조사',
  },
  {
    id: 'pv-craft',
    experienceType: 'craft',
    keywords: ['정밀기계 가공', '산업설비 정비', '기계 유지보수'],
    duration: '32년',
    region: '창원시',
    expertise: '기계 기술',
  },
  {
    id: 'pv-heritage',
    experienceType: 'heritage',
    keywords: ['전통 장 담그기', '제례 음식 준비', '세시풍속 전수'],
    duration: '41년',
    region: '담양군',
    expertise: '전통 음식',
  },
  {
    id: 'pv-care',
    experienceType: 'care',
    keywords: ['영유아 돌봄', '조손 가정 양육', '노부모 간병'],
    duration: '33년',
    region: '대구시',
    expertise: '가족 돌봄',
  },
  {
    id: 'pv-living',
    experienceType: 'living',
    keywords: ['제철 저장 음식', '살림 정리 노하우', '생활용품 수선'],
    duration: '40년',
    region: '청주시',
    expertise: '살림',
  },
  {
    id: 'pv-industrial',
    experienceType: 'industrial',
    keywords: ['플랜트 배관 시공', '현장 안전 관리', '용접 품질 검사'],
    duration: '30년',
    region: '울산시',
    expertise: '플랜트 설비',
  },
  {
    id: 'pv-business',
    experienceType: 'business',
    keywords: ['소매점 운영', '재고·매출 관리', '단골 고객 관리'],
    duration: '28년',
    region: '안동시',
    expertise: '소매 유통',
  },
  {
    id: 'pv-history',
    experienceType: 'history',
    keywords: ['향토사 조사', '문화재 해설', '구술 기록 수집'],
    duration: '26년',
    region: '경주시',
    expertise: '향토사',
  },
  {
    id: 'pv-hobby',
    experienceType: 'hobby',
    keywords: ['민물낚시 경험', '낚시 장비 활용', '어종별 낚시 기술'],
    duration: '25년',
    region: '경기도',
    expertise: '낚시',
  },
  {
    id: 'pv-consumer',
    experienceType: 'consumer',
    keywords: ['가전제품 장기 사용', '제품 비교 후기', '재봉틀 40년 사용'],
    duration: '21년',
    region: '서울시',
    expertise: '생활 가전',
  },
  {
    id: 'pv-education',
    experienceType: 'education',
    keywords: ['고교 수학 교육', '진로·진학 상담', '교재 집필'],
    duration: '35년',
    region: '광주시',
    expertise: '수학 교육',
  },
  {
    id: 'pv-agriculture',
    experienceType: 'agriculture',
    keywords: ['친환경 벼농사', '과수 재배', '귀농 상담'],
    duration: '42년',
    region: '상주시',
    expertise: '벼농사',
  },
];

/** 예외 처리 확인용: 긴 글자 · 일부 누락 · 전부 누락 */
export const PREVIEW_EDGE_CASES: { label: string; card: ExperienceCardData }[] = [
  {
    label: '긴 글자 (글자 축소 → 말줄임)',
    card: {
      id: 'edge-long',
      experienceType: 'agriculture',
      keywords: [
        '친환경 유기농 벼농사와 토종 종자 보존 활동',
        '시설 하우스 딸기 재배',
        '귀농·귀촌 정착 상담 및 교육 프로그램 운영',
      ],
      duration: '42년 6개월',
      region: '경상북도 상주시 낙동면',
      expertise: '친환경 농업 · 종자 보존 · 귀농 교육',
    },
  },
  {
    label: '일부 누락 (키워드 1개 · 기간 · 분야 없음)',
    card: {
      id: 'edge-partial',
      experienceType: 'education',
      keywords: ['고교 수학 교육'],
      region: '광주시',
    },
  },
  {
    label: '전부 누락 (빈칸 그대로)',
    card: { id: 'edge-empty', experienceType: 'history', keywords: [] },
  },
];
