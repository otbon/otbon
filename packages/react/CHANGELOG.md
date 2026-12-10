# @otbon/react

## 0.3.0

### Minor Changes

- 43c9416: 기본값 점검: 모바일 가장자리 여백 16 → 20(목록 줄 여백도 같이), 누르는 동안 버튼·아이콘 버튼·칩·FAB가 0.97로 살짝 작아짐(`motion.pressed-scale`, 동작 줄이기면 꺼짐)

### Patch Changes

- Updated dependencies [43c9416]
  - @otbon/tokens@0.3.0

## 0.2.0

### Minor Changes

- 32dc23e: 2차 컴포넌트 첫 묶음: SearchField, SegmentedControl, Banner, ProgressBar. 의미 토큰 `color.bg.thumb`(바탕 위에 떠 있는 손잡이, 다크에서도 보이게)를 더했다
- fadd71a: 2차 컴포넌트 두 번째 묶음: Slider(값·범위), OtpField, Stepper(가로·세로), Rating(고르기·보여 주기)
- 1bb60dc: 2차 컴포넌트 세 번째 묶음: Accordion(inline·separated), Pagination(번호·compact, 좁으면 줄어듦), Breadcrumb, Popover
- 4042db0: 2차 컴포넌트 네 번째 묶음: Carousel(점·숫자, 다음 장 보기), Timeline, Drawer, Fab, SplitButton
- da2f2e2: 2차 컴포넌트 다섯 번째 묶음: Table(정렬·고르기), SideNav(웹), DatePicker(웹 팝오버, 앱 아래 시트 달력), FileUpload(사진 칸·파일 줄)

### Patch Changes

- b8271ff: Table: 폭을 정하지 않은 열도 120보다 좁아지지 않고(좁은 화면은 표 안에서 가로 스크롤), 한글 단어 중간에서 줄을 바꾸지 않아요
- Updated dependencies [cd27045]
- Updated dependencies [32dc23e]
- Updated dependencies [fadd71a]
- Updated dependencies [1bb60dc]
- Updated dependencies [4042db0]
- Updated dependencies [da2f2e2]
  - @otbon/tokens@0.2.0

## 0.1.1

### Patch Changes

- Updated dependencies
  - @otbon/tokens@0.1.1

## 0.1.0

### Minor Changes

- 첫 공개 버전. 토큰(CSS·SCSS·JS·React Native·Dart·DESIGN.md), 웹 컴포넌트 27개, React Native 컴포넌트 26개, `otbon init`·`otbon build`, 시작 템플릿(React + Vite, Next.js, Expo)과 `npm create otbon-app`.

### Patch Changes

- Updated dependencies
  - @otbon/tokens@0.1.0
