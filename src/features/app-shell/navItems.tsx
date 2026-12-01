import type { ReactNode } from 'react';
import { PATHS, type AppPath } from '../../config/routes';

export interface NavItem {
  to: AppPath;
  /** 상단 메뉴(PC) 표기 */
  label: string;
  /** 하단 내비게이션(모바일) 표기 — 좁은 폭에서 한 줄에 들어가도록 짧게 */
  shortLabel: string;
  icon: ReactNode;
}

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

export const NAV_ITEMS: NavItem[] = [
  {
    to: PATHS.home,
    label: '홈',
    shortLabel: '홈',
    icon: (
      <svg {...iconProps}>
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V20h14V9.5" />
        <path d="M10 20v-6h4v6" />
      </svg>
    ),
  },
  {
    to: PATHS.missions,
    label: '개인 미션',
    shortLabel: '개인 미션',
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.5" />
      </svg>
    ),
  },
  {
    to: PATHS.teams,
    label: '팀 프로젝트',
    shortLabel: '팀 프로젝트',
    icon: (
      <svg {...iconProps}>
        <circle cx="9" cy="8" r="3.2" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <circle cx="17" cy="9" r="2.6" />
        <path d="M16 14.2c2.9.2 5 2.6 5 5.8" />
      </svg>
    ),
  },
  {
    to: PATHS.story,
    label: '이야기 만들기',
    shortLabel: '이야기',
    icon: (
      <svg {...iconProps}>
        <path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4Z" />
        <path d="M13.5 6.5l4 4" />
      </svg>
    ),
  },
  {
    to: PATHS.ranking,
    label: '랭킹',
    shortLabel: '랭킹',
    icon: (
      <svg {...iconProps}>
        <path d="M5 20V11" />
        <path d="M12 20V5" />
        <path d="M19 20v-6" />
      </svg>
    ),
  },
];
