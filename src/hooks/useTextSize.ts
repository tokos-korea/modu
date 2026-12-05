import { useCallback, useEffect, useState } from 'react';

/**
 * 큰 글씨 전환 (디자인 v3, 2026-12-06).
 * 기본 화면은 세련되게 두고, 필요한 사람만 버튼 하나로 글자 · 간격 · 버튼을 함께 키운다.
 * <html data-text-size="large"> 를 붙이면 tokens.css 가 rem 기준을 키운다.
 * 선택은 이 브라우저에만 저장한다(localStorage — 개인정보 아님). 저장소를 못 쓰면 화면 안에서만 유지.
 */
export type TextSize = 'normal' | 'large';

const STORAGE_KEY = 'naitae:text-size';

function readSaved(): TextSize {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'large' ? 'large' : 'normal';
  } catch {
    return 'normal';
  }
}

function apply(size: TextSize) {
  const root = document.documentElement;
  if (size === 'large') root.dataset.textSize = 'large';
  else delete root.dataset.textSize;
}

export function useTextSize() {
  const [size, setSize] = useState<TextSize>(readSaved);

  useEffect(() => {
    apply(size);
    try {
      window.localStorage.setItem(STORAGE_KEY, size);
    } catch {
      // 저장소를 쓸 수 없는 환경(사생활 보호 모드 등): 화면 안에서만 유지
    }
  }, [size]);

  const toggle = useCallback(() => setSize((current) => (current === 'large' ? 'normal' : 'large')), []);

  return { size, isLarge: size === 'large', toggle };
}
