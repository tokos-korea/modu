import { Navigate, type RouteObject } from 'react-router';
import { DEV_PATHS, PATHS } from '../config/routes';
import { AppLayout } from '../features/app-shell/AppLayout';
import { HomePage } from '../features/home/HomePage';
import { MissionsPage } from '../features/missions/MissionsPage';
import { AnalyzingScreen } from '../features/onboarding/AnalyzingScreen';
import { ClusterScreen } from '../features/onboarding/ClusterScreen';
import { InterviewScreen } from '../features/onboarding/InterviewScreen';
import { ProfileScreen } from '../features/onboarding/ProfileScreen';
import { RankingPage } from '../features/ranking/RankingPage';
import { StoryPage } from '../features/story/StoryPage';
import { TeamsPage } from '../features/teams/TeamsPage';
import { ErrorPage } from './ErrorPage';
import { OnboardingLayout, RootLayout } from './RootLayout';
import {
  appLoader,
  homeLoader,
  missionsLoader,
  onboardingLoader,
  rankingLoader,
  ROUTE_IDS,
  teamsLoader,
} from './routeData';

/**
 * 전체 화면 구성.
 *   /            → /interview 로 이동 (원본과 같이 첫 화면은 AI 인터뷰)
 *   온보딩 4단계 → /interview, /analyzing, /cluster, /profile
 *   메인 앱 5개  → /home, /missions, /teams, /story, /ranking
 *   그 외 주소   → / 로 이동
 *   (개발 모드 전용) /dev/experience-cards → 경험 카드 미리보기 — 배포 빌드에서는 코드째 빠진다
 */
const devRoutes: RouteObject[] = import.meta.env.DEV
  ? [
      {
        path: DEV_PATHS.experienceCards,
        lazy: async () => ({ Component: (await import('../features/dev/ExperienceCardPreview')).ExperienceCardPreview }),
      },
    ]
  : [];

export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    // 첫 데이터 로딩(mock 은 즉시 완료) 동안에는 아무것도 그리지 않는다
    hydrateFallbackElement: null,
    children: [
      { index: true, element: <Navigate to={PATHS.interview} replace /> },
      {
        id: ROUTE_IDS.onboarding,
        loader: onboardingLoader,
        element: <OnboardingLayout />,
        children: [
          { path: PATHS.interview, element: <InterviewScreen /> },
          { path: PATHS.analyzing, element: <AnalyzingScreen /> },
          { path: PATHS.cluster, element: <ClusterScreen /> },
          { path: PATHS.profile, element: <ProfileScreen /> },
        ],
      },
      {
        id: ROUTE_IDS.app,
        loader: appLoader,
        element: <AppLayout />,
        children: [
          { path: PATHS.home, loader: homeLoader, element: <HomePage /> },
          { path: PATHS.missions, loader: missionsLoader, element: <MissionsPage /> },
          { path: PATHS.teams, loader: teamsLoader, element: <TeamsPage /> },
          { path: PATHS.story, element: <StoryPage /> },
          { path: PATHS.ranking, loader: rankingLoader, element: <RankingPage /> },
        ],
      },
      ...devRoutes,
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
];
