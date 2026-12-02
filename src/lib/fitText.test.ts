import { estimateTextWidthEm, fitFontSize } from './fitText';

describe('fitText', () => {
  it('한글은 1em, 숫자는 약 0.6em 으로 폭을 추정한다', () => {
    expect(estimateTextWidthEm('수원시')).toBe(3);
    expect(estimateTextWidthEm('38년')).toBeCloseTo(2.2);
  });

  it('칸에 들어가면 그대로, 넘치면 줄이되 최소 크기(75%) 아래로는 줄이지 않는다', () => {
    expect(fitFontSize('수원시', 28, 200)).toBe(28);
    expect(fitFontSize('경상북도 상주시', 28, 180)).toBeLessThan(28);
    expect(fitFontSize('아주 길고 긴 지역 이름 경상북도 상주시 낙동면', 28, 130)).toBe(21);
  });
});
