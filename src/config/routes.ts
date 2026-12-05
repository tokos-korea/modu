/**
 * URL 경로 — 화면 이동은 반드시 이 상수를 통해서 한다.
 * HashRouter 에서는 실제 주소가 /#/interview 형태가 된다.
 */
export const PATHS = {
  interview: '/interview',
  analyzing: '/analyzing',
  cluster: '/cluster',
  profile: '/profile',
  home: '/home',
  missions: '/missions',
  teams: '/teams',
  story: '/story',
  ranking: '/ranking',
} as const;

export type AppPath = (typeof PATHS)[keyof typeof PATHS];

/** 개발 모드(npm run dev)에서만 열리는 확인용 화면 — 배포 빌드에는 없다 */
export const DEV_PATHS = {
  experienceCards: '/dev/experience-cards',
} as const;

/** 온보딩 진행 순서 (진행 표시 점과 '다음' 버튼 목적지에 사용) */
export const ONBOARDING_FLOW = [PATHS.interview, PATHS.analyzing, PATHS.cluster, PATHS.profile] as const;

/** 브라우저 탭 제목 */
export const PAGE_TITLES: Record<AppPath, string> = {
  [PATHS.interview]: 'AI 경험 인터뷰',
  [PATHS.analyzing]: 'AI 분석 중',
  [PATHS.cluster]: '나의 AI 경험 카드',
  [PATHS.profile]: 'AI 프로필 완성',
  [PATHS.home]: '홈',
  [PATHS.missions]: '개인 미션',
  [PATHS.teams]: '팀 프로젝트',
  [PATHS.story]: '나만의 이야기 만들기',
  [PATHS.ranking]: '나의 랭킹',
};

export const SITE_NAME = '나이태';
/** 사이트 부제목 — 헤더 로고 아래 · 온보딩 화면 위쪽 */
export const SITE_TAGLINE = '나무의 나이테처럼 당신의 경험과 삶을 선명하게';
