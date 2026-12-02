/**
 * 정해진 칸에 들어가도록 글자 크기를 줄인다 (DOM 측정 없이 글자 폭을 추정 — 렌더링마다 다시 계산하지 않아 깜빡임이 없다).
 * 한글 · 한자 등 전각 글자는 1em, 숫자 · 영문 · 기호는 약 0.6em, 공백은 0.3em 으로 본다.
 * 최소 크기(minScale)까지 줄여도 넘치면 CSS 말줄임(…)이 마지막으로 처리한다.
 */
/** 한글 자모 · 한글 음절 · CJK · 전각 문자 */
function isWide(code: number): boolean {
  return (
    (code >= 0x1100 && code <= 0x11ff) ||
    (code >= 0x3000 && code <= 0x9fff) ||
    (code >= 0xac00 && code <= 0xd7af) ||
    (code >= 0xff00 && code <= 0xffef)
  );
}

export function estimateTextWidthEm(text: string): number {
  let width = 0;
  for (const char of text) {
    if (char === ' ') width += 0.3;
    else if (isWide(char.codePointAt(0) ?? 0)) width += 1;
    else width += 0.6;
  }
  return width;
}

export function fitFontSize(text: string, baseSize: number, maxWidth: number, minScale = 0.75): number {
  const em = estimateTextWidthEm(text);
  if (em === 0 || em * baseSize <= maxWidth) return baseSize;
  return Math.max(baseSize * minScale, maxWidth / em);
}
