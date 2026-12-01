import { fireEvent, render } from '@testing-library/react';
import { SkipProvider } from './SkipProvider';
import { createSkipBus, useOnSkip } from './skipContext';

function Listener({ onSkip }: { onSkip: () => void }) {
  useOnSkip(onSkip);
  return <textarea aria-label="입력" />;
}

describe('createSkipBus', () => {
  it('구독 해제 후에는 호출되지 않는다', () => {
    const bus = createSkipBus();
    const fn = vi.fn();
    const off = bus.subscribe(fn);
    bus.trigger();
    off();
    bus.trigger();
    expect(fn).toHaveBeenCalledTimes(1);
  });
});

describe('SkipProvider', () => {
  it('S 키와 더블클릭으로 건너뛰기, 입력창·단축키 조합에서는 무시', () => {
    const onSkip = vi.fn();
    const { getByLabelText, unmount } = render(
      <SkipProvider>
        <Listener onSkip={onSkip} />
      </SkipProvider>,
    );
    fireEvent.keyDown(document.body, { key: 's' });
    fireEvent.keyDown(document.body, { key: 'S' });
    fireEvent.doubleClick(document.body);
    expect(onSkip).toHaveBeenCalledTimes(3);

    fireEvent.keyDown(getByLabelText('입력'), { key: 's' });
    fireEvent.doubleClick(getByLabelText('입력'));
    fireEvent.keyDown(document.body, { key: 's', ctrlKey: true });
    expect(onSkip).toHaveBeenCalledTimes(3);

    unmount();
    fireEvent.keyDown(document.body, { key: 's' });
    expect(onSkip).toHaveBeenCalledTimes(3); // 리스너 정리 확인
  });
});
