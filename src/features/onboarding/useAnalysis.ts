import { useEffect, useState } from 'react';
import { useOnSkip } from '../../app/skip/skipContext';
import { dataSource } from '../../services';

export interface AnalysisState {
  /** 0~100 */
  progress: number;
  /** 진행률에 따른 현재 단계 (0 ~ stageCount-1) */
  stageIndex: number;
  /** 분석 결과가 준비됨 (또는 시연용 건너뛰기) */
  done: boolean;
}

/**
 * 2단계 경험 분석의 실제 진행 상태.
 * 카드 교차 연출(useCardCrossfade)과 분리되어 있어, 완료 여부는 오직 분석 요청(dataSource)의 응답으로 정해진다.
 * - 화면을 벗어나면 요청을 취소한다.
 * - 숨은 건너뛰기(더블클릭 / S 키)를 누르면 즉시 완료로 본다.
 */
export function useAnalysis(stageCount: number): AnalysisState {
  const [ratio, setRatio] = useState(0);
  const [finished, setFinished] = useState(false);
  const [skipped, setSkipped] = useState(false);
  const done = finished || skipped;

  useEffect(() => {
    if (done) return undefined;
    const controller = new AbortController();
    dataSource
      .analyzeExperience({ signal: controller.signal, onProgress: setRatio })
      .then(() => {
        if (!controller.signal.aborted) setFinished(true);
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        // 실제 API 연결 시: 실패 화면(다시 시도)을 추가해야 한다. mock 은 실패하지 않는다.
        if (import.meta.env.DEV) console.error(error);
      });
    return () => controller.abort();
  }, [done]);

  useOnSkip(() => setSkipped(true));

  const clamped = Math.min(1, Math.max(0, ratio));
  return {
    progress: done ? 100 : clamped * 100,
    stageIndex: Math.min(stageCount - 1, Math.floor(clamped * stageCount)),
    done,
  };
}
