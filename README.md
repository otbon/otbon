# 옷본 (Otbon)

> 본은 하나, 옷은 여러 벌.
> 브랜드 값 다섯 개만 바꾸면 같은 컴포넌트가 다른 브랜드 화면이 되는, 웹·React Native·Flutter 공용 디자인 시스템.

[문서 사이트](https://otbon.yunjichoi.dev) · [npm @otbon/react](https://www.npmjs.com/package/@otbon/react) · [pub.dev otbon_flutter](https://pub.dev/packages/otbon_flutter) · [만든 사람 포트폴리오](https://yunjichoi.dev)

옷본은 옷을 재단할 때 대는 종이 본입니다. 본 하나로 원단만 바꿔 여러 벌을 만들듯,
옷본은 하나의 뼈대(토큰·컴포넌트 스펙)에 브랜드 값 다섯 개만 바꿔 서로 다른 서비스를 만듭니다.

## 한눈에 보기

| | |
| --- | --- |
| 기간 | 2026.12 ~ · 1인 개발 |
| 배포 | npm `@otbon/*`, pub.dev `otbon_flutter` (버전은 위 링크에서) |
| 규모 | 웹 컴포넌트 49종 · 앱(React Native·Flutter) 48종 · 웹 레시피 7종 |
| 적용 사례 | [Duckeep](https://duckeep.com) — 옷본으로 만든 첫 서비스 |

## 핵심 기능

- **브랜드 값 다섯 개로 테마 교체**: 브랜드 색, 회색 온도, 글꼴, 모서리(shape), 밀도(density)만 정하면 색 단계와 컴포넌트 값이 함께 바뀝니다.
- **명령 한 줄로 프로젝트에 적용**: `otbon init`이 `otbon.config.json`, 토큰, `DESIGN.md`를 만들고, 만들 때 글자(4.5:1)와 테두리(3:1) 대비를 검사합니다. 버튼 글자는 브랜드 색의 밝기로 흰색·어두운색을 고르고, 공공·인증 프로젝트는 `--contrast wcag2`로 WCAG 2 기준을 씁니다.
- **세 플랫폼에서 같은 이름**: 원본 토큰(DTCG JSON) 하나에서 CSS 변수·SCSS·TS·Dart를 만들고, React·React Native·Flutter 컴포넌트가 같은 토큰 이름을 읽습니다.
- **시작 템플릿**: `npm create otbon-app`으로 React + Vite, Next.js, Expo, Flutter 프로젝트를 브랜드 값과 함께 바로 만듭니다.
- **골라 쓰는 레시피**: 흐림 머리글, 위로 뜨는 카드, 화면 폭에 맞춰 커지는 큰 제목 같은 웹 표현을 `data-recipe` 속성 하나로 얹습니다(`@otbon/recipes`). 기본 컴포넌트는 그대로 두고, '동작 줄이기'를 켜면 움직임을 끕니다.

```bash
npm i -D @otbon/cli
npx otbon init --color "#D4FF3A" --gray warm --shape pill --density default
# otbon.config.json, otbon/(CSS·SCSS·JS·RN·Dart 토큰), DESIGN.md 가 생긴다
```

## 기술 스택

| 영역 | 기술 |
| --- | --- |
| 모노레포 | pnpm, Turborepo, Changesets, TypeScript |
| 토큰 | DTCG JSON, Style Dictionary v5, OKLCH 색 생성(culori) |
| 웹 | React 19, react-aria-components, CSS Modules + CSS 변수, Vitest, Testing Library, axe-core |
| 앱 | React Native(Expo), Flutter(widgets 계층) |
| 문서 | Next.js 정적 사이트, Storybook |

## 설계에서 고민한 점

- **기본값은 감이 아니라 데이터로.** 국내 서비스 27곳의 공개 화면 분석 자료와 공개 디자인 시스템 2종(당근 Seed, 원티드 Montage)에서 글자 크기·높이·모서리 값을 모아 비교하고, 여러 서비스가 겹치는 지점에서 기본값을 골랐습니다. 컴포넌트를 만들 때마다 국내 서비스 화면을 직접 재서 값을 정합니다. 예를 들어 버튼 높이는 40px·48px이 가장 많아(중앙값 40) 40px을 기본으로 두고 밀도에 따라 36px·44px을 고를 수 있게 했고, 모서리는 버튼 높이에 비례하게(40px → 10, 48px → 14, 56px → 16) 정했습니다. ([docs/research](docs/research))
- **결정은 기록으로.** 값을 고른 이유와 고르지 않은 대안을 ADR(설계 결정 기록)로 남겨, 다음에 값을 바꿀 때 근거로 씁니다. ([docs/adr](docs/adr))
- **화면은 의미 토큰만 읽는다.** 토큰을 원시 값 → 의미 → 컴포넌트 세 단계로 나누고, 화면과 컴포넌트에서는 색·크기 값을 직접 쓰지 못하게 린트 규칙(`@otbon/lint-config`)으로 막았습니다.
- **공유하는 건 결정, 코드는 플랫폼별로.** 웹과 앱은 접근성·포커스·애니메이션 방식이 달라 렌더링 코드는 나누고, 토큰 이름과 props 이름만 맞췄습니다.

## 상태

지금은 **0.x** 버전입니다. 1.0 전까지는 0.1 → 0.2처럼 가운데 숫자가 바뀔 때 쓰는 법(토큰 이름, props)이 바뀔 수 있습니다. 바뀐 점은 패키지마다 `CHANGELOG.md`에 적습니다.

- 웹(`@otbon/react`), iOS·Android(`@otbon/react-native`, `otbon_flutter`)를 실제 화면에서 확인했습니다.
- Node.js 22 이상이 필요합니다(`@otbon/cli`, `create-otbon-app`).

## 원칙

- 원본은 `tokens/`의 DTCG JSON 하나. 나머지(CSS·TS·Dart·Figma 변수·DESIGN.md)는 모두 생성물이다.
- 화면과 컴포넌트는 의미(semantic) 토큰만 쓴다. 색·크기 값을 직접 쓰지 않는다.
- 브랜드가 바꾸는 값은 다섯 개뿐이다: 브랜드 색, 회색 온도, 글꼴, 모서리 스타일, 밀도.

## 시작하기

```bash
corepack enable          # package.json 의 pnpm 버전을 자동으로 사용
pnpm install
pnpm build               # 토큰 빌드 (packages/tokens/dist)
pnpm test                # 대비 검사, 타입 검사, 린트 규칙 검사
open packages/tokens/dist/preview/index.html   # 토큰 미리보기
```

| 명령 | 하는 일 |
| --- | --- |
| `pnpm otbon theme create` | 새 브랜드 테마 만들기 (질문으로 입력, 대비 검사) |
| `pnpm otbon theme preview` | 테마 비교 페이지 만들기 |
| `pnpm --filter @otbon/screens build` | 화면 시안 만들기, 모바일·데스크톱 (`apps/screens/dist/index.html`) |
| `pnpm site` | 문서 사이트 (http://localhost:3100). 옷본 패키지를 먼저 빌드한다. 공개 주소는 https://otbon.yunjichoi.dev (배포 준비 커밋을 올리면 자동 배포, ADR-0013) |
| `pnpm --filter @otbon/docs dev` | Storybook(웹 컴포넌트, 테마·다크 전환, 상태 점검표) |
| `pnpm --filter @otbon/native-preview start` | React Native 미리보기 앱(Expo, 기기·시뮬레이터에서 QR로 열기) |
| `pnpm starter:vite` | 시작 템플릿 실행. 옷본 패키지를 먼저 빌드한다 (`starter:next`, `starter:expo`도 같다) |
| `pnpm tokens:generate` | 색 단계(OKLCH)와 브랜드 토큰을 다시 만든다 (`scripts/`) |
| `pnpm build` | 모든 패키지 빌드 (Turborepo) |
| `pnpm test` | 모든 검사 |
| `pnpm changeset` | 패키지 변경 기록 남기기 (배포 전) |
| `pnpm version-packages` | 버전 올리기. npm 패키지와 `otbon_flutter`(pubspec·변경 기록)를 같은 번호로 |
| `pnpm release` → `cd packages/flutter && flutter pub publish` | npm 배포 후 pub.dev 배포 |

## 다른 프로젝트에서 쓰기

새 프로젝트는 시작 템플릿으로 만든다.

```bash
npm create otbon-app          # 템플릿(React + Vite, Next.js, Expo, Flutter)과 브랜드 값을 묻는다
```

이미 있는 프로젝트에는 옷본을 붙인다.

```bash
npm i @otbon/react            # React Native 앱이면 @otbon/react-native, Flutter 앱이면 flutter pub add otbon_flutter
npm i -D @otbon/cli
npx otbon init                # otbon.config.json, otbon/(토큰), DESIGN.md 를 만든다
```

컴포넌트는 색·크기를 직접 갖지 않고 토큰 이름(`--ob-color-bg-accent` 등)만 읽는다. 그래서 프로젝트마다 `otbon/`의 토큰만 바꿔 끼우면 같은 컴포넌트가 그 브랜드 모양이 된다.
브랜드를 바꿀 때는 `otbon.config.json`을 고치고 `npm run otbon:build`. 자세한 내용은 [@otbon/cli](packages/theme-cli/README.md)와 [ADR-0012](docs/adr/0012-client-project-setup.md).

## 구조

```
otbon/
├── tokens/                 원본. DTCG JSON (*.tokens.json)
│   ├── primitive/          색 단계, 크기 단계, 모션
│   ├── semantic/           light / dark
│   ├── component/          button, input …
│   └── brands/             default, example-* (테마마다 폴더 하나, config.json만 사람이 고침)
├── packages/
│   ├── tokens/             @otbon/tokens        Style Dictionary 빌드 → CSS 변수, SCSS, TS, Dart
│   ├── theme-cli/          @otbon/cli           브랜드 입력 → 테마 생성, 대비 검사, 고객 프로젝트 init
│   ├── create-otbon-app/   create-otbon-app     시작 템플릿으로 새 프로젝트 만들기
│   ├── react/              @otbon/react         웹 컴포넌트 (CSS Modules + CSS 변수)
│   ├── flutter/            otbon_flutter        Flutter 컴포넌트(Dart 패키지, pub.dev)
│   ├── react-native/       @otbon/react-native  RN 컴포넌트 (Expo 호환)
│   ├── recipes/            @otbon/recipes       골라 쓰는 웹 표현(움직임·효과), ADR-0015
│   └── lint-config/        @otbon/lint-config   값 직접 입력 금지 규칙
├── apps/
│   ├── site/               문서 사이트 (Next.js 정적 사이트, 옷본으로 그림)
│   ├── docs/               Storybook (웹 컴포넌트 상태 점검표)
│   ├── native/             RN 미리보기 앱 (Expo)
│   ├── flutter_preview/    Flutter 미리보기 앱 (웹·iOS)
│   └── screens/            토큰으로 그린 화면 시안
├── starters/               vite-react, next, expo, flutter 시작 템플릿
├── scripts/                토큰 생성 스크립트 (packages/theme-cli 의 생성기를 호출)
└── docs/
    ├── adr/                결정 기록
    ├── research/           Phase 0 조사 (서비스 27곳 비교)
    └── specs/              컴포넌트 스펙 (세 플랫폼 공통)
```

## 진행 상황

| Phase | 내용 | 상태 |
| --- | --- | --- |
| 0 | 조사와 결정 | 완료 (ADR 0001~0007) |
| 1 | 토큰 파이프라인과 기반 | 진행 중 (빌드·대비 검사·미리보기·린트·CI 완료, 기본값 화면 검토 남음) |
| 2 | 테마 엔진과 CLI | 완료 (ADR-0008) |
| 3 | 컴포넌트 스펙과 화면 시안 | 진행 중 (스펙 49개(`docs/specs`), 화면 시안 모바일 3개·데스크톱 3개 `apps/screens`). Figma 라이브러리는 v1.0으로 미룸 |
| 4 | 웹 컴포넌트 | 완료 (1차 스펙 26개 전부: 행동 4개, 입력 7개, 표시 6개, 피드백 4개, 겹침 3개, 탐색 3개. 컴포넌트마다 레퍼런스 실측 후 값 확정. Storybook `apps/docs`) |
| 5 | React Native 컴포넌트 | 완료 (ADR-0011: Expo SDK 58·RN 0.88, StyleSheet + 토큰. 미리보기 앱 `apps/native`, iOS 기기 확인. Android 확인은 Phase 9) |
| 6 | 시작 템플릿, DESIGN.md, 문서 (MVP) | 완료 (DESIGN.md 생성: `@otbon/tokens/design.md`. 고객 프로젝트 `otbon init`·`otbon build`, ADR-0012. 시작 템플릿 vite-react·next·expo와 `npm create otbon-app`. 문서 사이트 `apps/site`, ADR-0013) |
| 7 | Flutter | 완료 (ADR-0014. `otbon_flutter`, widgets 계층만 사용. 미리보기 앱 `apps/flutter_preview`(웹·iOS). 시작 템플릿 `--template flutter`. iOS 시뮬레이터 확인) |
| 8 | 2차 컴포넌트, 패턴, 화면 템플릿 | 완료 (2차 컴포넌트 21개 웹·RN·Flutter(SideNav는 웹만), 패턴 6개와 말투 가이드 `docs/patterns`, 웹 화면 템플릿 6개 `apps/site/templates`) |
| 9 | 검증과 v1.0 | 진행 중 (Android 확인, 실제 적용 피드백 반영(TimePicker·QuantityPicker·링크·아이콘 추가), 가상 외주 두 개로 적용 시간 측정, 문서 사이트 배포 `otbon.yunjichoi.dev`. 0.4.0: 웹 49개, RN 48개, Flutter 48개. 0.5.0: `@otbon/recipes` 추가(Phase 10 레시피 층을 v1.0과 나란히 시작, ADR-0015). 남은 것: 10분 적용 시나리오 실측, v1.0) |

## 라이선스

[MIT](LICENSE) © 2026 Yunji Choi. 아이콘 원본 Phosphor Icons(MIT) 등 포함된 외부 자료의 라이선스는 각 패키지의 `THIRD_PARTY_LICENSES`를 따른다.
