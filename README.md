# 나이태 — 시니어 경험자산 플랫폼 (프로토타입)

시니어가 살아온 경험을 AI 인터뷰로 정리해 **경험자산**으로 만들고, 그 경험이 필요한 기관·기업의 미션과 팀 프로젝트에 연결하는 서비스의 **시연용 프로토타입**입니다.

> ⚠️ **현재는 프로토타입입니다.** 화면에 보이는 회원·미션·랭킹 데이터는 모두 가상 데이터이며, AI 분석·음성 인식·이야기 생성·로그인·데이터 저장은 **아직 구현되지 않았습니다.** 구현 현황은 [PROGRESS.md](PROGRESS.md)를 보세요.

## 화면 구성

| 주소 | 화면 | 설명 |
|---|---|---|
| `#/interview` | AI 경험 인터뷰 | 15초 뒤 '다음' 버튼 표시 (시연 연출) |
| `#/analyzing` | AI 분석 로딩 | 15초 로딩 연출 후 완료 |
| `#/cluster` | 군집 결과 | 5초 뒤 '다음' |
| `#/profile` | AI 프로필 완성 | 3초 뒤 '다음' |
| `#/home` | 홈 | 점수 · 미션 · 팀 · 이야기 · 랭킹 요약 |
| `#/missions` | 개인 미션 | |
| `#/teams` | 팀 프로젝트 | |
| `#/story` | 이야기 만들기 | 형식 선택 · 음성 입력(연출) · AI 생성(고정 결과) |
| `#/ranking` | 랭킹 | |

**개발 모드 전용 화면:** `npm run dev` 로 실행했을 때만 `#/dev/experience-cards` 에서 경험 카드 12종 · 로딩 예시 5종 · 데이터 누락/긴 글자 예외를 한 번에 볼 수 있습니다. 배포 빌드에는 포함되지 않습니다.

**시연 팁:** 화면을 더블클릭하거나 키보드 `S` 키를 누르면 대기 시간과 로딩을 건너뜁니다 (입력창 안에서는 동작하지 않음).

## 기술 스택

- React 19 · TypeScript (strict) · Vite 8
- React Router 8 (기본: HashRouter)
- CSS Modules + CSS 변수(디자인 토큰), Stitch 시안 기반 — 디자인 규칙은 [DESIGN.md](DESIGN.md)
- 테스트: Vitest + Testing Library, Playwright (Chromium · Microsoft Edge) + axe-core
- 상태 관리 라이브러리 없음 (필요해질 때 도입)

## 실행 방법 (Windows)

### 준비

- **Node.js 22.22 이상** (`node -v` 로 확인. 개발 시 사용 버전: 26.13)
- Git

### 설치와 실행

PowerShell 또는 명령 프롬프트에서:

```powershell
npm install
npm run dev
```

터미널에 표시되는 주소(기본 `http://localhost:5173`)를 브라우저로 엽니다.

### 자주 쓰는 명령

| 명령 | 하는 일 |
|---|---|
| `npm run dev` | 개발 서버 (수정하면 바로 반영) |
| `npm run build` | 배포용 빌드 → `dist/` (GitHub Pages용 HashRouter) |
| `npm run build:cloudflare` | Cloudflare Pages 등 루트 도메인용 빌드 (BrowserRouter, `/` 경로) |
| `npm run preview` | 빌드 결과 미리보기 (`http://127.0.0.1:4173`) |
| `npm run typecheck` | 타입 검사 |
| `npm run lint` | 코드 규칙 검사 |
| `npm test` | 단위·통합 테스트 |
| `npm run test:e2e:install` | (처음 한 번) 브라우저 테스트용 Chromium 설치 |
| `npm run test:e2e` | 실제 브라우저 테스트 (먼저 `npm run build` 필요) |
| `npm run verify` | 위 검사를 모두 순서대로 실행 |
| `npm audit` | 의존성 보안 취약점 검사 |

브라우저 테스트는 Windows에 설치된 **Microsoft Edge**도 함께 사용합니다. Edge가 없으면 `playwright.config.ts`에서 `edge-desktop` 항목을 지우세요.

### Windows에서 주의할 점

- **OneDrive 폴더:** 이 프로젝트가 OneDrive 동기화 폴더 안에 있으면 `node_modules`(수만 개 파일)도 동기화됩니다. 설치 중 `EPERM`·파일 잠김 오류가 나면 OneDrive 동기화를 잠시 멈추고 다시 시도하세요. 가능하면 OneDrive 밖(예: `C:\dev\modu`)에서 작업하는 것을 권장합니다.
- **Git Bash에서 `/`로 시작하는 환경 변수:** Git Bash는 `VITE_BASE=/` 같은 값을 `C:/Program Files/Git/`으로 바꿔 버립니다. 환경 변수를 직접 넘기지 말고 `npm run build:cloudflare`처럼 미리 만든 명령을 쓰세요.
- 줄바꿈은 `.gitattributes`로 LF로 통일되어 있습니다.

## 폴더 구조

```
modu/
├─ index.html              앱 진입 HTML (글꼴 · 메타 태그)
├─ legacy/index.html       ★ 원본 프로토타입 (수정 금지 · 기록용)
├─ design/                 Stitch 디자인 시안 (현재 디자인의 기준)
├─ image/                  ★ 원본 이미지 (한글 파일명 · 보존)
├─ src/
│  ├─ main.tsx             앱 시작점
│  ├─ app/                 라우터 · 공통 레이아웃 · 라우트 데이터 · 숨은 건너뛰기
│  ├─ features/            화면별 코드 (onboarding, home, missions, teams, story, ranking, app-shell)
│  ├─ components/          여러 화면이 함께 쓰는 UI (버튼, 대체 이미지, 미션 카드, 페이지 틀)
│  ├─ hooks/               공통 훅 (시간 지연 표시, 로딩 진행, 이미지 상태)
│  ├─ services/            데이터 소스 — 현재 mock, 향후 Supabase/AI API 로 교체하는 지점
│  ├─ data/mock/           시연용 가상 데이터
│  ├─ types/               도메인 타입 (UI ↔ 데이터 소스 계약)
│  ├─ config/              시간 · 경로 · 이미지 · 환경 설정
│  ├─ styles/              디자인 토큰 · 전역 스타일
│  └─ assets/images/       앱에서 쓰는 이미지 (원본을 영문 이름으로 복사)
├─ tests/e2e/              Playwright 브라우저 테스트 (기능 · 접근성 · 반응형 · 디자인 회귀)
```

## 배포

현재 GitHub Pages는 **main 브랜치 최상위의 `index.html`을 그대로** 서비스하고 있습니다. 이 브랜치를 main에 합치면 기존 방식으로는 사이트가 동작하지 않으므로, `npm run build`로 만든 `dist/` 폴더를 배포하도록(GitHub Actions 또는 gh-pages 브랜치) 바꿔야 합니다. **배포 방식 변경은 승인 후 진행합니다.**

- GitHub Pages(하위 경로 `/modu/`): `npm run build` → `dist/` 배포. HashRouter라 새로고침해도 404가 나지 않습니다.
- Cloudflare Pages(루트 도메인): `npm run build:cloudflare` → `dist/` 배포. 주소가 `/home`처럼 깔끔해지며, Cloudflare Pages는 `404.html`이 없으면 모든 경로를 `index.html`로 돌려주므로 별도 설정이 필요 없습니다.

### Cloudflare Pages 연결 설정 (예정)

Cloudflare 대시보드 → Workers & Pages → Create → Pages → Connect to Git → 이 저장소 선택 후:

| 항목 | 값 |
|---|---|
| Production branch | `migration/react-vite` (main 에 합친 뒤에는 `main`) |
| Framework preset | None (또는 Vite) |
| Build command | `npm run build:cloudflare` |
| Build output directory | `dist` |
| Node 버전 | 저장소의 `.node-version`(22)을 자동 사용 |
| 환경 변수 | 필요 없음 (`.env.cloudflare`에 포함) |

- 보안 헤더 · 캐시 설정은 `public/_headers`에 있습니다 (Cloudflare에서만 적용).
- 배포된 사이트 브라우저 테스트 (PowerShell):
  ```powershell
  $env:E2E_BASE_URL="https://modu-cf0.pages.dev"; $env:E2E_ROUTER_MODE="browser"; npx playwright test
  ```
- Cloudflare에 배포해도 GitHub Pages(main)의 기존 사이트에는 영향이 없습니다.

## 관련 문서

- [PROGRESS.md](PROGRESS.md) — 구현 완료 · 미구현 기능, 진행 상황, 알려진 문제
- [DESIGN.md](DESIGN.md) — 색상 · 글꼴 · 디자인 토큰 · UI · 접근성 규칙
- [CLAUDE.md](CLAUDE.md) — 개발 규칙 (사람과 AI 도우미 공통)
