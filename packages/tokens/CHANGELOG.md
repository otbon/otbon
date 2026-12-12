# @otbon/tokens

## 0.5.0

### Minor Changes

- 933d65d: 레시피 패키지 `@otbon/recipes`를 새로 냈어요. 첫 레시피는 흐림 머리글(`data-recipe="blur-header"`)이에요. 토큰에는 레시피 값(`recipe.*`)이 더해졌고, 앱 출력에는 들어가지 않아요.

## 0.4.0

### Minor Changes

- 7bfe3c6: QuantityPicker를 더했어요(웹·RN·Flutter). 주문 수량이나 인원처럼 정수를 −/+로 정해요. 범위 끝에서는 그쪽 버튼이 막히고, 웹은 숫자를 바로 칠 수도 있어요.
- c95271f: TimePicker를 더했어요(웹·RN·Flutter). 오전/오후·시·분 세 열에서 시간을 고르고, 값은 'HH:mm' 글자로 주고받아요. 분 간격(`minuteStep`)과 고를 수 있는 범위(`minValue`·`maxValue`)를 정할 수 있어요.

### Patch Changes

- 46e4595: 패키지 정보의 홈페이지가 문서 사이트(https://otbon.yunjichoi.dev)를 가리켜요.
- 46b438b: README와 DESIGN.md에서 비공개 저장소의 문서(.md)로 가는 링크를 뺐어요. 컴포넌트 목록은 묶음별 이름으로 정리했어요

## 0.3.0

### Minor Changes

- 43c9416: 기본값 점검: 모바일 가장자리 여백 16 → 20(목록 줄 여백도 같이), 누르는 동안 버튼·아이콘 버튼·칩·FAB가 0.97로 살짝 작아짐(`motion.pressed-scale`, 동작 줄이기면 꺼짐)

## 0.2.0

### Minor Changes

- cd27045: Flutter용 Dart 출력을 바꿨다. 고정 상수 클래스(`otbon_tokens.dart`) 대신, `otbon_flutter` 패키지의 `OtbonTokens` 클래스로 만든 값(`otbon_theme.dart`의 `otbonThemes`)을 낸다. Flutter 프로젝트에서 `otbon init`을 하면 `lib/otbon_theme.dart`를 만든다.
- 32dc23e: 2차 컴포넌트 첫 묶음: SearchField, SegmentedControl, Banner, ProgressBar. 의미 토큰 `color.bg.thumb`(바탕 위에 떠 있는 손잡이, 다크에서도 보이게)를 더했다
- fadd71a: 2차 컴포넌트 두 번째 묶음: Slider(값·범위), OtpField, Stepper(가로·세로), Rating(고르기·보여 주기)
- 1bb60dc: 2차 컴포넌트 세 번째 묶음: Accordion(inline·separated), Pagination(번호·compact, 좁으면 줄어듦), Breadcrumb, Popover
- 4042db0: 2차 컴포넌트 네 번째 묶음: Carousel(점·숫자, 다음 장 보기), Timeline, Drawer, Fab, SplitButton
- da2f2e2: 2차 컴포넌트 다섯 번째 묶음: Table(정렬·고르기), SideNav(웹), DatePicker(웹 팝오버, 앱 아래 시트 달력), FileUpload(사진 칸·파일 줄)

## 0.1.1

### Patch Changes

- `@otbon/react`·`@otbon/react-native`만 설치할 때 토큰 빌드 도구(Style Dictionary, culori)가 따라오지 않게 했다. 빌드 도구는 `@otbon/cli`와 함께 설치된다.

## 0.1.0

### Minor Changes

- 첫 공개 버전. 토큰(CSS·SCSS·JS·React Native·Dart·DESIGN.md), 웹 컴포넌트 27개, React Native 컴포넌트 26개, `otbon init`·`otbon build`, 시작 템플릿(React + Vite, Next.js, Expo)과 `npm create otbon-app`.
