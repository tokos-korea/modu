import { useEffect, useState } from 'react';

interface CrossfadeOptions {
  /** 카드 한 장을 보여주는 시간 */
  intervalMs: number;
  /** 두 카드가 교차하는 시간 (이 시간이 지나면 이전 카드를 내린다) */
  fadeMs: number;
  /** false 면 카드 전환을 멈춘다 (분석 완료 등) */
  active: boolean;
}

export interface CrossfadeState {
  /** 지금 나타나 있는(또는 나타나는 중인) 카드 */
  current: number;
  /** 사라지는 중인 이전 카드. 교차가 끝나면 null */
  previous: number | null;
}

/**
 * 같은 자리에서 카드가 교차(crossfade)하며 반복해서 바뀌는 연출용 상태.
 * 분석 진행과는 무관하다 — 몇 번 바뀌든 분석 완료를 결정하지 않는다.
 * 언마운트하거나 active 가 false 가 되면 타이머를 모두 정리한다.
 */
export function useCardCrossfade(count: number, { intervalMs, fadeMs, active }: CrossfadeOptions): CrossfadeState {
  const [state, setState] = useState<CrossfadeState>({ current: 0, previous: null });

  useEffect(() => {
    if (!active || count < 2) return undefined;
    const timer = setInterval(() => {
      setState((prev) => ({ current: (prev.current + 1) % count, previous: prev.current }));
    }, intervalMs);
    return () => clearInterval(timer);
  }, [active, count, intervalMs]);

  // 교차가 끝나면 이전 카드를 내린다 (현재 카드만 남김)
  useEffect(() => {
    if (state.previous === null) return undefined;
    const timer = setTimeout(() => setState((prev) => ({ ...prev, previous: null })), fadeMs);
    return () => clearTimeout(timer);
  }, [state, fadeMs]);

  return state;
}
