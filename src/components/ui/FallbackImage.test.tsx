import { fireEvent, render, screen } from '@testing-library/react';
import { FallbackImage } from './FallbackImage';

describe('FallbackImage', () => {
  it('swap: 실패하면 대체 요소를 보여준다', () => {
    render(<FallbackImage src="/x.png" alt="사진" fallback={<div data-testid="fb" />} />);
    expect(screen.getByAltText('사진')).toBeVisible();
    expect(screen.queryByTestId('fb')).toBeNull();
    fireEvent.error(screen.getByAltText('사진'));
    expect(screen.queryByAltText('사진')).toBeNull();
    expect(screen.getByTestId('fb')).toBeInTheDocument();
  });

  it('reveal: 로드 전에는 대체 요소, 로드 후 이미지', () => {
    render(<FallbackImage mode="reveal" src="/bot.png" alt="로봇" fallback={<svg data-testid="svg" />} />);
    expect(screen.getByTestId('svg')).toBeInTheDocument();
    fireEvent.load(screen.getByAltText('로봇'));
    expect(screen.getByAltText('로봇')).toBeVisible();
    expect(screen.queryByTestId('svg')).toBeNull();
  });

  it('주소가 비어 있으면 바로 대체 요소', () => {
    render(<FallbackImage src="" alt="빈" fallback={<div data-testid="fb" />} />);
    expect(screen.queryByAltText('빈')).toBeNull();
    expect(screen.getByTestId('fb')).toBeInTheDocument();
  });
});
