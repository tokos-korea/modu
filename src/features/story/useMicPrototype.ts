import { useCallback, useEffect, useRef, useState } from 'react';
import { TIMINGS } from '../../config/timings';

const HINT_LISTENING = '듣고 있어요…';
const HINT_DONE = '음성이 텍스트로 입력됩니다';

/**
 * 음성 입력 버튼 — ⚠️ 프로토타입: 실제 녹음·음성 인식(STT)은 하지 않는다.
 * 원본과 같이 3.2초 동안 듣는 연출 후 안내 문구만 보여준다.
 * 실제 STT 를 붙일 때 이 훅을 교체한다 (텍스트를 받으면 onTranscript 로 넘기는 형태 권장).
 */
export function useMicPrototype() {
  const [listening, setListening] = useState(false);
  const [hint, setHint] = useState<{ text: string; visible: boolean }>({ text: HINT_LISTENING, visible: false });
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const clearTimer = () => clearTimeout(timerRef.current);
  useEffect(() => clearTimer, []);

  const toggle = useCallback(() => {
    clearTimer();
    if (listening) {
      setListening(false);
      setHint((prev) => ({ ...prev, visible: false }));
      return;
    }
    setListening(true);
    setHint({ text: HINT_LISTENING, visible: true });
    timerRef.current = setTimeout(() => {
      setListening(false);
      setHint({ text: HINT_DONE, visible: true });
      timerRef.current = setTimeout(() => setHint((prev) => ({ ...prev, visible: false })), TIMINGS.micHintMs);
    }, TIMINGS.micListenMs);
  }, [listening]);

  return { listening, hintText: hint.text, hintVisible: hint.visible, toggle };
}
