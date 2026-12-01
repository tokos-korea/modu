/**
 * 라우트 데이터 — 화면에 들어가기 전에 데이터 소스(src/services)에서 필요한 값을 불러온다.
 * UI 컴포넌트는 여기의 훅만 사용하고, 데이터 소스를 직접 호출하지 않는다.
 * (예외: 사용자 동작으로 발생하는 요청 — 예: 이야기 생성 — 은 해당 기능 훅에서 호출)
 */
import { useLoaderData, useRouteLoaderData } from 'react-router';
import { dataSource } from '../services';

export const ROUTE_IDS = {
  onboarding: 'onboarding',
  app: 'app',
} as const;

/* ── 로더 ─────────────────────────────── */

/** 온보딩 4개 화면 공유 데이터 */
export async function onboardingLoader() {
  const [user, onboarding] = await Promise.all([dataSource.getCurrentUser(), dataSource.getOnboarding()]);
  return { user, onboarding };
}

/** 메인 앱 공통(상단 메뉴의 회원 정보) */
export async function appLoader() {
  return { user: await dataSource.getCurrentUser() };
}

export async function homeLoader() {
  const [missions, teams, ranking] = await Promise.all([
    dataSource.getMissions(),
    dataSource.getTeamProjects(),
    dataSource.getRanking(),
  ]);
  return { missions, teams, ranking };
}

export async function missionsLoader() {
  return { missions: await dataSource.getMissions() };
}

export async function teamsLoader() {
  return { teams: await dataSource.getTeamProjects() };
}

export async function rankingLoader() {
  return { ranking: await dataSource.getRanking() };
}

/* ── 화면에서 쓰는 훅 ──────────────────── */

type Data<T extends (...args: never[]) => Promise<unknown>> = Awaited<ReturnType<T>>;

function useRequiredRouteData<T>(routeId: string): T {
  const data = useRouteLoaderData(routeId) as T | undefined;
  if (!data) throw new Error(`라우트 데이터(${routeId})가 없습니다. 라우트 설정을 확인하세요.`);
  return data;
}

export const useOnboardingData = () => useRequiredRouteData<Data<typeof onboardingLoader>>(ROUTE_IDS.onboarding);
export const useCurrentUser = () => useRequiredRouteData<Data<typeof appLoader>>(ROUTE_IDS.app).user;
export const useHomeData = () => useLoaderData() as Data<typeof homeLoader>;
export const useMissionsData = () => useLoaderData() as Data<typeof missionsLoader>;
export const useTeamsData = () => useLoaderData() as Data<typeof teamsLoader>;
export const useRankingData = () => useLoaderData() as Data<typeof rankingLoader>;
