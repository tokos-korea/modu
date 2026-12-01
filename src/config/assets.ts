/**
 * 이미지 교체 지점 — 파일을 바꾸려면 src/assets/images/ 의 파일을 같은 이름으로 덮어쓰거나
 * 아래 import 경로만 바꾸면 된다. Vite 가 빌드 시 파일명에 해시를 붙여 캐시 문제를 자동 해결한다.
 * (원본 파일은 저장소 최상위 image/ 폴더에 그대로 보존되어 있다.)
 *
 * 원본 → 영문 파일명
 *   첫번째 이미지.png  → ai-guide-robot.png   (1단계 AI 로봇, 1:1 투명 PNG)
 *   두번째 이미지.png  → cluster-regional.png (3단계 군집 사진)
 *   세번째 이미지.png  → cluster-culture.png  (2단계 로딩 카드: 생활문화 전승형)
 *   네번째 이미지.png  → cluster-craft.png    (2단계 로딩 카드: 연륜 기술형)
 *   다섯번째 이미지.png → cluster-care.png     (2단계 로딩 카드: 돌봄·양육 경험형)
 *   여섯번째.png       → home-hero.png        (홈 인사 배너)
 *
 * 이미지가 없거나 불러오지 못하면 각 화면이 그라데이션/기본 그림으로 자동 대체한다.
 */
import aiGuideRobot from '../assets/images/ai-guide-robot.png';
import clusterRegional from '../assets/images/cluster-regional.png';
import clusterCulture from '../assets/images/cluster-culture.png';
import clusterCraft from '../assets/images/cluster-craft.png';
import clusterCare from '../assets/images/cluster-care.png';
import homeHero from '../assets/images/home-hero.png';

export const IMAGES = {
  aiGuideRobot,
  clusterRegional,
  clusterCulture,
  clusterCraft,
  clusterCare,
  homeHero,
} as const;
