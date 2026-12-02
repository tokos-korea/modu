import { render, screen, within } from '@testing-library/react';
import { EXPERIENCE_ART_IMAGES } from '../../config/assets';
import { EXPERIENCE_CARD_LAYOUTS } from '../../config/experienceCardLayouts';
import type { ExperienceCardData, ExperienceTypeId } from '../../types/domain';
import { ExperienceCard } from './ExperienceCard';

const full: ExperienceCardData = {
  id: 't1',
  experienceType: 'regional',
  keywords: ['지역 상권 변화', '지역 역사·문화', '지역 커뮤니티 활동', '네 번째는 표시 안 함'],
  duration: '38년',
  region: '수원시',
  expertise: '지역 조사',
};

describe('ExperienceCard', () => {
  it('유형에 맞는 그림을 쓰고, 빈칸 6곳에 데이터만 표시한다 (유형 이름 · 설명은 그림 설명으로만)', () => {
    const { container } = render(<ExperienceCard card={full} />);
    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('src', EXPERIENCE_ART_IMAGES.regional);
    expect(img).toHaveAccessibleName(/지역 경험자형 경험 카드/);
    const keywords = within(screen.getByRole('list', { name: '경험 키워드' })).getAllByRole('listitem');
    expect(keywords.map((li) => li.textContent)).toEqual(['지역 상권 변화', '지역 역사·문화', '지역 커뮤니티 활동']);
    expect(screen.getByText('38년')).toBeInTheDocument();
    expect(screen.getByText('수원시')).toBeInTheDocument();
    expect(screen.getByText('지역 조사')).toBeInTheDocument();
    // 그림 속 고정 문구(제목)를 글자로 다시 그리지 않는다
    expect(container.querySelector('figcaption')?.textContent).not.toContain('지역 경험자형');
  });

  it('값이 없는 칸은 비워 두고 화면 읽기용으로만 "미등록"을 알린다 (임의로 채우지 않음)', () => {
    const { container } = render(<ExperienceCard card={{ id: 't2', experienceType: 'education', keywords: ['  ', ''] }} />);
    expect(screen.queryByRole('list', { name: '경험 키워드' })).not.toBeInTheDocument();
    expect(screen.getByText('경험 키워드 미등록')).toHaveClass('sr-only');
    expect(screen.getAllByText('미등록')).toHaveLength(3);
    // 보이는 글자 칸은 하나도 없다
    expect(container.querySelectorAll('[title]')).toHaveLength(0);
  });

  it('예시 그림 variant: 예시 그림이 있는 유형은 예시 그림, 없는 유형은 본 규격 그림', () => {
    const { rerender } = render(<ExperienceCard card={full} variant="example" />);
    expect(screen.getByRole('figure')).toHaveAttribute('data-art', 'example-regional');
    rerender(<ExperienceCard card={{ ...full, experienceType: 'history' }} variant="example" />);
    expect(screen.getByRole('figure')).toHaveAttribute('data-art', 'history');
  });

  it('그림별 좌표를 쓴다 — 같은 칸이라도 그림마다 위치가 다르다', () => {
    const left = (type: ExperienceTypeId) => {
      const { container, unmount } = render(<ExperienceCard card={{ ...full, experienceType: type }} />);
      const x = container.querySelector<HTMLElement>('[title="지역 조사"]')?.style.getPropertyValue('--x');
      unmount();
      return x;
    };
    expect(left('regional')).not.toBe(left('agriculture'));
    expect(EXPERIENCE_CARD_LAYOUTS.agriculture.region.maxWidth).toBeLessThan(EXPERIENCE_CARD_LAYOUTS.regional.region.maxWidth);
  });

  it('장식용(decorative)이면 화면 읽기 프로그램에서 숨긴다', () => {
    const { container } = render(<ExperienceCard card={full} decorative />);
    expect(container.querySelector('figure')).toHaveAttribute('aria-hidden', 'true');
  });
});
