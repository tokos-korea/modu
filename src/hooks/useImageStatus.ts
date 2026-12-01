import { useCallback, useState } from 'react';

export type ImageStatus = 'loading' | 'loaded' | 'error';

/**
 * <img> 의 로드 상태 추적. 주소가 비어 있으면 곧바로 'error'.
 * ref 콜백에서 complete 여부를 확인해, 캐시에서 이미 로드(또는 실패)된 이미지도 정확히 판정한다.
 */
export function useImageStatus(src: string | undefined) {
  const empty = !src || !src.trim();
  const [state, setState] = useState<{ src: string | undefined; status: ImageStatus }>({
    src,
    status: 'loading',
  });

  // src 가 바뀌면 상태를 초기화 (렌더 중 파생 상태 갱신 — React 권장 패턴)
  let current = state;
  if (state.src !== src) {
    current = { src, status: 'loading' };
    setState(current);
  }

  const set = useCallback((status: ImageStatus) => setState((prev) => ({ ...prev, status })), []);

  const ref = useCallback(
    (img: HTMLImageElement | null) => {
      if (!img || !img.complete) return;
      set(img.naturalWidth > 0 ? 'loaded' : 'error');
    },
    [set],
  );

  return {
    status: (empty ? 'error' : current.status) as ImageStatus,
    imgProps: {
      ref,
      onLoad: () => set('loaded'),
      onError: () => set('error'),
    },
  };
}
