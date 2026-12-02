/**
 * 이미지 교체 지점 — 파일을 바꾸려면 src/assets/images/ 의 파일을 같은 이름으로 덮어쓰거나
 * 아래 import 경로만 바꾸면 된다. Vite 가 빌드 시 파일명에 해시를 붙여 캐시 문제를 자동 해결한다.
 * (원본 파일은 저장소 최상위 image/ 폴더에 그대로 보존되어 있다.)
 *
 * 원본 → 사이트용 파일
 *   image/첫번째 이미지.png → ai-guide-robot.png (1단계 AI 로봇, 1:1 투명 PNG)
 *   경험 카드 이미지 (원본: new image/시니어 이미지(카드)/1~5.png, 1536×1024 PNG → WebP 품질 86 으로 변환해 용량 축소)
 *     1.png 지역 경험자형     → cluster-regional.webp (3단계 군집 결과)
 *     2.png 생활 노하우형     → cluster-living.webp   (2단계 로딩 카드: 생활 노하우형)
 *     3.png 연륜 기술형       → cluster-craft.webp    (2단계 로딩 카드: 연륜 기술형)
 *     4.png 돌봄·양육 경험형  → cluster-care.webp     (2단계 로딩 카드: 돌봄·양육 경험형)
 *     5.png 취미·여가 경험형  → home-hero.webp        (홈 인사 배너)
 *   규격: 3:2 · 1536×1024 · 테두리/둥근 모서리 없이 꽉 채움. 제목 · 설명이 그림 안에 있으므로 자르지 않고 전체를 보여 준다.
 *
 * 이미지가 없거나 불러오지 못하면 각 화면이 그라데이션/기본 그림으로 자동 대체한다.
 */
import aiGuideRobot from '../assets/images/ai-guide-robot.png';
import clusterRegional from '../assets/images/cluster-regional.webp';
import clusterLiving from '../assets/images/cluster-living.webp';
import clusterCraft from '../assets/images/cluster-craft.webp';
import clusterCare from '../assets/images/cluster-care.webp';
import homeHero from '../assets/images/home-hero.webp';

export const IMAGES = {
  aiGuideRobot,
  clusterRegional,
  clusterLiving,
  clusterCraft,
  clusterCare,
  homeHero,
} as const;
