import { act, render, renderHook } from '@testing-library/react';
import { StrictMode, type ReactNode } from 'react';
import { SkipContext, createSkipBus, type SkipBus } from '../app/skip/skipContext';
import { useDelayedReveal } from './useDelayedReveal';
import { useLoadingSequence } from './useLoadingSequence';

function withBus(bus: SkipBus) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return <SkipContext.Provider value={bus}>{children}</SkipContext.Provider>;
  };
}

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe('useDelayedReveal', () => {
  it('지정 시간 뒤 true', () => {
    const { result } = renderHook(() => useDelayedReveal(5000), { wrapper: withBus(createSkipBus()) });
    act(() => vi.advanceTimersByTime(4999));
    expect(result.current).toBe(false);
    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe(true);
  });

  it('건너뛰기 시 즉시 true', () => {
    const bus = createSkipBus();
    const { result } = renderHook(() => useDelayedReveal(15000), { wrapper: withBus(bus) });
    act(() => bus.trigger());
    expect(result.current).toBe(true);
  });

  it('언마운트하면 타이머가 남지 않는다 (메모리 누수 방지)', () => {
    const { unmount } = renderHook(() => useDelayedReveal(15000), { wrapper: withBus(createSkipBus()) });
    expect(vi.getTimerCount()).toBe(1);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('StrictMode 이중 실행에서도 타이머가 하나만 남는다 (중복 실행 방지)', () => {
    function Probe() {
      useDelayedReveal(3000);
      return null;
    }
    render(
      <StrictMode>
        <SkipContext.Provider value={createSkipBus()}>
          <Probe />
        </SkipContext.Provider>
      </StrictMode>,
    );
    expect(vi.getTimerCount()).toBe(1);
  });
});

describe('useLoadingSequence', () => {
  const options = { totalMs: 15000, tickMs: 100, stageCount: 4, cardCount: 6 };

  it('원본과 같은 순서로 문구·카드·진행률이 바뀐다', () => {
    const { result } = renderHook(() => useLoadingSequence(options), { wrapper: withBus(createSkipBus()) });
    expect(result.current).toMatchObject({ progress: 0, stageIndex: 0, cardIndex: 0, done: false });

    act(() => vi.advanceTimersByTime(2500));
    expect(result.current.cardIndex).toBe(1);
    expect(result.current.stageIndex).toBe(0);

    act(() => vi.advanceTimersByTime(1300)); // 3800ms
    expect(result.current.stageIndex).toBe(1);

    act(() => vi.advanceTimersByTime(7500)); // 11300ms
    expect(result.current.stageIndex).toBe(3);
    expect(result.current.cardIndex).toBe(4);

    act(() => vi.advanceTimersByTime(3700)); // 15000ms
    expect(result.current.done).toBe(true);
    expect(result.current.progress).toBe(100);
    expect(vi.getTimerCount()).toBe(0); // 완료 후 타이머 정리
  });

  it('건너뛰기 시 즉시 완료되고 타이머가 정리된다', () => {
    const bus = createSkipBus();
    const { result } = renderHook(() => useLoadingSequence(options), { wrapper: withBus(bus) });
    act(() => bus.trigger());
    expect(result.current.done).toBe(true);
    expect(result.current.progress).toBe(100);
    expect(vi.getTimerCount()).toBe(0);
  });
});
