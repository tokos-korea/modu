import type { StoryFormat, StoryResult } from '../../types/domain';

export const STORY_FORMATS: StoryFormat[] = [
  { id: 'interview', label: '인터뷰 원고' },
  { id: 'essay', label: '에세이' },
  { id: 'video-script', label: '영상 대본' },
  { id: 'lesson', label: '교육 자료' },
];

/** 입력창에 미리 채워 두는 예시 원문 */
export const STORY_DEFAULT_DRAFT =
  '안동 구시장에서 스물여섯에 포목점을 열었다. 그때는 장날이면 사람이 밀려서 제대로 걷지를 못했다. 시장 한가운데 우물이 하나 있었는데 지금은 없어졌고, 그 자리에 주차장이 들어섰다. 옆집 신발가게 아저씨는 40년을 같이 장사했다.';

export const STORY_PLACEHOLDER =
  '예) 안동 구시장에서 스물여섯에 포목점을 시작했다. 그때는 장날이면 사람이 밀려서 걷지를 못했다. 시장 안에 우물이 하나 있었는데 지금은 없어졌다…';

/** 생성 중 순서대로 바뀌는 문구 */
export const STORY_PROGRESS_MESSAGES = [
  '이야기를 읽고 있습니다',
  '시간 순서를 정리하고 있습니다',
  '인터뷰 형식으로 다듬고 있습니다',
] as const;

/**
 * 시연용 고정 결과.
 * ⚠️ 알려진 한계: 형식 선택과 입력 내용에 관계없이 항상 이 인터뷰 원고가 나온다.
 *    실제 AI 연동 단계에서 해결한다 (PROGRESS.md 참고).
 */
export const MOCK_STORY_RESULT: StoryResult = {
  format: 'interview',
  title: '우물이 있던 자리 — 안동 구시장 45년',
  sections: [
    {
      question: '처음 시장에 들어오신 게 언제였습니까?',
      answer:
        '스물여섯이었습니다. 구시장 안쪽에 포목점을 열었어요. 그때는 장날이 되면 사람이 밀려서 앞으로 걷지를 못했습니다. 지금은 그 말을 하면 아무도 안 믿어요.',
    },
    {
      question: '그 시절 시장은 지금과 어떻게 달랐나요?',
      answer:
        '시장 한가운데 우물이 하나 있었습니다. 상인들이 거기서 물을 길어 쓰고, 아이들은 그 앞에서 놀았지요. 지금은 우물이 없어지고 그 자리에 주차장이 들어섰습니다. 자리가 없어지니 사람 모이던 것도 같이 없어지더군요.',
    },
    {
      question: '가장 오래 함께한 이웃은 누구셨습니까?',
      answer:
        '옆집 신발가게 하던 양반입니다. 40년을 나란히 장사했어요. 손님이 없는 날은 서로 가게를 봐주고, 비 오면 천막을 같이 쳤습니다.',
    },
  ],
};
