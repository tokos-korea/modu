# CLAUDE.md — 개발 규칙

이 저장소에서 작업하는 사람과 AI 도우미가 **항상** 지켜야 할 규칙입니다. 규칙을 바꿀 때는 이유와 함께 이 파일을 수정하세요.

## 프로젝트 한 줄 요약

시니어 경험자산 플랫폼 **나이태**(구 ALL FOR ONE)의 시연용 프로토타입. React 19 + TypeScript(strict) + Vite 8 + React Router 8 + CSS Modules. 주 사용자는 **시니어**이지만, 노인 전용 복지 앱이 아니라 시니어의 경험 · 전문성을 자산으로 연결하는 **현대적인 스타트업 플랫폼**이며 청년층까지 확장합니다 (디자인 기준: [DESIGN.md 디자인 철학](DESIGN.md#디자인-철학-2026-12-06-개정)).

## 절대 규칙

1. **GitHub Push · 배포는 저장소 소유자의 명시적 승인 없이 하지 않는다.** 커밋은 작업 브랜치에서만 한다.
2. **보존 파일은 수정하지 않는다.**
   - `legacy/index.html` — 원본 프로토타입(마이그레이션 전 기록).
   - `design/stitch-reference.html` — 현재 디자인의 기준이 된 Stitch 시안.
   - `image/` — 원본 이미지(한글 파일명).
3. **구현되지 않은 기능을 구현된 것처럼 만들지 않는다.** 가짜 결과를 보여주는 기능은 코드 주석(`⚠️`)과 [PROGRESS.md](PROGRESS.md)에 미구현으로 표시하고, 버튼은 `notifyPrototype()`(“프로토타입 화면입니다.”)을 호출한다.
4. **디자인은 [DESIGN.md](DESIGN.md)(Stitch 기준)를 따른다.** 바꿔야 하면 DESIGN.md에 이유와 함께 기록하고 디자인 회귀 기준 이미지를 갱신한다.
5. 작업 후 `npm run verify`(타입 검사 → 린트 → 단위 테스트 → 빌드 → 브라우저 테스트)가 통과해야 완료로 본다. 통과하지 못했거나 실행하지 못한 검사는 숨기지 말고 보고한다.

## 코드 구조 규칙

| 무엇을 | 어디에 |
|---|---|
| 화면(페이지) | `src/features/<기능>/` — 컴포넌트 + `*.module.css` + 기능 전용 훅 |
| 여러 화면 공용 UI | `src/components/` |
| 공용 훅 | `src/hooks/` |
| 도메인 타입 | `src/types/domain.ts` |
| 데이터 접근 | `src/services/` (인터페이스: `dataSource.ts`) |
| 시연용 가상 데이터 | `src/data/mock/` |
| 라우트 로더 · 로더 데이터 훅 | `src/app/routeData.ts` |
| 시간 · 경로 · 이미지 · 환경 · 표시 규칙 | `src/config/` |
| 경험 유형 12종 · 그림 연결 · 그림별 글자 좌표 | `config/experienceTypes.ts` · `config/assets.ts` · `config/experienceCardLayouts.ts` |
| 외부 응답 → 도메인 타입 변환 | `src/services/mappers/` |
| 디자인 토큰 · 전역 CSS | `src/styles/` |

- **UI 컴포넌트는 `dataSource`를 직접 부르지 않는다.** 화면 진입 시 필요한 데이터는 `routeData.ts`의 로더로 불러오고, 사용자 동작으로 생기는 요청(예: 이야기 생성)만 기능 훅에서 호출한다.
- **화면 문구에 데이터 값을 직접 쓰지 않는다.** 이름 · 점수 · 개수 등은 데이터에서 계산한다 (예: “경험자산 카드 6장” → `user.assets.length`).
- 대기 시간 같은 숫자는 `config/timings.ts`에만 둔다.
- 화면 이동은 `config/routes.ts`의 `PATHS` 상수만 사용한다.
- 경험 카드는 `components/experience/ExperienceCard` 하나로 그린다. 로고 · 제목 · 설명 · 아이콘 · 공란은 그림에 이미 있으므로 HTML로 다시 만들지 않고, 그림의 빈 6칸에 데이터만 얹는다. 그림을 바꾸면 `experienceCardLayouts.ts`의 좌표를 그림을 보고 다시 측정한다(그림마다 위치가 다름).
- 이미지는 `config/assets.ts`에서 import 한다. 이미지가 없거나 깨져도 화면이 망가지지 않도록 `FallbackImage`를 쓴다.

## 실제 서비스 연결 시 (Supabase · AI · STT)

1. `src/services/dataSource.ts`의 `DataSource` 인터페이스를 구현하는 새 파일을 만든다 (예: `services/supabase/supabaseDataSource.ts`).
2. `src/services/index.ts`와 `config/env.ts`의 `DataSourceKind`에 선택지를 추가한다.
3. 외부 응답은 `types/domain.ts` 타입으로 **변환(mapper)한 뒤** 넘긴다. UI는 수정하지 않는 것이 목표.
4. `vite.config.ts`의 CSP `connect-src`에 API 도메인을 추가한다.
5. 음성 입력은 `features/story/useMicPrototype.ts`, 인터뷰 화면은 `features/onboarding/InterviewScreen.tsx`가 교체 지점이다.
6. **비밀 키(서비스 키 등)를 `VITE_` 환경 변수에 넣지 않는다** — 브라우저 번들에 그대로 노출된다. 공개 가능한 키(Supabase anon key)만 사용하고 권한은 RLS(행 수준 보안)로 제한한다.

## 보안 규칙

- `innerHTML`, `outerHTML`, `dangerouslySetInnerHTML` 사용 금지 (ESLint가 막음).
- 외부 CSS/JS를 추가할 때는 버전을 고정하고 가능하면 SRI(`integrity`)를 단다. 새 외부 도메인은 CSP에도 추가한다.
- 오류 화면에 내부 오류 내용을 노출하지 않는다 (`ErrorPage`는 개발 모드에서만 콘솔 출력).
- 의존성을 추가하면 `npm audit`을 실행하고 `package-lock.json`을 함께 커밋한다. 꼭 필요한 라이브러리만 추가한다.
- `.env`·비밀 값은 커밋하지 않는다 (`.env.example`, `.env.cloudflare`만 커밋).

## 접근성 규칙 (시니어 대상)

자세한 기준은 [DESIGN.md](DESIGN.md#접근성-규칙). 아래는 **최소 기준**이며, 접근성을 이유로 세련됨 · 전문성을 희생하지 않는다 — 글자 · 버튼을 일괄적으로 키우지 말고 대비 · 터치 영역 · 정보 구조로 확보한다 (2026-12-06 디자인 철학 개정). 핵심:
- 글자 색은 배경 대비 4.5:1 이상, 글자 크기는 `rem` 단위.
- 터치 대상은 48px 이상(보이는 크기를 못 키우면 `hit-area` 클래스).
- 모든 화면에 `<h1>` 하나, 화면 이동 시 h1으로 포커스가 이동한다(`RootLayout`).
- 숨겨진 버튼에는 `inert`를 걸어 키보드·화면 읽기 프로그램에서도 숨긴다.
- 상태 변화(로딩·완료)는 `role="status"` 영역으로 알린다.
- 새 화면은 `tests/e2e/a11y.spec.ts`의 axe 검사를 통과해야 한다.

## 스타일 규칙

- CSS Modules(`*.module.css`) + `src/styles/tokens.css`의 CSS 변수. Tailwind는 쓰지 않는다.
- 여러 모듈이 공유하는 키프레임(`pop`, `blink`)은 `base.css`에 있고, 모듈에서는 **반드시** `animation: global(pop) ...`처럼 `global()`로 감싼다. 감싸지 않으면 조용히 동작하지 않는다.
- `prefers-reduced-motion` 대응을 새 애니메이션에도 넣는다.

## 디자인 도구 운영 규칙

디자인 철학은 [DESIGN.md 디자인 철학](DESIGN.md#디자인-철학-2026-12-06-개정)을 따른다.

| 도구 | 담당 영역 |
|---|---|
| frontend-design (플러그인) | 전체 디자인 방향 · 시각적 정체성 |
| ui-ux-pro-max (플러그인) | 디자인 시스템 · 사용자 경험 |
| design-taste-frontend | 차별화 · 전형적인 AI 디자인 제거 |
| impeccable | 디자인 검수 · 세부 완성도 |
| emil-design-eng | 애니메이션 · 인터랙션 |
| Playwright MCP | 실제 브라우저 화면 · 기능 검증 |

1. 우선순위: 사용자 직접 지시 > 이 프로젝트의 디자인 철학(DESIGN.md) > 각 도구 지침.
2. 접근성 · 사용성 최소 기준(DESIGN.md 접근성 규칙)은 어떤 도구 지침보다 우선해 반드시 지킨다.
3. 각 도구는 위 담당 영역에서만 쓴다. 작업마다 필요한 도구만 고르고, 모든 도구를 한꺼번에 쓰지 않는다.
4. 같은 작업을 여러 도구로 반복하지 않는다 (예: 검수는 impeccable 한 번 → 확인은 Playwright).
5. 기존 디자인 시스템(tokens.css · CSS Modules · 3색 체계 · ExperienceCard 등)은 도구 지침만을 근거로 바꾸지 않는다. 도구가 Tailwind · shadcn/ui · 새 글꼴 · 새 색상 등을 권해도 이 프로젝트 방식으로 옮겨 적용한다.
6. 지침 충돌로 중요한 디자인 변경이 필요하면, 충돌 내용과 대안을 설명하고 승인을 받은 뒤 진행한다.
7. 외부 API와 이미지 생성 기능(ui-ux-pro-max의 Gemini 로고 · 아이콘 생성 등)은 쓰지 않는다. impeccable은 사용 통계를 끈 상태(`DO_NOT_TRACK=1`)로만 실행하고, `/impeccable init`처럼 프로젝트에 파일을 만드는 명령은 승인 후 실행한다.
8. 토큰 절약: 도구 지침 문서는 필요한 부분만 읽고, 화면 검증은 바뀐 화면 · 필요한 폭만 확인한다.

## 테스트 규칙

- 단위·통합: `src/**/*.test.ts(x)` (Vitest + Testing Library). 시간 흐름은 가짜 타이머로 검사하고, **언마운트 후 타이머가 남지 않는지** 확인한다.
- 브라우저: `tests/e2e/` (Playwright). `flows`(기능), `a11y`(axe), `responsive`(320~1440px), `visual`(디자인 회귀: 기준 이미지와 비교).
- 디자인 회귀 검사가 실패하면 `test-results/` 의 비교 이미지를 확인한다. 의도한 변경이면 DESIGN.md에 기록하고 `npx playwright test visual --update-snapshots` 로 기준 이미지를 갱신한다 (화면을 눈으로 확인한 뒤).

## Windows 환경 메모

- 프로젝트가 OneDrive 폴더 안에 있다. 설치·빌드 중 파일 잠김(`EPERM`)이 나면 동기화를 잠시 멈춘다.
- Git Bash에서는 `/`로 시작하는 환경 변수 값이 Windows 경로로 바뀐다 → npm 스크립트(`build:cloudflare`)를 사용한다.
- `vite preview`는 `127.0.0.1`에 고정되어 있다 (`localhost`가 IPv6로만 열려 테스트가 접속하지 못하는 문제 방지).

## 브랜치

- 마이그레이션 작업 브랜치: `migration/react-vite`. main 에 합치기 전에 배포 방식(dist 배포) 변경이 필요하다 — README의 “배포” 참고.
