import { useEffect, useId, useRef, useState } from 'react';
import { Notice, PageContainer, PageHeader } from '../../components/layout/Page';
import { Button } from '../../components/ui/Button';
import { Icon, type IconName } from '../../components/ui/Icon';
import {
  STORY_DEFAULT_DRAFT,
  STORY_FORMATS,
  STORY_PLACEHOLDER,
  STORY_PROGRESS_MESSAGES,
} from '../../data/mock/story';
import { cx } from '../../lib/cx';
import { formatNumber, withSubjectParticle } from '../../lib/format';
import { notifyPrototype } from '../../lib/prototype';
import type { StoryFormatId } from '../../types/domain';
import { useMicPrototype } from './useMicPrototype';
import { useStoryGenerator } from './useStoryGenerator';
import styles from './StoryPage.module.css';

const FORMAT_ICONS: Record<StoryFormatId, IconName> = {
  essay: 'book',
  video: 'video',
  'self-help': 'school',
};

function prefersReducedMotion(): boolean {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

/**
 * 나만의 이야기 만들기.
 * ⚠️ AI 생성은 시연용: 형식 선택·입력 내용과 관계없이 고정된 예시 글이 나온다(제목의 형식 이름만 선택을 따름). 임시저장도 미구현 (PROGRESS.md 참고).
 */
export function StoryPage() {
  const inputId = useId();
  const formatLabelId = useId();
  const [format, setFormat] = useState<StoryFormatId>('essay');
  const [text, setText] = useState(STORY_DEFAULT_DRAFT);
  const mic = useMicPrototype();
  const story = useStoryGenerator(STORY_PROGRESS_MESSAGES.length);
  const resultRef = useRef<HTMLDivElement>(null);

  const loading = story.status === 'loading';
  const progressText = STORY_PROGRESS_MESSAGES[story.messageIndex] ?? '';
  const resultFormatLabel = STORY_FORMATS.find((item) => item.id === story.result?.format)?.label ?? '';

  useEffect(() => {
    if (story.status === 'done') {
      resultRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
    }
  }, [story.status]);

  const runGenerate = () => void story.generate({ format, text });

  let liveMessage = '';
  if (mic.hintVisible) liveMessage = mic.hintText;
  else if (loading) liveMessage = progressText;
  else if (story.status === 'done') liveMessage = `${withSubjectParticle(resultFormatLabel)} 만들어졌습니다`;
  else if (story.status === 'error') liveMessage = '이야기를 만들지 못했습니다. 잠시 후 다시 시도해 주세요.';

  return (
    <PageContainer narrow>
      <PageHeader
        title="나만의 이야기 만들기"
        description="회원님의 경험을 하나의 컨텐츠 자산으로 만들어 드립니다. 가장 아름다웠던 이야기를 말해주세요."
      />

      <p className={styles.formatLabel} id={formatLabelId}>
        기록 형태 선택
      </p>
      <div className={styles.formats} role="group" aria-labelledby={formatLabelId}>
        {STORY_FORMATS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={format === item.id}
            onClick={() => setFormat(item.id)}
          >
            <Icon name={FORMAT_ICONS[item.id]} size={18} />
            {item.label}
          </button>
        ))}
      </div>

      <div className={styles.editor}>
        <label htmlFor={inputId}>어떤 이야기를 남기고 싶으신가요?</label>
        <div className={styles.textareaWrap}>
          <textarea
            id={inputId}
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder={STORY_PLACEHOLDER}
          />
          <span className={styles.charCount} aria-hidden="true">
            {formatNumber(text.length)}자
          </span>
        </div>

        <div className={cx(styles.voice, mic.listening && styles.voiceOn)}>
          <button
            type="button"
            className={styles.mic}
            onClick={mic.toggle}
            aria-label="음성으로 입력하기"
            aria-pressed={mic.listening}
            title="음성으로 입력하기"
          >
            <Icon name="mic" size={24} />
          </button>
          <div>
            <p className={styles.voiceTitle}>음성으로 제작하기</p>
            <p className={styles.voiceSub} aria-hidden="true">
              {mic.hintVisible ? mic.hintText : '마이크 버튼을 누르고 말씀해 주세요.'}
            </p>
          </div>
        </div>

        <div className={styles.tools}>
          <span className={styles.hint}>
            <Icon name="clock" size={18} />
            결과는 언제든 수정이 가능합니다.
          </span>
          <div className={styles.actions}>
            {/* ⚠️ 임시저장 미구현 — 프로토타입 안내만 띄운다 */}
            <Button variant="line" className={styles.draftButton} onClick={notifyPrototype}>
              임시저장
            </Button>
            <Button variant="primary" onClick={runGenerate} disabled={loading}>
              <Icon name="sparkle" size={18} />
              AI로 생성하기
            </Button>
          </div>
        </div>

        <p className="sr-only" role="status">
          {liveMessage}
        </p>

        {loading && (
          <div className={styles.genLoading}>
            <span className={styles.dots} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span>{progressText}</span>
          </div>
        )}

        {story.status === 'error' && <p className={styles.genError}>{liveMessage}</p>}
      </div>

      {story.status === 'done' && story.result && (
        <div className={styles.result} ref={resultRef}>
          <div className={styles.resultHead}>
            <Icon name="check" size={18} /> {withSubjectParticle(resultFormatLabel)} 만들어졌습니다
          </div>
          <h2>{story.result.title}</h2>
          {story.result.sections.map((section) => (
            <p key={section.question}>
              <b>Q. {section.question}</b>
              <br />
              {section.answer}
            </p>
          ))}
          <div className={styles.resultFoot}>
            <Button variant="smSolid" onClick={notifyPrototype}>
              내 프로필에 저장
            </Button>
            <Button variant="sm" onClick={notifyPrototype}>
              영상 컨텐츠로 바꾸기
            </Button>
            <Button variant="sm" onClick={notifyPrototype}>
              가족에게 보내기
            </Button>
            <Button variant="sm" onClick={runGenerate}>
              다시 생성
            </Button>
          </div>
        </div>
      )}

      <Notice icon="shield" title="원문 보관 및 공개 범위 안내">
        원문은 대외 비공개로 약 30일 동안 보관되며 30일 이후 자동 삭제 처리됩니다.
        <br />
        AI가 제작한 컨텐츠는 회원님이 확인하고 승인하기 전에는 어디에도 공개되지 않으며, 음성·사진·글의 이용 범위는
        회원님이 직접 정하실 수 있습니다.
      </Notice>
    </PageContainer>
  );
}
