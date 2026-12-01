import { useCallback, useEffect, useRef, useState } from 'react';
import { TIMINGS } from '../../config/timings';
import { dataSource } from '../../services';
import type { StoryRequest, StoryResult } from '../../types/domain';

export type StoryStatus = 'idle' | 'loading' | 'done' | 'error';

interface StoryState {
  status: StoryStatus;
  result: StoryResult | null;
  messageIndex: number;
}

/**
 * 이야기 생성 요청 상태 관리.
 * - 생성 중에는 진행 문구를 messageMs 간격으로 넘긴다 (마지막 문구에서 멈춤).
 * - 다시 생성하거나 화면을 벗어나면 이전 요청을 취소한다.
 */
export function useStoryGenerator(messageCount: number) {
  const [state, setState] = useState<StoryState>({ status: 'idle', result: null, messageIndex: 0 });
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => () => controllerRef.current?.abort(), []);

  useEffect(() => {
    if (state.status !== 'loading') return undefined;
    const timer = setInterval(() => {
      setState((prev) => ({ ...prev, messageIndex: Math.min(prev.messageIndex + 1, messageCount - 1) }));
    }, TIMINGS.storyMessageMs);
    return () => clearInterval(timer);
  }, [state.status, messageCount]);

  const generate = useCallback(async (request: StoryRequest) => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    setState({ status: 'loading', result: null, messageIndex: 0 });
    try {
      const result = await dataSource.generateStory(request, controller.signal);
      if (controller.signal.aborted) return;
      setState({ status: 'done', result, messageIndex: 0 });
    } catch (error) {
      if (controller.signal.aborted || (error instanceof DOMException && error.name === 'AbortError')) return;
      setState({ status: 'error', result: null, messageIndex: 0 });
    }
  }, []);

  return { ...state, generate };
}
