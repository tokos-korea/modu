import type { Mission, TeamProject } from '../../types/domain';

/** 시연용 개인 미션 — 홈 요약과 상세 화면이 같은 데이터를 쓴다 */
export const MOCK_MISSIONS: Mission[] = [
  {
    kind: 'mission',
    id: 'm-andong-market',
    organization: '안동시청 도시재생과',
    title: '1970–80년대 안동 시장 상권 변화 구술 인터뷰',
    description:
      '원도심 재생계획 수립을 위해, 그 시기 시장에서 직접 장사를 하셨거나 생활하신 분의 기억이 필요합니다. 어떤 가게가 있었고 사람들이 어떻게 오갔는지, 기록으로 남지 않은 이야기를 들려주시면 됩니다.',
    fitScore: 96,
    summary: '2시간 · 대면',
    meta: [
      { label: '소요', value: '2시간' },
      { label: '방식', value: '대면 인터뷰' },
      { label: '장소', value: '안동시청 3층' },
      { label: '마감', value: '10월 2일' },
    ],
    chips: [
      { label: '지역 45년 거주', matched: true },
      { label: '상업 경험', matched: true },
      { label: '구술 가능', matched: false },
    ],
  },
  {
    kind: 'mission',
    id: 'm-blood-pressure',
    organization: '메디온헬스',
    title: '시니어용 가정혈압계 사용성 평가단',
    description:
      '65세 이상 사용자가 실제 집에서 2주간 써 보시고, 버튼 크기·소리 안내·설명서 등 불편했던 점을 알려주시는 미션입니다. 제품은 무상 제공되며 평가 후 그대로 가지실 수 있습니다.',
    fitScore: 91,
    summary: '2주 · 자택 사용 후 설문',
    meta: [
      { label: '기간', value: '2주' },
      { label: '방식', value: '자택 사용 + 설문 3회' },
      { label: '모집', value: '20명 중 14명' },
      { label: '마감', value: '9월 28일' },
    ],
    chips: [
      { label: '장기 제품 사용', matched: true },
      { label: '생활·돌봄', matched: true },
      { label: '스마트폰 설문 가능', matched: false },
    ],
  },
  {
    kind: 'mission',
    id: 'm-rice-cooker',
    organization: '대성전자 상품기획팀',
    title: '전기밥솥 20년 사용자 심층 리서치',
    description:
      '같은 브랜드 밥솥을 오래 써 오신 분의 이야기를 듣습니다. 왜 바꾸지 않으셨는지, 어떤 기능은 한 번도 안 쓰셨는지 — 짧은 설문으로는 나오지 않는 이야기를 찾고 있습니다.',
    fitScore: 84,
    summary: '90분 · 화상',
    meta: [
      { label: '소요', value: '90분' },
      { label: '방식', value: '화상 인터뷰' },
      { label: '보조', value: '접속 도우미 지원' },
      { label: '마감', value: '10월 10일' },
    ],
    chips: [
      { label: '장기 제품 사용', matched: true },
      { label: '가사 경험', matched: false },
    ],
  },
  {
    kind: 'mission',
    id: 'm-dialect-voice',
    organization: '보이스랩 AI',
    title: '경상 방언 음성 녹음 데이터 수집',
    description:
      '안동 지역 방언을 자연스럽게 구사하시는 분의 음성이 필요합니다. 준비된 문장과 자유 대화를 녹음하며, 음성 데이터의 이용 범위와 보관 기간은 계약 전 화면에서 확인하고 동의하실 수 있습니다.',
    fitScore: 79,
    summary: '4회차 · 방문 녹음',
    meta: [
      { label: '기간', value: '4회차 / 3주' },
      { label: '방식', value: '방문 녹음' },
      { label: '권리', value: '이용범위 사전 고지' },
      { label: '마감', value: '10월 15일' },
    ],
    chips: [
      { label: '방언·언어', matched: true },
      { label: '지역 45년 거주', matched: true },
    ],
  },
];

/** 시연용 팀 프로젝트 */
export const MOCK_TEAM_PROJECTS: TeamProject[] = [
  {
    kind: 'team',
    id: 't-andong-archive',
    organization: '경상북도문화재단',
    title: '안동 원도심 생활사 아카이브 구축',
    description:
      '1960년대부터의 원도심 생활을 직접 겪으신 다섯 분이 한 팀이 되어, 구역을 나눠 기억을 기록하고 서로 교차 확인합니다. 결과물은 시민 아카이브로 공개되며 참여자 이름이 함께 남습니다.',
    fitScore: 94,
    summary: '5인 팀 · 3개월 · 3자리 남음',
    meta: [
      { label: '기간', value: '3개월' },
      { label: '팀', value: '5인 중 2인 확정' },
      { label: '역할', value: '구술 기록 · 사진 고증' },
      { label: '저작권', value: '참여자 공동 표기' },
    ],
    confirmedMembers: ['박', '이'],
    openSlots: 3,
  },
  {
    kind: 'team',
    id: 't-bank-app',
    organization: '한빛은행 디지털본부',
    title: '시니어 금융앱 화면 개선 자문단',
    description:
      '실제로 은행 앱을 쓰시면서 막혔던 지점을 여섯 분이 함께 짚어 주는 프로젝트입니다. 6주 동안 격주로 모여 화면을 같이 보며 이야기하고, 개선안이 실제 앱에 반영됩니다.',
    fitScore: 88,
    summary: '6인 팀 · 6주',
    meta: [
      { label: '기간', value: '6주' },
      { label: '팀', value: '6인 중 4인 확정' },
      { label: '방식', value: '격주 오프라인 3회' },
      { label: '장소', value: '대구 지역본부' },
    ],
    confirmedMembers: ['최', '한', '정', '윤'],
    openSlots: 2,
  },
  {
    kind: 'team',
    id: 't-care-survey',
    organization: '안동시 사회복지협의회',
    title: '농촌 마을 돌봄공백 실태 현장조사',
    description:
      '마을 사정을 아는 분들이 직접 이웃을 찾아가 돌봄이 닿지 않는 가구를 확인합니다. 외부 조사원이 몇 달 걸려 알아내는 것을 마을에 오래 사신 분은 하루면 아십니다.',
    fitScore: 76,
    summary: '4인 팀 · 8주',
    meta: [
      { label: '기간', value: '8주' },
      { label: '팀', value: '4인 모집 중' },
      { label: '역할', value: '가구 방문 · 기록' },
      { label: '교육', value: '사전 3시간 제공' },
    ],
    confirmedMembers: ['서'],
    openSlots: 3,
  },
];
