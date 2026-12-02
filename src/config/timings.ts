/**
 * 시연용 대기 시간(ms). 원본 index.html 의 값과 동일하게 유지한다.
 * 숨은 건너뛰기(더블클릭 / S 키)를 누르면 화면 대기(reveal*)와 분석 로딩이 즉시 끝난다.
 */
export const TIMINGS = {
  /** 1단계 AI 인터뷰: '다음' 버튼 노출까지 */
  interviewRevealMs: 15_000,
  /**
   * 2단계 분석: mock 데이터 소스가 분석을 "완료"하기까지 걸리는 시간 (테스트·시연용으로 조절 가능).
   * 실제 AI API 를 붙이면 이 값은 쓰이지 않고 API 응답 시점에 완료된다.
   */
  mockAnalysisMs: 15_000,
  /** 2단계 분석: mock 진행률 보고 간격 */
  analyzingTickMs: 100,
  /** 2단계 분석 로딩: 카드 한 장을 보여주는 시간 (분석 완료 여부와 무관하게 반복) */
  analyzingCardMs: 5_000,
  /** 2단계 분석 로딩: 두 카드가 교차(crossfade)하는 시간 */
  analyzingCrossfadeMs: 500,
  /** 3단계 군집 결과: '다음' 버튼 노출까지 */
  clusterRevealMs: 5_000,
  /** 4단계 AI 프로필: '다음' 버튼 노출까지 */
  profileRevealMs: 3_000,

  /** 이야기 만들기: 가짜 생성 소요 시간 (mock 데이터 소스에서 사용) */
  storyGenerateMs: 3_400,
  /** 이야기 만들기: 진행 문구 교체 간격 */
  storyMessageMs: 1_100,

  /** 음성 입력 프로토타입: 듣는 시간 */
  micListenMs: 3_200,
  /** 음성 입력 프로토타입: 안내 문구 유지 시간 */
  micHintMs: 1_600,
} as const;
