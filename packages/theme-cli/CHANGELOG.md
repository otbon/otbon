# @otbon/cli

## 0.5.0

### Patch Changes

- Updated dependencies [933d65d]
  - @otbon/tokens@0.5.0

## 0.4.0

### Patch Changes

- 46e4595: 패키지 정보의 홈페이지가 문서 사이트(https://otbon.yunjichoi.dev)를 가리켜요.
- 46b438b: README와 DESIGN.md에서 비공개 저장소의 문서(.md)로 가는 링크를 뺐어요. 컴포넌트 목록은 묶음별 이름으로 정리했어요
- Updated dependencies [46e4595]
- Updated dependencies [7bfe3c6]
- Updated dependencies [46b438b]
- Updated dependencies [c95271f]
  - @otbon/tokens@0.4.0

## 0.3.0

### Patch Changes

- 1e562f1: `otbon init`이 웹 사용법을 진입 파일(src/main.tsx) 기준 경로로 보여 주고, 글꼴·컴포넌트 CSS·ToastProvider까지 함께 알려 줘요
- Updated dependencies [43c9416]
  - @otbon/tokens@0.3.0

## 0.2.0

### Minor Changes

- cd27045: Flutter용 Dart 출력을 바꿨다. 고정 상수 클래스(`otbon_tokens.dart`) 대신, `otbon_flutter` 패키지의 `OtbonTokens` 클래스로 만든 값(`otbon_theme.dart`의 `otbonThemes`)을 낸다. Flutter 프로젝트에서 `otbon init`을 하면 `lib/otbon_theme.dart`를 만든다.

### Patch Changes

- Updated dependencies [cd27045]
- Updated dependencies [32dc23e]
- Updated dependencies [fadd71a]
- Updated dependencies [1bb60dc]
- Updated dependencies [4042db0]
- Updated dependencies [da2f2e2]
  - @otbon/tokens@0.2.0

## 0.1.1

### Patch Changes

- `@otbon/react`·`@otbon/react-native`만 설치할 때 토큰 빌드 도구(Style Dictionary, culori)가 따라오지 않게 했다. 빌드 도구는 `@otbon/cli`와 함께 설치된다.
- Updated dependencies
  - @otbon/tokens@0.1.1

## 0.1.0

### Minor Changes

- 첫 공개 버전. 토큰(CSS·SCSS·JS·React Native·Dart·DESIGN.md), 웹 컴포넌트 27개, React Native 컴포넌트 26개, `otbon init`·`otbon build`, 시작 템플릿(React + Vite, Next.js, Expo)과 `npm create otbon-app`.

### Patch Changes

- Updated dependencies
  - @otbon/tokens@0.1.0
