import { useEffect, useState, type ReactNode } from 'react';
import { createSkipBus, SkipContext } from './skipContext';

/** 글자 입력 중에는 건너뛰기가 동작하지 않아야 하는 요소 */
function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return target.isContentEditable || ['TEXTAREA', 'INPUT', 'SELECT'].includes(target.tagName);
}

/** 전역 더블클릭 · S 키 리스너를 단 한 번만 등록한다. */
export function SkipProvider({ children }: { children: ReactNode }) {
  const [bus] = useState(createSkipBus);

  useEffect(() => {
    const onDoubleClick = (event: MouseEvent) => {
      if (isTypingTarget(event.target)) return;
      bus.trigger();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (isTypingTarget(event.target)) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return; // 브라우저 단축키와 충돌 방지
      if (event.key === 's' || event.key === 'S') bus.trigger();
    };
    document.addEventListener('dblclick', onDoubleClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('dblclick', onDoubleClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [bus]);

  return <SkipContext.Provider value={bus}>{children}</SkipContext.Provider>;
}
