# create-otbon-app

## 0.5.0

### Patch Changes

- @otbon/cli@0.5.0

## 0.4.0

### Minor Changes

- 33a263a: 링크와 아이콘을 채웠어요.
  
  - 웹 Button·IconButton에 `href`가 생겼어요. 주면 같은 모양의 링크(`<a>`)가 돼요. `isExternal`이면 새 창으로 열고 스크린리더에 알려요.
  - 웹 Card에 `isExternal`이 생겼어요. `onPress`를 함께 주면 열면서 클릭을 셀 수 있어요.
  - `RouterProvider`를 `@otbon/react`에서 내보내요. Next 템플릿은 처음부터 라우터와 연결돼 있어요.
  - Flutter에 Phosphor 아이콘 전체(일반·채움)를 `OtbonPhosphor`로 넣었어요. 웹·RN은 Phosphor 패키지를 쓰는 법을 문서에 적었어요.

### Patch Changes

- 46e4595: 패키지 정보의 홈페이지가 문서 사이트(https://otbon.yunjichoi.dev)를 가리켜요.
- 2aced81: Expo 시작 템플릿: 글꼴을 못 불러와도 흰 화면에서 멈추지 않고 기본 글꼴로 그려요.
- 46b438b: README와 DESIGN.md에서 비공개 저장소의 문서(.md)로 가는 링크를 뺐어요. 컴포넌트 목록은 묶음별 이름으로 정리했어요
- Updated dependencies [46e4595]
- Updated dependencies [46b438b]
  - @otbon/cli@0.4.0

## 0.3.0

### Minor Changes

- Flutter 템플릿이 `otbon_flutter`를 GitHub 태그 대신 pub.dev에서 같은 번호(`^0.3.0`)로 받는다

### Patch Changes

- Updated dependencies [1e562f1]
  - @otbon/cli@0.3.0

## 0.2.0

### Minor Changes

- b03467b: Flutter 시작 템플릿(`--template flutter`): 브랜드 테마 `lib/otbon_theme.dart`, 첫 화면 예시, `otbon_flutter`를 배포 태그에 고정한 git 의존성. flutter 명령이 있으면 iOS·Android 프로젝트도 만든다

### Patch Changes

- Updated dependencies [cd27045]
  - @otbon/cli@0.2.0

## 0.1.1

### Patch Changes

- Updated dependencies
  - @otbon/cli@0.1.1

## 0.1.0

### Minor Changes

- 첫 공개 버전. 토큰(CSS·SCSS·JS·React Native·Dart·DESIGN.md), 웹 컴포넌트 27개, React Native 컴포넌트 26개, `otbon init`·`otbon build`, 시작 템플릿(React + Vite, Next.js, Expo)과 `npm create otbon-app`.

### Patch Changes

- Updated dependencies
  - @otbon/cli@0.1.0
