import { act, fireEvent, screen, within } from '@testing-library/react';
import { TIMINGS } from '../config/timings';
import { renderRoute } from '../test/renderRoute';

describe('라우팅 · 화면 통합', () => {
  it('/ 는 AI 인터뷰로 이동한다', async () => {
    renderRoute('/');
    expect(await screen.findByRole('heading', { level: 1, name: '어떤 삶을 살아오셨습니까?' })).toBeInTheDocument();
  });

  it('알 수 없는 주소는 처음 화면으로 돌아간다', async () => {
    const { router } = renderRoute('/does-not-exist');
    await screen.findByRole('heading', { level: 1, name: '어떤 삶을 살아오셨습니까?' });
    expect(router.state.location.pathname).toBe('/interview');
  });

  it('홈: 회원 정보 · 요약 패널 · 상단/하단 메뉴', async () => {
    renderRoute('/home');
    const h1 = await screen.findByRole('heading', { level: 1 });
    expect(h1).toHaveTextContent('김순자 님은 지역 경험자형입니다');
    // 주요 경험은 항목별 목록, 경험자산 카드 수는 수치 줄에 (디자인 v2)
    const highlights = screen.getByRole('list', { name: '주요 경험' });
    expect(within(highlights).getAllByRole('listitem').map((el) => el.textContent)).toEqual(['경북 안동 45년', '상업 28년', '육아·돌봄 30년']);
    expect(screen.getByText('경험자산 카드').nextElementSibling).toHaveTextContent('6장');
    // 요약 패널: 개수 배지와 목록 수가 데이터와 일치
    const missionPanel = screen.getByRole('region', { name: '개인 미션' });
    expect(within(missionPanel).getByText('4건')).toBeInTheDocument();
    expect(within(missionPanel).getAllByRole('listitem')).toHaveLength(4);
    const teamPanel = screen.getByRole('region', { name: '팀 프로젝트' });
    expect(within(teamPanel).getByText('3건')).toBeInTheDocument();
    expect(within(teamPanel).getAllByRole('listitem')).toHaveLength(3);
    // 남은 자리 배지는 기존 데이터(openSlots)에서 계산: 3 · 2 · 3
    expect(within(teamPanel).getAllByText(/^\d자리 남음$/).map((el) => el.textContent)).toEqual(['3자리 남음', '2자리 남음', '3자리 남음']);

    const mainMenu = screen.getByRole('navigation', { name: '주 메뉴' });
    expect(within(mainMenu).getAllByRole('link')).toHaveLength(5);
    expect(within(mainMenu).getByRole('link', { name: '홈' })).toHaveAttribute('aria-current', 'page');

    const bottomMenu = screen.getByRole('navigation', { name: '하단 메뉴' });
    // 휴대폰 하단 메뉴는 홈이 가운데
    expect(within(bottomMenu).getAllByRole('link').map((el) => el.getAttribute('aria-label'))).toEqual([
      '개인 미션',
      '팀 프로젝트',
      '홈',
      '나만의 이야기 만들기',
      '랭킹',
    ]);
    expect(screen.getByText('나무의 나이테처럼 당신의 경험과 삶을 선명하게')).toBeInTheDocument();
  });

  it('메뉴로 이동하면 주소와 화면이 바뀐다', async () => {
    const { router, user } = renderRoute('/home');
    await screen.findByRole('heading', { level: 1 });
    const mainMenu = screen.getByRole('navigation', { name: '주 메뉴' });
    await user.click(within(mainMenu).getByRole('link', { name: '팀 프로젝트' }));
    expect(await screen.findByRole('heading', { level: 1, name: '팀 프로젝트' })).toBeInTheDocument();
    expect(router.state.location.pathname).toBe('/teams');
    expect(screen.getAllByRole('button', { name: '팀 합류하기' })).toHaveLength(3);
  });

  it('미구현 버튼은 프로토타입 안내를 띄운다', async () => {
    const alert = vi.spyOn(window, 'alert').mockImplementation(() => {});
    const { user } = renderRoute('/missions');
    const buttons = await screen.findAllByRole('button', { name: '수락하기' });
    expect(buttons).toHaveLength(4);
    const [first] = buttons;
    if (!first) throw new Error('수락하기 버튼이 없습니다');
    await user.click(first);
    expect(alert).toHaveBeenCalledWith('프로토타입 화면입니다.');
  });

  it('랭킹: 10명, 7위가 나', async () => {
    renderRoute('/ranking');
    const list = await screen.findByRole('list', { name: '지역 경험자형 순위' });
    const items = within(list).getAllByRole('listitem');
    expect(items).toHaveLength(10);
    expect(items[6]).toHaveAttribute('aria-current', 'true');
    expect(items[6]).toHaveTextContent('김순자');
    expect(items[0]).toHaveTextContent('2,840');
  });
});

describe('시간 흐름이 있는 화면', () => {
  beforeEach(() => vi.useFakeTimers({ shouldAdvanceTime: true }));
  afterEach(() => vi.useRealTimers());

  it('AI 인터뷰: 15초 뒤 다음 버튼, 그 전에는 키보드로도 접근 불가', async () => {
    renderRoute('/interview', { fakeTimers: true });
    await screen.findByRole('heading', { level: 1 });
    // 숨어 있는 동안에는 inert → 클릭·키보드·화면 읽기 프로그램 모두 접근 불가 (실제 브라우저 동작은 E2E 에서 확인)
    expect(screen.getByRole('link', { name: '다음' }).closest('[inert]')).not.toBeNull();
    act(() => vi.advanceTimersByTime(15000));
    const next = screen.getByRole('link', { name: '다음' });
    expect(next.closest('[inert]')).toBeNull();
    expect(next).toHaveAttribute('href', '/analyzing');
  });

  it('AI 인터뷰: S 키로 즉시 다음 버튼', async () => {
    renderRoute('/interview', { fakeTimers: true });
    await screen.findByRole('heading', { level: 1 });
    fireEvent.keyDown(document.body, { key: 's' });
    expect(screen.getByRole('link', { name: '다음' })).toBeInTheDocument();
  });

  it('분석 로딩: 카드가 같은 자리에서 교차하고, 분석이 끝나면(15초) 완료 화면', async () => {
    const { container } = renderRoute('/analyzing', { fakeTimers: true });
    expect(await screen.findByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');
    const shownCards = () => Array.from(container.querySelectorAll('article[data-card]'), (el) => el.getAttribute('data-card'));
    expect(shownCards()).toEqual(['s-regional']);
    // 경험 카드 예시: 테두리 없는 예시 그림의 빈칸에 키워드 · 기간 등이 얹힌다 (유형 이름은 그림에만 — 글자로 중복하지 않음)
    const first = container.querySelector('article[data-card="s-regional"]');
    expect(first?.querySelector('figure')).toHaveAttribute('data-art', 'example-regional');
    expect(first).toHaveTextContent('원도심 골목 변천사');
    expect(first).toHaveTextContent('45년');
    expect(first).not.toHaveTextContent('지역 경험자형');
    // 카드 표시 시간(2초)이 지나면: 이전 카드와 다음 카드가 동시에 존재 (교차 중)
    await act(() => vi.advanceTimersByTimeAsync(TIMINGS.analyzingCardMs));
    expect(shownCards()).toEqual(['s-regional', 's-living']);
    // 교차 시간(0.5초) 뒤: 이전 카드가 내려가고 다음 카드만 남는다
    await act(() => vi.advanceTimersByTimeAsync(TIMINGS.analyzingCrossfadeMs));
    expect(shownCards()).toEqual(['s-living']);
    await act(() => vi.advanceTimersByTimeAsync(TIMINGS.mockAnalysisMs - TIMINGS.analyzingCardMs - TIMINGS.analyzingCrossfadeMs));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('AI 경험 카드 및 프로필생성이 완료되었습니다.');
    expect(screen.queryByText(/경험자산 카드 \d+장이 만들어졌습니다/)).toBeNull();
    expect(screen.getByRole('link', { name: '다음' })).toHaveAttribute('href', '/cluster');
    expect(container.querySelectorAll('article')).toHaveLength(0);
  });

  it('분석 로딩: 화면을 벗어나면 분석 요청 · 카드 타이머가 정리된다', async () => {
    const baseline = vi.getTimerCount();
    const { unmount } = renderRoute('/analyzing', { fakeTimers: true });
    await screen.findByRole('progressbar');
    await act(() => vi.advanceTimersByTimeAsync(TIMINGS.analyzingCardMs + 100)); // 교차 중에 벗어나기
    expect(vi.getTimerCount()).toBeGreaterThan(baseline);
    unmount();
    act(() => vi.advanceTimersByTime(20));
    expect(vi.getTimerCount()).toBe(baseline);
  });

  it('이야기 만들기: 생성 중 버튼 비활성 → 3.4초 뒤 결과', async () => {
    const { user } = renderRoute('/story', { fakeTimers: true });
    const generate = await screen.findByRole('button', { name: 'AI로 생성하기' });

    // 기록 형태: 소설/에세이 · 영상 콘텐츠 · 자기계발서 (인터뷰 원고 없음)
    expect(screen.getAllByRole('button', { pressed: false }).map((el) => el.textContent)).toEqual(
      expect.arrayContaining(['영상 콘텐츠', '자기계발서']),
    );
    expect(screen.queryByRole('button', { name: '인터뷰 원고' })).toBeNull();
    await user.click(screen.getByRole('button', { name: '자기계발서' }));
    expect(screen.getByRole('button', { name: '자기계발서' })).toHaveAttribute('aria-pressed', 'true');

    await user.click(generate);
    expect(generate).toBeDisabled();
    expect(screen.getAllByText('이야기를 읽고 있습니다').length).toBeGreaterThan(0);

    await act(() => vi.advanceTimersByTimeAsync(1100));
    expect(screen.getAllByText('시간 순서를 정리하고 있습니다').length).toBeGreaterThan(0);

    await act(() => vi.advanceTimersByTimeAsync(2300));
    expect(screen.getByRole('heading', { name: '우물이 있던 자리 — 안동 구시장 45년' })).toBeInTheDocument();
    expect(generate).toBeEnabled();
    // 결과 제목은 고른 형식 이름을 따른다 (내용은 같은 예시 글 — 알려진 한계)
    expect(screen.getAllByText(/자기계발서가 만들어졌습니다/).length).toBeGreaterThan(0);
    // 임시저장은 미구현 → 프로토타입 안내
    const alert = vi.spyOn(window, 'alert').mockImplementation(() => {});
    await user.click(screen.getByRole('button', { name: '임시저장' }));
    expect(alert).toHaveBeenCalledWith('프로토타입 화면입니다.');
    alert.mockRestore();
  });

  it('이야기 만들기: 화면을 벗어나면 생성 요청과 타이머가 정리된다', async () => {
    const baseline = vi.getTimerCount();
    const { user, unmount } = renderRoute('/story', { fakeTimers: true });
    await user.click(await screen.findByRole('button', { name: 'AI로 생성하기' }));
    await user.click(screen.getByRole('button', { name: '음성으로 입력하기' }));
    expect(vi.getTimerCount()).toBeGreaterThan(baseline);
    unmount();
    // 테스트 환경의 0ms·애니메이션 프레임(16ms) 타이머만 흘려보낸다.
    // 앱 타이머(음성 3.2초 · 생성 3.4초 · 문구 1.1초)가 남아 있으면 여기서 실패한다.
    act(() => vi.advanceTimersByTime(20));
    expect(vi.getTimerCount()).toBe(baseline);
  });
});
