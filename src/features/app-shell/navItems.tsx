import type { IconName } from '../../components/ui/Icon';
import { PATHS, type AppPath } from '../../config/routes';

export interface NavItem {
  to: AppPath;
  /** 상단 메뉴(PC) 표기 */
  label: string;
  /** 하단 내비게이션(모바일) 표기 — 좁은 폭에서 한 줄에 들어가도록 짧게 */
  shortLabel: string;
  icon: IconName;
}

export const NAV_ITEMS: NavItem[] = [
  { to: PATHS.home, label: '홈', shortLabel: '홈', icon: 'home' },
  { to: PATHS.missions, label: '개인 미션', shortLabel: '개인 미션', icon: 'target' },
  { to: PATHS.teams, label: '팀 프로젝트', shortLabel: '팀 프로젝트', icon: 'people' },
  { to: PATHS.story, label: '나만의 이야기 만들기', shortLabel: '이야기', icon: 'edit' },
  { to: PATHS.ranking, label: '랭킹', shortLabel: '랭킹', icon: 'bars' },
];

/** 휴대폰 하단 메뉴 순서 — 홈을 가운데(엄지가 가장 쉽게 닿는 자리)에 둔다. PC 상단 메뉴는 NAV_ITEMS 순서 그대로 */
const BOTTOM_NAV_ORDER: AppPath[] = [PATHS.missions, PATHS.teams, PATHS.home, PATHS.story, PATHS.ranking];

export const BOTTOM_NAV_ITEMS: NavItem[] = BOTTOM_NAV_ORDER.map((to) => {
  const item = NAV_ITEMS.find((nav) => nav.to === to);
  if (!item) throw new Error(`하단 메뉴 항목이 없습니다: ${to}`);
  return item;
});
