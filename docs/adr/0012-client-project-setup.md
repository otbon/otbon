# ADR-0012: 고객 프로젝트는 `otbon init`으로 브랜드 토큰과 DESIGN.md를 프로젝트 안에 만든다

- 상태: 확정
- 날짜: 2026-12-09

## 상황

외주 프로젝트마다 브랜드 색·모양·밀도가 다르다. 지금까지 브랜드 테마는 옷본 저장소의 `tokens/brands/<이름>/`에서만 만들 수 있었고, 빌드 스크립트도 저장소 경로(`../../../tokens`)를 전제로 했다.
고객 프로젝트에서 바로 쓰려면 다음을 정해야 한다.

- 브랜드 설정을 어디에 두는가
- 만든 토큰을 어디에 두고, 저장소에 넣는가
- 웹·React Native·Flutter가 각각 무엇을 불러오는가
- 코딩 에이전트가 읽을 DESIGN.md를 어디에 두는가

## 결정

1. **설정 파일**: 프로젝트 루트의 `otbon.config.json` 하나.
   - 브랜드 값(`name`, `brandColor`, `grayTemperature`, `font`, `shape`, `density`, `onAccent`, `contrast`)은 저장소 테마의 `config.json`과 같은 형식이다.
   - 위치 값은 `out`(기본 `otbon`)과 `designMd`(기본 `DESIGN.md`, `false`면 복사하지 않음) 두 개다.
2. **명령**:
   - `otbon init`: 빠진 값을 질문으로 받아 설정 파일을 쓰고, 바로 빌드한다.
     - 이름의 기본값은 `package.json`의 `name`(스코프는 뺀다)이다.
     - `package.json`에 `otbon:build` 스크립트를 넣는다.
     - 프레임워크를 짐작해 사용법을 알려 준다: `expo`·`react-native`는 RN, `next`·`vite`·`react-dom`은 웹, `pubspec.yaml`은 Flutter.
   - `otbon build`: 위로 올라가며 `otbon.config.json`을 찾아 다시 빌드한다.
     - 옷본 저장소 안에서 `--brand`를 주면 이전처럼 저장소 테마를 빌드한다.
3. **결과물**: `otbon/brand/`(DTCG 브랜드 파일)과 `otbon/dist/`(css·scss·js·json·native·dart·design).
   - 둘 다 프로젝트 저장소에 넣는다. 그래야 CI·배포·팀원 PC에서 CLI 없이 앱을 빌드할 수 있다.
   - 파일 수가 적고(브랜드 하나, 밝기 둘), 브랜드를 바꿀 때만 달라진다.
   - 대비 검사(ADR-0008)를 빌드 때마다 돌린다. 기준에 못 미치면 파일은 만들되 종료 코드 1로 알린다.
4. **불러오는 법**:
   - 웹: 앱 진입점에서 `@otbon/tokens/css` 대신 `./otbon/dist/css/tokens.css`를 불러온다. `@otbon/react` 컴포넌트는 CSS 변수만 읽으므로 그대로 쓴다.
   - React Native: `./otbon/dist/native`를 `OtbonProvider`의 `themes`에 넘긴다.
   - Flutter: `init`이 `lib/otbon_theme.dart`를 만들고, `OtbonTheme(themes: otbonThemes)`에 넘긴다(ADR-0014).
5. **DESIGN.md**: 이 브랜드 값으로 만든 DESIGN.md를 프로젝트 루트에 복사한다.
   - 코딩 에이전트가 프로젝트를 열면 바로 읽는 자리이기 때문이다.
   - 제목은 `<이름> 디자인 시스템 (옷본 기반)`이다.
6. **패키지**:
   - `@otbon/tokens`는 빌드된 `dist` 외에 원본 토큰(`tokens/`, 브랜드는 default만)과 빌드 스크립트(`scripts/`)를 함께 배포한다. 원본 토큰은 배포 직전(`prepack`)에 저장소 루트에서 복사한다.
   - 스크립트는 패키지 안의 `tokens/`가 있으면 그것을, 없으면 저장소 루트의 `tokens/`를 읽는다(`OTBON_SOURCE`로 바꿀 수 있다).
   - `@otbon/cli`는 `@otbon/tokens`를 dependency로 두고 Node 모듈 해석으로 찾는다. 그래서 저장소 안과 고객 프로젝트에서 같은 코드가 돈다.
   - Style Dictionary와 culori는 `@otbon/tokens`의 dependency로 옮긴다.

## 검토한 대안

- **설치할 때 빌드(`postinstall`)하고 결과물은 저장소에 넣지 않기**: 저장소는 깨끗하지만, 설치 스크립트를 막는 환경(pnpm 기본 설정, CI 캐시)에서 토큰이 없어 앱이 깨진다. 결과물이 작아서 넣는 쪽이 낫다.
- **런타임에 브랜드 값으로 토큰 계산**: 설정 하나로 끝나지만 앱마다 색 계산 코드와 culori를 싣게 되고, 대비 검사를 미리 할 수 없다.
- **고객 프로젝트에도 `tokens/brands/<이름>/` 구조 그대로**: 저장소 구조와 같아 설명이 쉽지만, 고객 프로젝트에는 브랜드가 하나뿐이라 폴더가 한 겹 더 생길 뿐이다.
- **`otbon.config.js`(코드 설정)**: 주석과 계산을 쓸 수 있지만, 다른 도구(Flutter, 에이전트)가 읽기 어렵다. 값 몇 개라 JSON이면 충분하다.

## 시작 템플릿 (추가 결정)

- `starters/`에 vite-react, next, expo 템플릿을 둔다. 고객 프로젝트는 `npm create otbon-app`(패키지 `create-otbon-app`)으로 템플릿을 복사하고, 이어서 `otbon init`이 브랜드를 입힌다.
- 템플릿은 `dev`·`build`(Expo는 `start`) 전에 `otbon build`를 자동으로 돌린다. 옷본 패키지를 업데이트한 뒤 토큰을 다시 만드는 일을 잊지 않게 하기 위해서다. CLI는 devDependency라 CI에도 설치되어 있다.
- 템플릿마다 `AGENTS.md`를 둔다. 코딩 에이전트가 `DESIGN.md`와 옷본 컴포넌트를 먼저 쓰고, 값을 직접 적지 않게 하는 짧은 규칙이다.
- `@otbon/react` 빌드 결과 맨 위에 `'use client'`를 붙인다. Next.js App Router의 서버 컴포넌트에서 그대로 불러 쓸 수 있다.

## 결과

- 고객 프로젝트에서 `npx @otbon/cli init` 한 번으로 웹·RN·Flutter 토큰과 DESIGN.md가 생긴다.
- 옷본 토큰이 바뀌면(패키지 업데이트) `otbon build`로 다시 만든다. 브랜드 값은 그대로 남는다.
- 다음 단계인 시작 템플릿(vite-react, next, expo)은 이 명령으로 브랜드를 넣는다.
