import { act, render, renderHook } from '@testing-library/react';
import { StrictMode, type ReactNode } from 'react';
import { SkipContext, createSkipBus, type SkipBus } from '../app/skip/skipContext';
import { useDelayedReveal } from './useDelayedReveal';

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
