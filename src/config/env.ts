/**
 * 환경 설정 — .env.example 참고. 값이 잘못되면 안전한 기본값을 쓴다.
 */
export type RouterMode = 'hash' | 'browser';
export type DataSourceKind = 'mock';

function pick<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
  return typeof value === 'string' && (allowed as readonly string[]).includes(value) ? (value as T) : fallback;
}

export const ENV = {
  /** GitHub Pages 는 서버 폴백이 없어 hash 가 기본. Cloudflare Pages 등에서는 browser 가능 */
  routerMode: pick<RouterMode>(import.meta.env.VITE_ROUTER_MODE, ['hash', 'browser'], 'hash'),
  /** 현재 구현된 데이터 소스는 mock 뿐이다 */
  dataSource: pick<DataSourceKind>(import.meta.env.VITE_DATA_SOURCE, ['mock'], 'mock'),
} as const;
