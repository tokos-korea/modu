import { useEffect } from 'react';

/**
 * 곧 보여줄 이미지를 미리 내려받아 둔다 (카드가 바뀔 때 이미지가 늦게 뜨는 현상 방지).
 * 타이머를 쓰지 않으며, 언마운트 시 참조를 놓아 브라우저가 정리하도록 한다.
 */
export function usePreloadImages(urls: readonly string[]) {
  const key = urls.join('\n');

  useEffect(() => {
    if (!key) return undefined;
    const images: HTMLImageElement[] = key.split('\n').map((url) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = url;
      return img;
    });
    return () => {
      images.length = 0;
    };
  }, [key]);
}
