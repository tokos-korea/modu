import { expect, test, type Page } from '@playwright/test';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import { LEGACY_URL } from './urls';
import { freezeClock, waitForFonts } from './helpers';

/**
 * 원본(legacy/index.html) 대비 디자인 비교.
 * 같은 상태의 화면을 양쪽에서 전체 페이지로 촬영해 픽셀 차이 비율을 계산한다.
 * - 애니메이션 · 전환 효과는 끄고, 시계를 고정해 같은 시점을 촬영한다.
 * - 결과(원본/새 버전/차이 이미지 + 요약 JSON)는 tests/e2e/__output__/visual/ 에 저장된다.
 *
 * 의도적으로 바꾼 부분(접근성 색 대비 보정, 터치 영역 확대, 모바일 하단 내비게이션)이 있으므로
 * 차이 0% 가 목표가 아니다. 화면별 허용치(maxDiff)는 2026-12-01 측정값 + 약 1%p 여유로 잡았다 — DESIGN.md 참고.
 * 허용치를 넘으면 의도하지 않은 디자인 변화가 생긴 것이므로 __output__ 의 diff 이미지를 확인할 것.
 */

const OUT_DIR = join(process.cwd(), 'tests', 'e2e', '__output__', 'visual');
const FREEZE = '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}';
/** 새로 추가한 모바일 하단 내비게이션은 원본에 없으므로 비교에서 제외한다 (기능은 flows.spec 에서 검사) */
const HIDE_NEW_UI = 'nav[aria-label="하단 메뉴"]{display:none!important}';

interface Scenario {
  name: string;
  /** 원본 페이지에서 같은 상태로 만드는 동작 */
  legacy: (page: Page) => Promise<void>;
  /** 새 앱의 주소 + 동작 */
  path: string;
  app?: (page: Page) => Promise<void>;
  /** 허용 차이 비율(%) — 데스크톱 / 모바일 */
  maxDiff: { desktop: number; mobile: number };
}

const go = (screen: string) => async (page: Page) => {
  await page.evaluate((id) => (window as unknown as { go: (id: string) => void }).go(id), screen);
};
const goView = (view: string) => async (page: Page) => {
  await page.evaluate(() => (window as unknown as { go: (id: string) => void }).go('app'));
  await page.evaluate((v) => (window as unknown as { view: (v: string) => void }).view(v), view);
};
const run = (ms: number) => async (page: Page) => page.clock.runFor(ms);
const seq =
  (...steps: Array<(page: Page) => Promise<void>>) =>
  async (page: Page) => {
    for (const step of steps) await step(page);
  };
const clickGenerate = async (page: Page) => {
  await page.getByRole('button', { name: 'AI로 생성하기' }).click();
  await page.clock.runFor(3_400);
};

const SCENARIOS: Scenario[] = [
  { name: '01-interview', legacy: async () => {}, path: '/interview', maxDiff: { desktop: 1.5, mobile: 2.5 } },
  { name: '02-interview-ready', legacy: run(15_000), path: '/interview', app: run(15_000), maxDiff: { desktop: 1.5, mobile: 2.5 } },
  { name: '03-analyzing', legacy: seq(go('s2'), run(1_000)), path: '/analyzing', app: run(1_000), maxDiff: { desktop: 1, mobile: 1 } },
  { name: '04-analyzing-done', legacy: seq(go('s2'), run(15_100)), path: '/analyzing', app: run(15_100), maxDiff: { desktop: 1, mobile: 1 } },
  { name: '05-cluster', legacy: seq(go('s3'), run(5_000)), path: '/cluster', app: run(5_000), maxDiff: { desktop: 1, mobile: 1 } },
  { name: '06-profile', legacy: seq(go('s4'), run(3_000)), path: '/profile', app: run(3_000), maxDiff: { desktop: 2.5, mobile: 4.5 } },
  { name: '07-home', legacy: go('app'), path: '/home', maxDiff: { desktop: 2.5, mobile: 3.5 } },
  { name: '08-missions', legacy: goView('missions'), path: '/missions', maxDiff: { desktop: 2.5, mobile: 6.5 } },
  { name: '09-teams', legacy: goView('teams'), path: '/teams', maxDiff: { desktop: 1.5, mobile: 5.5 } },
  { name: '10-story', legacy: goView('story'), path: '/story', maxDiff: { desktop: 1.5, mobile: 1.5 } },
  { name: '11-story-result', legacy: seq(goView('story'), clickGenerate), path: '/story', app: clickGenerate, maxDiff: { desktop: 1.5, mobile: 2 } },
  { name: '12-ranking', legacy: goView('rank'), path: '/ranking', maxDiff: { desktop: 1.5, mobile: 2 } },
];

async function capture(page: Page, url: string, action?: (page: Page) => Promise<void>, extraCss = ''): Promise<Buffer> {
  await freezeClock(page);
  await page.goto(url);
  await page.addStyleTag({ content: FREEZE + extraCss });
  await waitForFonts(page);
  if (action) await action(page);
  await page.evaluate(() => window.scrollTo(0, 0));
  await waitForFonts(page);
  // 이미지 디코딩 완료 대기
  await page.evaluate(() => Promise.all([...document.images].filter((i) => !i.hidden).map((i) => i.decode().catch(() => {}))));
  return page.screenshot({ fullPage: true, animations: 'disabled' });
}

/** 크기가 다른 두 이미지를 큰 쪽에 맞춰 흰 배경으로 채운다 (높이 차이도 차이로 계산됨) */
function pad(png: PNG, width: number, height: number): PNG {
  if (png.width === width && png.height === height) return png;
  const out = new PNG({ width, height });
  out.data.fill(255);
  PNG.bitblt(png, out, 0, 0, png.width, png.height, 0, 0);
  return out;
}

test.describe('원본 대비 디자인 비교', () => {
  test.skip(({ browserName }) => browserName !== 'chromium');
  const summary: Record<string, unknown> = {};

  for (const scenario of SCENARIOS) {
    test(scenario.name, async ({ page, browser }, testInfo) => {
      const kind = (page.viewportSize()?.width ?? 1280) <= 900 ? 'mobile' : 'desktop';
      const legacyPage = await browser.newPage({ viewport: page.viewportSize() });
      // 원본 HTML 은 이미지 경로가 image/ 이므로 정적 서버가 /legacy/image → /image 로 연결해 준다
      const before = PNG.sync.read(await capture(legacyPage, `${LEGACY_URL}/legacy/index.html`, scenario.legacy));
      await legacyPage.close();
      const after = PNG.sync.read(await capture(page, `/#${scenario.path}`, scenario.app, HIDE_NEW_UI));

      const width = Math.max(before.width, after.width);
      const height = Math.max(before.height, after.height);
      const a = pad(before, width, height);
      const b = pad(after, width, height);
      const diff = new PNG({ width, height });
      const changed = pixelmatch(a.data, b.data, diff.data, width, height, { threshold: 0.12 });
      const ratio = +((changed / (width * height)) * 100).toFixed(2);

      const dir = join(OUT_DIR, testInfo.project.name);
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, `${scenario.name}-1-legacy.png`), PNG.sync.write(a));
      writeFileSync(join(dir, `${scenario.name}-2-new.png`), PNG.sync.write(b));
      writeFileSync(join(dir, `${scenario.name}-3-diff.png`), PNG.sync.write(diff));
      summary[scenario.name] = {
        diffPercent: ratio,
        legacySize: `${before.width}x${before.height}`,
        newSize: `${after.width}x${after.height}`,
      };
      writeFileSync(join(dir, `${scenario.name}.json`), JSON.stringify(summary[scenario.name], null, 2));
      testInfo.annotations.push({ type: 'diff', description: `${ratio}% (${before.height}px → ${after.height}px)` });

      expect(ratio, `${scenario.name} 픽셀 차이 ${ratio}%`).toBeLessThanOrEqual(scenario.maxDiff[kind]);
    });
  }
});
