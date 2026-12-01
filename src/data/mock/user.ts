import type { UserProfile } from '../../types/domain';

/** 시연용 가상 회원 (원본 index.html 의 S4 · 홈 · 상단 메뉴에 흩어져 있던 값을 하나로 모음) */
export const MOCK_USER: UserProfile = {
  id: 'demo-user',
  name: '김순자',
  initial: '순',
  age: 68,
  regionFull: '경상북도 안동시',
  joinedLabel: '2026년 9월 가입',
  clusterName: '지역 경험자형',
  highlights: ['경북 안동 45년', '상업 28년', '육아·돌봄 30년'],
  experienceScore: 1980,
  trustScore: 92,
  connectableMissionCount: 7,
  assets: [
    { id: 'a1', category: '지역생활', title: '안동 원도심 45년 거주', detail: '구시장 일대 · 상권과 골목 변화 직접 목격' },
    { id: 'a2', category: '직업·산업', title: '포목점 운영 28년', detail: '소매 · 재고 관리 · 단골 상권 형성' },
    { id: 'a3', category: '생활·돌봄', title: '육아 및 노부모 돌봄 30년', detail: '3남매 · 가정 간병 · 지역 돌봄망 경험' },
    { id: 'a4', category: '문화·언어', title: '안동 방언 · 제례 음식', detail: '구술 가능 · 종가 음식 조리 경험' },
    { id: 'a5', category: '역사·기억', title: '1976년 안동댐 수몰 이주', detail: '이주 전후 마을 생활을 직접 기억' },
    { id: 'a6', category: '장기사용', title: '재봉틀 40년 · 전기밥솥 21년', detail: '동일 제품 장기 사용자 리서치 적합' },
  ],
};
