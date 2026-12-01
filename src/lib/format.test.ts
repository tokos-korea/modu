import { formatNumber, withSubjectParticle } from './format';

describe('formatNumber', () => {
  it('천 단위 구분 기호를 붙인다 (원본 toLocaleString 결과와 동일)', () => {
    expect(formatNumber(1980)).toBe('1,980');
    expect(formatNumber(1240)).toBe('1,240');
    expect(formatNumber(92)).toBe('92');
  });
});

describe('withSubjectParticle', () => {
  it('받침이 없으면 "가", 있으면 "이"', () => {
    expect(withSubjectParticle('인터뷰 원고')).toBe('인터뷰 원고가');
    expect(withSubjectParticle('에세이')).toBe('에세이가');
    expect(withSubjectParticle('영상 대본')).toBe('영상 대본이');
    expect(withSubjectParticle('교육 자료')).toBe('교육 자료가');
  });
});

describe('teamFillPercent', () => {
  it('확정 인원 / 전체 인원', async () => {
    const { teamFillPercent } = await import('./team');
    expect(teamFillPercent({ confirmedMembers: ['박', '이'], openSlots: 3 })).toBe(40);
    expect(teamFillPercent({ confirmedMembers: ['최', '한', '정', '윤'], openSlots: 2 })).toBe(67);
    expect(teamFillPercent({ confirmedMembers: ['서'], openSlots: 3 })).toBe(25);
    expect(teamFillPercent({ confirmedMembers: [], openSlots: 0 })).toBe(0);
  });
});
