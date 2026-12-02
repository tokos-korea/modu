import { toExperienceCardData, toExperienceCards } from './experienceCard';

describe('경험 카드 응답 변환', () => {
  it('API 응답을 화면용 데이터로 바꾼다', () => {
    expect(
      toExperienceCardData({
        id: 17,
        experience_type: 'craft',
        keywords: [' 정밀기계 가공 ', '산업설비 정비', null, '', '기계 유지보수', '네 번째'],
        duration_years: 32,
        region: '창원시',
        expertise: '기계 기술',
      }),
    ).toEqual({
      id: '17',
      experienceType: 'craft',
      keywords: ['정밀기계 가공', '산업설비 정비', '기계 유지보수'],
      duration: '32년',
      region: '창원시',
      expertise: '기계 기술',
    });
  });

  it('없는 값은 채우지 않고, 알 수 없는 유형은 카드로 만들지 않는다', () => {
    expect(
      toExperienceCardData({ id: 'a', experience_type: 'hobby', keywords: null, duration_years: 0, region: '  ' }),
    ).toEqual({ id: 'a', experienceType: 'hobby', keywords: [] });
    expect(toExperienceCardData({ id: 'b', experience_type: 'unknown' })).toBeNull();
    expect(
      toExperienceCards([
        { id: 'c', experience_type: 'care' },
        { id: 'd', experience_type: '???' },
      ]),
    ).toHaveLength(1);
  });
});
