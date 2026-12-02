/**
 * 도메인 타입 — UI 와 데이터 소스(현재 mock, 향후 Supabase 등)가 공유하는 계약.
 * 실제 API 를 붙일 때도 이 타입을 기준으로 변환(mapper)한다.
 */

/** 대화에서 추출한 경험자산 카드 */
export interface ExperienceAsset {
  id: string;
  category: string;
  title: string;
  detail: string;
}

export interface UserProfile {
  id: string;
  name: string;
  /** 아바타에 쓰는 한 글자 */
  initial: string;
  age: number;
  /** 예: "경상북도 안동시" */
  regionFull: string;
  /** 가입 시기 표시 문자열. 예: "2026년 9월 가입" */
  joinedLabel: string;
  clusterName: string;
  /** 홈 배너 요약 문구 조각. 예: ["경북 안동 45년", "상업 28년", ...] */
  highlights: string[];
  experienceScore: number;
  trustScore: number;
  connectableMissionCount: number;
  assets: ExperienceAsset[];
}

/**
 * 경험 유형 ID — 나이태 경험 카드 12종.
 * 이름 · 설명 · 그림 연결은 config/experienceTypes.ts (분류 기능은 아직 없음: 유형 목록만 정리해 둔 것)
 */
export type ExperienceTypeId =
  | 'regional' // 지역 경험자형
  | 'craft' // 연륜 기술형
  | 'heritage' // 생활문화 전승형
  | 'care' // 돌봄·양육 경험형
  | 'living' // 생활 노하우형
  | 'industrial' // 산업현장 경험형
  | 'business' // 경영·상업 경험형
  | 'history' // 문화·역사 경험형
  | 'hobby' // 취미·여가 경험형
  | 'consumer' // 소비·사용 경험형
  | 'education' // 교육·지식 전수형
  | 'agriculture'; // 농업·자연 경험형

/**
 * 경험 카드 한 장의 내용 (AI 분석 결과). 한 회원이 여러 장을 가질 수 있다.
 * 흐름: 대화 → 경험 추출 → 구조화 → 유형 분류 → 이 데이터 생성 → ExperienceCard 가 그림 위에 표시.
 * 실제 API 응답은 services/mappers/experienceCard.ts 에서 이 형태로 변환한다.
 * 값이 없는 칸은 비워 둔다 (임의로 채우지 않는다).
 */
export interface ExperienceCardData {
  /** 경험자산 고유 ID */
  id: string;
  experienceType: ExperienceTypeId;
  /** 경험 키워드 — 앞에서부터 최대 3개를 표시 */
  keywords: string[];
  /** 경험 기간. 예: "38년" */
  duration?: string;
  /** 주요 활동 지역. 예: "수원시" */
  region?: string;
  /** 주요 경험 분야. 예: "지역 조사" */
  expertise?: string;
}

/** 온보딩 로딩 화면에 순환 표시되는 경험 카드 예시 (시연용 예시 — 실제 회원 데이터 아님) */
export interface SampleExperience {
  kind: 'experience';
  id: string;
  card: ExperienceCardData;
  sameClusterPercent: number;
}

/** 온보딩 로딩 화면에 순환 표시되는 프로필 예시 카드 */
export interface SampleProfile {
  kind: 'profile';
  id: string;
  name: string;
  initial: string;
  age: number;
  region: string;
  clusterName: string;
  chips: string[];
  cardCount: number;
  experienceScore: number;
  trustScore: number;
}

export type SampleCard = SampleExperience | SampleProfile;

/** 온보딩 3단계 — 사용자에게 배정된 군집 */
export interface ClusterResult {
  name: string;
  tags: string[];
  sameClusterPercent: number;
  imageUrl: string;
  imageAlt: string;
}

export interface OnboardingContent {
  sampleCards: SampleCard[];
  clusterResult: ClusterResult;
}

export interface MetaItem {
  label: string;
  value: string;
}

export interface MatchChip {
  label: string;
  /** 회원 경험과 일치하는 항목이면 강조 */
  matched: boolean;
}

/** 개인 미션 · 팀 프로젝트 공통 필드 */
interface OpportunityBase {
  id: string;
  organization: string;
  title: string;
  description: string;
  /** 경험 적합도(%) */
  fitScore: number;
  /** 홈 요약 줄에서 기관명 뒤에 붙는 문구. 예: "2시간 · 대면" */
  summary: string;
  meta: MetaItem[];
}

export interface Mission extends OpportunityBase {
  kind: 'mission';
  chips: MatchChip[];
}

export interface TeamProject extends OpportunityBase {
  kind: 'team';
  /** 이미 확정된 팀원 이니셜 */
  confirmedMembers: string[];
  openSlots: number;
}

export type Opportunity = Mission | TeamProject;

export interface RankEntry {
  name: string;
  description: string;
  score: number;
  isMe?: boolean;
}

export interface RankingBoard {
  clusterName: string;
  totalMembers: number;
  /** 지난주 대비 순위 변화 (양수 = 상승) */
  weeklyChange: number;
  entries: RankEntry[];
}

export type StoryFormatId = 'interview' | 'essay' | 'video-script' | 'lesson';

export interface StoryFormat {
  id: StoryFormatId;
  label: string;
}

export interface StoryRequest {
  format: StoryFormatId;
  text: string;
}

export interface StoryQna {
  question: string;
  answer: string;
}

export interface StoryResult {
  /** 실제로 만들어진 형식 (현재 mock 은 요청과 무관하게 항상 interview) */
  format: StoryFormatId;
  title: string;
  sections: StoryQna[];
}
