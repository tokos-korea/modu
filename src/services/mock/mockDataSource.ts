import { TIMINGS } from '../../config/timings';
import { MOCK_ONBOARDING } from '../../data/mock/onboarding';
import { MOCK_MISSIONS, MOCK_TEAM_PROJECTS } from '../../data/mock/opportunities';
import { MOCK_RANKING } from '../../data/mock/ranking';
import { MOCK_STORY_RESULT } from '../../data/mock/story';
import { MOCK_USER } from '../../data/mock/user';
import type { AnalysisOptions, DataSource } from '../dataSource';

function abortError(): DOMException {
  return new DOMException('요청이 취소되었습니다.', 'AbortError');
}

/** 지정 시간 뒤 값을 돌려주는 가짜 지연. signal 이 취소되면 타이머를 정리하고 reject 한다. */
function delay<T>(ms: number, value: T, signal?: AbortSignal): Promise<T> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(abortError());
      return;
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve(value);
    }, ms);
    function onAbort() {
      clearTimeout(timer);
      reject(abortError());
    }
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

/**
 * ⚠️ 가짜 분석: 실제로 아무것도 분석하지 않고 totalMs 동안 진행률만 올린 뒤 완료한다.
 * signal 이 취소되면 타이머를 정리하고 reject 한다.
 */
function simulateAnalysis(totalMs: number, tickMs: number, { onProgress, signal }: AnalysisOptions = {}): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(abortError());
      return;
    }
    let elapsed = 0;
    const timer = setInterval(() => {
      elapsed += tickMs;
      onProgress?.(Math.min(1, elapsed / totalMs));
      if (elapsed >= totalMs) {
        cleanup();
        resolve();
      }
    }, tickMs);
    function cleanup() {
      clearInterval(timer);
      signal?.removeEventListener('abort', onAbort);
    }
    function onAbort() {
      cleanup();
      reject(abortError());
    }
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

/**
 * 시연용 데이터 소스. 조회 계열은 즉시 응답해 원본과 같은 화면 전환 속도를 유지하고,
 * 이야기 생성만 원본과 같은 3.4초 지연을 흉내 낸다.
 */
export const mockDataSource: DataSource = {
  getCurrentUser: () => Promise.resolve(MOCK_USER),
  getOnboarding: () => Promise.resolve(MOCK_ONBOARDING),
  analyzeExperience: (options) => simulateAnalysis(TIMINGS.mockAnalysisMs, TIMINGS.analyzingTickMs, options),
  getMissions: () => Promise.resolve(MOCK_MISSIONS),
  getTeamProjects: () => Promise.resolve(MOCK_TEAM_PROJECTS),
  getRanking: () => Promise.resolve(MOCK_RANKING),
  // 알려진 한계: 형식 이름만 요청을 따르고, 내용은 request.text 와 무관한 고정 예시 글이다 (PROGRESS.md 참고)
  generateStory: (request, signal) =>
    delay(TIMINGS.storyGenerateMs, { ...MOCK_STORY_RESULT, format: request.format }, signal),
};
