import { useEffect, useId, useRef, useState } from 'react';
import { PageContainer, PageHeader, Tip } from '../../components/layout/Page';
import { Button } from '../../components/ui/Button';
import {
  STORY_DEFAULT_DRAFT,
  STORY_FORMATS,
  STORY_PLACEHOLDER,
  STORY_PROGRESS_MESSAGES,
} from '../../data/mock/story';
import { withSubjectParticle } from '../../lib/format';
import { notifyPrototype } from '../../lib/prototype';
import { cx } from '../../lib/cx';
import type { StoryFormatId } from '../../types/domain';
import { useMicPrototype } from './useMicPrototype';
import { useStoryGenerator } from './useStoryGenerator';
import styles from './StoryPage.module.css';

function MicIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3z" />
      <path d="M19 11a7 7 0 0 1-14 0" />
      <line x1="12" y1="19" x2="12" y2="22" />
      <line x1="8" y1="22" x2="16" y2="22" />
    </svg>
  );
}

function prefersReducedMotion(): boolean {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

/**
 * 나만의 이야기 만들기.
 * ⚠️ AI 생성은 시연용: 형식 선택·입력 내용과 관계없이 고정된 인터뷰 원고가 나온다 (PROGRESS.md 참고).
 */
export function StoryPage() {
  const inputId = useId();
  const [format, setFormat] = useState<StoryFormatId>('interview');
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
    <PageContainer>
      <PageHeader
        title="나만의 이야기 만들기"
        description="기억나는 대로 적어 주세요. 문장이 매끄럽지 않아도, 순서가 뒤섞여도 괜찮습니다. AI가 정리해 드립니다."
      />

      <div className={styles.editor}>
        <div className={styles.formats} role="group" aria-label="만들 형식 선택">
          {STORY_FORMATS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="hit-area"
              aria-pressed={format === item.id}
              onClick={() => setFormat(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <label htmlFor={inputId}>어떤 이야기를 남기고 싶으신가요?</label>
        <div className={styles.textareaWrap}>
          <textarea
            id={inputId}
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder={STORY_PLACEHOLDER}
          />
          <span className={cx(styles.micHint, mic.hintVisible && styles.micHintShow)} aria-hidden="true">
            {mic.hintText}
          </span>
          <button
            type="button"
            className={cx(styles.mic, mic.listening && styles.micOn)}
            onClick={mic.toggle}
            aria-label="음성으로 입력하기"
            aria-pressed={mic.listening}
            title="음성으로 입력하기"
          >
            <MicIcon />
          </button>
        </div>

        <div className={styles.tools}>
          <Button variant="gold" onClick={runGenerate} disabled={loading}>
            AI로 생성하기
          </Button>
          <span className={styles.hint}>약 30초 정도 걸립니다. 결과는 언제든 고치실 수 있습니다.</span>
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

        {story.status === 'done' && story.result && (
          <div className={styles.result} ref={resultRef}>
            <div className={styles.resultHead}>
              <span aria-hidden="true">✓</span> {withSubjectParticle(resultFormatLabel)} 만들어졌습니다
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
                영상 대본으로 바꾸기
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
      </div>

      <Tip>
        원문은 그대로 보관됩니다. AI가 정리한 글은 회원님이 확인하고 승인하기 전에는 어디에도 공개되지 않으며,
        음성·사진·글의 이용 범위는 회원님이 직접 정하실 수 있습니다.
      </Tip>
    </PageContainer>
  );
}
