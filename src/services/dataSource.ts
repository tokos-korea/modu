import type {
  Mission,
  OnboardingContent,
  RankingBoard,
  StoryRequest,
  StoryResult,
  TeamProject,
  UserProfile,
} from '../types/domain';

/**
 * 화면이 데이터를 얻는 유일한 통로.
 *
 * 현재 구현: mockDataSource (src/services/mock/) — 모든 값이 시연용 가상 데이터.
 * 향후 Supabase · AI API 를 붙일 때는 같은 인터페이스를 구현하는 새 파일을 만들고
 * src/services/index.ts 에서 선택하도록 바꾸면 된다. UI 코드는 수정할 필요가 없다.
 *
 * 모든 메서드는 Promise 를 반환한다 (실제 네트워크 호출과 같은 형태 유지).
 * signal 을 받는 메서드는 화면을 벗어나면 취소된다.
 */
/** 경험 분석 실행 옵션 */
export interface AnalysisOptions {
  /** 진행률(0~1). 실제 API 가 진행률을 주지 않으면 호출하지 않아도 된다. */
  onProgress?: (ratio: number) => void;
  signal?: AbortSignal;
}

export interface DataSource {
  /** 로그인한 회원의 프로필. (미구현: 실제 인증 — 현재는 항상 시연용 회원) */
  getCurrentUser(): Promise<UserProfile>;
  /** 온보딩 로딩 카드와 군집 결과. (미구현: 실제 AI 경험 분석) */
  getOnboarding(): Promise<OnboardingContent>;
  /**
   * 인터뷰 내용으로 경험 분석을 실행하고, 결과가 준비되면 끝난다.
   * (미구현: 실제 AI 분석 — mock 은 TIMINGS.mockAnalysisMs 뒤 완료되고 결과는 getOnboarding() 의 고정값)
   */
  analyzeExperience(options?: AnalysisOptions): Promise<void>;
  /** 개인 미션 추천 목록. (미구현: 실제 매칭) */
  getMissions(): Promise<Mission[]>;
  /** 팀 프로젝트 추천 목록. (미구현: 실제 매칭) */
  getTeamProjects(): Promise<TeamProject[]>;
  /** 군집 랭킹. (미구현: 활동 기록 집계) */
  getRanking(): Promise<RankingBoard>;
  /** 이야기 생성. (미구현: 실제 AI 생성 — 현재 고정 결과 반환) */
  generateStory(request: StoryRequest, signal?: AbortSignal): Promise<StoryResult>;
}
