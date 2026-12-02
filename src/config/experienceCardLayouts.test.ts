import { EXPERIENCE_ART_IMAGES, type ExperienceArtId } from './assets';
import { ART_HEIGHT, ART_WIDTH, EXPERIENCE_CARD_LAYOUTS } from './experienceCardLayouts';
import { EXPERIENCE_TYPE_IDS, EXPERIENCE_TYPES } from './experienceTypes';

const artIds = Object.keys(EXPERIENCE_ART_IMAGES) as ExperienceArtId[];

describe('경험 카드 그림 · 좌표 설정', () => {
  it('12종 유형 모두 그림과 좌표가 있고, 예시 그림도 좌표가 있다', () => {
    expect(EXPERIENCE_TYPE_IDS).toHaveLength(12);
    for (const id of EXPERIENCE_TYPE_IDS) {
      const type = EXPERIENCE_TYPES[id];
      expect(EXPERIENCE_ART_IMAGES[type.cardArt], id).toBeTruthy();
      expect(EXPERIENCE_CARD_LAYOUTS[type.cardArt], id).toBeDefined();
      if (type.exampleArt) expect(EXPERIENCE_CARD_LAYOUTS[type.exampleArt], id).toBeDefined();
    }
    expect(artIds).toHaveLength(17);
  });

  it('모든 칸이 그림 안에 있고, 키워드 3줄은 겹치지 않으며, 하단 칸은 다음 칸을 침범하지 않는다', () => {
    for (const id of artIds) {
      const layout = EXPERIENCE_CARD_LAYOUTS[id];
      for (const slot of [...layout.keywords, layout.duration, layout.region, layout.expertise]) {
        expect(slot.maxWidth, id).toBeGreaterThan(100);
        expect(slot.x + slot.maxWidth, id).toBeLessThan(ART_WIDTH);
        expect(slot.y, id).toBeLessThan(ART_HEIGHT);
      }
      const [a, b, c] = layout.keywords;
      expect(b.y - a.y, id).toBeGreaterThan(80);
      expect(c.y - b.y, id).toBeGreaterThan(80);
      expect(layout.duration.x + layout.duration.maxWidth, id).toBeLessThan(layout.region.x);
      expect(layout.region.x + layout.region.maxWidth, id).toBeLessThan(layout.expertise.x);
    }
  });
});
