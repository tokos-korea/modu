import { useEffect, useState } from 'react';
import { useOnSkip } from '../app/skip/skipContext';

/**
 * ms 뒤에 true 가 된다. 건너뛰기 시 즉시 true.
 * 화면을 벗어나면 타이머를 정리한다 (원본의 pending 배열 누적 문제 해결).
 */
export function useDelayedReveal(ms: number): boolean {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setRevealed(true), ms);
    return () => clearTimeout(timer);
  }, [ms]);

  useOnSkip(() => setRevealed(true));

  return revealed;
}
