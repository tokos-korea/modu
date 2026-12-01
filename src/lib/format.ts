const numberFormatter = new Intl.NumberFormat('ko-KR');

/** 1980 → "1,980" (원본의 toLocaleString 과 같은 결과를 환경과 무관하게 보장) */
export function formatNumber(value: number): string {
  return numberFormatter.format(value);
}

/** 마지막 글자 받침에 따라 주격 조사(이/가)를 붙인다. 예: "인터뷰 원고" → "인터뷰 원고가", "영상 대본" → "영상 대본이" */
export function withSubjectParticle(word: string): string {
  const last = word.trim().slice(-1);
  const code = last.charCodeAt(0) - 0xac00;
  if (code < 0 || code > 11171) return `${word}이(가)`;
  return `${word}${code % 28 === 0 ? '가' : '이'}`;
}
