import { createContext, useContext, useEffect, useEffectEvent } from 'react';

/**
 * 숨은 건너뛰기(시연용): 화면 더블클릭 또는 S 키 → 진행 중인 대기·로딩을 즉시 끝낸다.
 * 구독형 이벤트 버스라서, 건너뛰기 이후에 새로 열린 화면에는 영향을 주지 않는다 (원본과 동일).
 */
export interface SkipBus {
  subscribe(listener: () => void): () => void;
  trigger(): void;
}

export function createSkipBus(): SkipBus {
  const listeners = new Set<() => void>();
  return {
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    trigger() {
      // 콜백 안에서 구독이 바뀌어도 안전하도록 복사본을 순회
      [...listeners].forEach((listener) => listener());
    },
  };
}

export const SkipContext = createContext<SkipBus | null>(null);

/** 건너뛰기가 발생하면 onSkip 을 호출한다. 컴포넌트가 사라지면 자동으로 구독 해제. */
export function useOnSkip(onSkip: () => void): void {
  const bus = useContext(SkipContext);
  const handle = useEffectEvent(onSkip);
  useEffect(() => {
    if (!bus) return undefined;
    return bus.subscribe(() => handle());
  }, [bus]);
}
