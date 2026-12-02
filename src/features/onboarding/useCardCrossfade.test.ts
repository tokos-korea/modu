import { act, renderHook } from '@testing-library/react';
import { useCardCrossfade } from './useCardCrossfade';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

const options = { intervalMs: 5000, fadeMs: 500, active: true };

describe('useCardCrossfade', () => {
  it('5초마다 다음 카드로 교차하고, 0.5초 뒤 이전 카드를 내린다 (끝나면 처음으로 반복)', () => {
    const { result } = renderHook(() => useCardCrossfade(3, options));
    expect(result.current).toEqual({ current: 0, previous: null });
    act(() => vi.advanceTimersByTime(5000));
    expect(result.current).toEqual({ current: 1, previous: 0 });
    act(() => vi.advanceTimersByTime(500));
    expect(result.current).toEqual({ current: 1, previous: null });
    act(() => vi.advanceTimersByTime(9500)); // 15초: 3장을 돌고 처음 카드로
    expect(result.current).toEqual({ current: 0, previous: 2 });
  });

  it('active 가 false 가 되면 멈추고 타이머가 남지 않는다', () => {
    const { result, rerender } = renderHook(({ active }) => useCardCrossfade(3, { ...options, active }), {
      initialProps: { active: true },
    });
    act(() => vi.advanceTimersByTime(5000));
    rerender({ active: false });
    act(() => vi.advanceTimersByTime(500));
    expect(result.current.previous).toBeNull();
    expect(vi.getTimerCount()).toBe(0);
    act(() => vi.advanceTimersByTime(20000));
    expect(result.current.current).toBe(1);
  });

  it('언마운트하면 교차 중이어도 타이머가 남지 않는다', () => {
    const { unmount } = renderHook(() => useCardCrossfade(3, options));
    act(() => vi.advanceTimersByTime(5100));
    expect(vi.getTimerCount()).toBe(2);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('카드가 한 장이면 바꾸지 않는다', () => {
    const { result } = renderHook(() => useCardCrossfade(1, options));
    act(() => vi.advanceTimersByTime(20000));
    expect(result.current).toEqual({ current: 0, previous: null });
    expect(vi.getTimerCount()).toBe(0);
  });
});
