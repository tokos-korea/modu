/**
 * 이미지 교체 지점 — 파일을 바꾸려면 src/assets/images/ 의 파일을 같은 이름으로 덮어쓰거나
 * 아래 import 경로만 바꾸면 된다. Vite 가 빌드 시 파일명에 해시를 붙여 캐시 문제를 자동 해결한다.
 * (원본 파일은 저장소 최상위 image/ · new image/ 폴더에 그대로 보존되어 있다.)
 *
 * 원본 → 사이트용 파일 (경험 카드 그림은 1536×1024 PNG → WebP 품질 86 으로 변환해 용량 축소)
 *   image/첫번째 이미지.png → ai-guide-robot.png (1단계 AI 로봇, 1:1 투명 PNG)
 *   new image/홈 위젯 배경/홈 배너 PC · 휴대폰.png → home-hero-bg-{pc,mobile}.webp (홈 인사 위젯 배경)
 *   new image/홈 위젯 배경/이야기 PC · 휴대폰.png   → home-story-bg-{pc,mobile}.webp (홈 이야기 위젯 배경)
 *   파비콘 원본(naitae-favicon.zip 의 512px) → naitae-logo.png (헤더 로고, 둥근 사각만 잘라 144px · 모서리 투명)
 *
 *   경험 카드 12종 (원본: new image/시니어 이미지(카드)/<유형 이름>.png — 금색 테두리 · 둥근 모서리까지 포함된 카드 규격)
 *     → exp-card-<유형 ID>.webp
 *
 *   예시 그림 5종 (원본: new image/시니어 이미지(카드)/1~5.png — 테두리 없이 꽉 채운 예시용 규격)
 *     1.png 지역 경험자형    → exp-example-regional.webp (3단계 군집 결과 · 로딩 예시 카드)
 *     2.png 생활 노하우형    → exp-example-living.webp   (로딩 예시 카드)
 *     3.png 연륜 기술형      → exp-example-craft.webp    (로딩 예시 카드)
 *     4.png 돌봄·양육 경험형 → exp-example-care.webp     (로딩 예시 카드)
 *     5.png 취미·여가 경험형 → exp-example-hobby.webp    (로딩 예시 카드 · 홈 인사 배너)
 *
 * 이미지가 없거나 불러오지 못하면 각 화면이 그라데이션/기본 그림으로 자동 대체한다.
 */
import aiGuideRobot from '../assets/images/ai-guide-robot.png';
import homeHeroBgMobile from '../assets/images/home-hero-bg-mobile.webp';
import homeHeroBgPc from '../assets/images/home-hero-bg-pc.webp';
import homeStoryBgMobile from '../assets/images/home-story-bg-mobile.webp';
import homeStoryBgPc from '../assets/images/home-story-bg-pc.webp';
import logo from '../assets/images/naitae-logo.png';
import cardAgriculture from '../assets/images/exp-card-agriculture.webp';
import cardBusiness from '../assets/images/exp-card-business.webp';
import cardCare from '../assets/images/exp-card-care.webp';
import cardConsumer from '../assets/images/exp-card-consumer.webp';
import cardCraft from '../assets/images/exp-card-craft.webp';
import cardEducation from '../assets/images/exp-card-education.webp';
import cardHeritage from '../assets/images/exp-card-heritage.webp';
import cardHistory from '../assets/images/exp-card-history.webp';
import cardHobby from '../assets/images/exp-card-hobby.webp';
import cardIndustrial from '../assets/images/exp-card-industrial.webp';
import cardLiving from '../assets/images/exp-card-living.webp';
import cardRegional from '../assets/images/exp-card-regional.webp';
import exampleCare from '../assets/images/exp-example-care.webp';
import exampleCraft from '../assets/images/exp-example-craft.webp';
import exampleHobby from '../assets/images/exp-example-hobby.webp';
import exampleLiving from '../assets/images/exp-example-living.webp';
import exampleRegional from '../assets/images/exp-example-regional.webp';
import type { ExperienceTypeId } from '../types/domain';

export const IMAGES = {
  aiGuideRobot,
  logo,
  clusterRegional: exampleRegional,
  homeHero: exampleHobby,
  /** 홈 위젯 배경 (PC 3:1 · 휴대폰 3:4 / 4:3) */
  homeHeroBgPc,
  homeHeroBgMobile,
  homeStoryBgPc,
  homeStoryBgMobile,
} as const;

/** 예시 그림이 있는 경험 유형 (로딩 화면 예시용) */
export type ExampleArtTypeId = 'regional' | 'living' | 'craft' | 'care' | 'hobby';

/**
 * 경험 카드 그림 ID.
 *   <유형 ID>          — 경험 카드 본 규격 (테두리 포함)
 *   example-<유형 ID>  — 테두리 없는 예시 규격 (로딩 화면)
 * 그림마다 공란 위치가 조금씩 달라 좌표는 config/experienceCardLayouts.ts 에 그림 ID 별로 둔다.
 */
export type ExperienceArtId = ExperienceTypeId | `example-${ExampleArtTypeId}`;

export const EXPERIENCE_ART_IMAGES: Record<ExperienceArtId, string> = {
  regional: cardRegional,
  craft: cardCraft,
  heritage: cardHeritage,
  care: cardCare,
  living: cardLiving,
  industrial: cardIndustrial,
  business: cardBusiness,
  history: cardHistory,
  hobby: cardHobby,
  consumer: cardConsumer,
  education: cardEducation,
  agriculture: cardAgriculture,
  'example-regional': exampleRegional,
  'example-living': exampleLiving,
  'example-craft': exampleCraft,
  'example-care': exampleCare,
  'example-hobby': exampleHobby,
};
