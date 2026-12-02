import { HIGH_FIT_THRESHOLD } from '../../config/display';
import { TIMINGS } from '../../config/timings';
import { mockDataSource } from './mockDataSource';

afterEach(() => vi.useRealTimers());

describe('mockDataSource', () => {
  it('이야기 생성은 3.4초 뒤 결과를 돌려준다', async () => {
    vi.useFakeTimers();
    let settled = false;
    const promise = mockDataSource.generateStory({ format: 'essay', text: '테스트' }).then((result) => {
      settled = true;
      return result;
    });
    await vi.advanceTimersByTimeAsync(3399);
    expect(settled).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    const result = await promise;
    // 알려진 한계: 요청 형식과 무관하게 interview 결과 (PROGRESS.md)
    expect(result.format).toBe('interview');
    expect(result.sections).toHaveLength(3);
  });

  it('취소하면 AbortError 로 끝나고 타이머가 남지 않는다', async () => {
    vi.useFakeTimers();
    const controller = new AbortController();
    const promise = mockDataSource.generateStory({ format: 'interview', text: '' }, controller.signal);
    controller.abort();
    await expect(promise).rejects.toMatchObject({ name: 'AbortError' });
    expect(vi.getTimerCount()).toBe(0);
  });

  it('가짜 분석은 진행률을 0→1 로 알리고 mockAnalysisMs 뒤 끝난다 · 취소 시 타이머가 남지 않는다', async () => {
    vi.useFakeTimers();
    const ratios: number[] = [];
    let settled = false;
    const promise = mockDataSource.analyzeExperience({ onProgress: (r) => ratios.push(r) }).then(() => {
      settled = true;
    });
    await vi.advanceTimersByTimeAsync(TIMINGS.mockAnalysisMs - TIMINGS.analyzingTickMs);
    expect(settled).toBe(false);
    await vi.advanceTimersByTimeAsync(TIMINGS.analyzingTickMs);
    await promise;
    expect(ratios.at(-1)).toBe(1);
    expect(ratios).toEqual([...ratios].sort((a, b) => a - b));
    expect(vi.getTimerCount()).toBe(0);

    const controller = new AbortController();
    const cancelled = mockDataSource.analyzeExperience({ signal: controller.signal });
    controller.abort();
    await expect(cancelled).rejects.toMatchObject({ name: 'AbortError' });
    expect(vi.getTimerCount()).toBe(0);
  });

  it('원본 화면의 데이터와 일치한다', async () => {
    const user = await mockDataSource.getCurrentUser();
    expect(user.assets).toHaveLength(6);
    expect(user.highlights.join(' · ')).toBe('경북 안동 45년 · 상업 28년 · 육아·돌봄 30년');

    const missions = await mockDataSource.getMissions();
    expect(missions.map((m) => `${m.organization} · ${m.summary}`)).toEqual([
      '안동시청 도시재생과 · 2시간 · 대면',
      '메디온헬스 · 2주 · 자택 사용 후 설문',
      '대성전자 상품기획팀 · 90분 · 화상',
      '보이스랩 AI · 4회차 · 방문 녹음',
    ]);
    // 원본에서 강조(.fit.hi)였던 항목: 미션 96, 91 / 팀 94, 88
    expect(missions.map((m) => m.fitScore >= HIGH_FIT_THRESHOLD)).toEqual([true, true, false, false]);
    const teams = await mockDataSource.getTeamProjects();
    expect(teams.map((t) => t.fitScore >= HIGH_FIT_THRESHOLD)).toEqual([true, true, false]);
    expect(teams[0]?.summary).toBe('5인 팀 · 3개월 · 3자리 남음');

    const ranking = await mockDataSource.getRanking();
    expect(ranking.entries).toHaveLength(10);
    expect(ranking.entries.findIndex((e) => e.isMe)).toBe(6); // 7위
  });
});
