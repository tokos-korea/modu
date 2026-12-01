import type { ReactNode } from 'react';
import { useImageStatus } from '../../hooks/useImageStatus';

interface FallbackImageProps {
  src: string | undefined;
  alt: string;
  className?: string | undefined;
  /** 이미지를 쓸 수 없을 때 대신 보여줄 요소 (없으면 아무것도 안 보임) */
  fallback?: ReactNode;
  /**
   * 'swap'   : 이미지를 먼저 보여주고, 실패하면 fallback 으로 교체 (기본)
   * 'reveal' : 로드가 끝날 때까지 fallback 을 보여주고, 성공하면 이미지로 교체
   */
  mode?: 'swap' | 'reveal';
}

/** 원본의 onerror/onload 대체 로직(botFallback, fcFail, clusterFallback, heroFallback)을 하나로 통합 */
export function FallbackImage({ src, alt, className, fallback = null, mode = 'swap' }: FallbackImageProps) {
  const { status, imgProps } = useImageStatus(src);
  const showImage = mode === 'reveal' ? status === 'loaded' : status !== 'error';

  return (
    <>
      {src && status !== 'error' && (
        <img src={src} alt={alt} className={className} hidden={!showImage} decoding="async" {...imgProps} />
      )}
      {!showImage && fallback}
    </>
  );
}
