import { useEffect, useState } from 'react';
import { useOnSkip } from '../app/skip/skipContext';

interface LoadingSequenceOptions {
  totalMs: number;
  tickMs: number;
  stageCount: number;
  cardCount: number;
}

export interface LoadingSequenceState {
  /** 0~100 */
  progress: number;
  stageIndex: number;
  cardIndex: number;
  done: boolean;
}

/**
 * 2단계 분석 로딩의 진행 상태.
 * 원본은 진행 바와 카드 교체를 setInterval 두 개로 돌렸으나, 하나의 타이머에서 모두 계산한다.
 * - 진행 바: tickMs 마다 증가
 * - 상태 문구: 전체를 stageCount 등분
 * - 카드: totalMs / cardCount 마다 다음 카드
 * 건너뛰기 시 즉시 완료.
 */
export function useLoadingSequence({ totalMs, tickMs, stageCount, cardCount }: LoadingSequenceOptions): LoadingSequenceState {
  const [elapsed, setElapsed] = useState(0);
  const [skipped, setSkipped] = useState(false);
  const done = skipped || elapsed >= totalMs;

  useEffect(() => {
    if (done) return undefined;
    const timer = setInterval(() => setElapsed((ms) => ms + tickMs), tickMs);
    return () => clearInterval(timer);
  }, [done, tickMs]);

  useOnSkip(() => setSkipped(true));

  const ratio = Math.min(1, elapsed / totalMs);
  const cardSpan = totalMs / Math.max(1, cardCount);

  return {
    progress: done ? 100 : ratio * 100,
    stageIndex: Math.min(stageCount - 1, Math.floor(ratio * stageCount)),
    cardIndex: cardCount > 0 ? Math.floor(elapsed / cardSpan) % cardCount : 0,
    done,
  };
}
