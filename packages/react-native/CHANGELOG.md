# @otbon/react-native

## 0.5.0

### Minor Changes

- 8070cf4: React Native: Spinner·ProgressBar·Rating, FileUpload 오류 표시가 화면 읽기 프로그램에서 하나로 읽히도록 고쳤어요. 이전에는 VoiceOver가 Spinner를 건너뛰거나 별점의 숫자를 따로 읽었어요.

### Patch Changes

- Updated dependencies [933d65d]
  - @otbon/tokens@0.5.0

## 0.4.0

### Minor Changes

- f1f2870: Card: `CardTitle`에 `isStrong`이 생겼어요. 가격이 없는 글 카드(게시물·공고)에서 제목을 같은 크기로 굵게 해요. RN·Flutter의 plain 카드 제목(14)과 메타(13) 크기를 웹과 같게 맞췄어요.
- 7bfe3c6: QuantityPicker를 더했어요(웹·RN·Flutter). 주문 수량이나 인원처럼 정수를 −/+로 정해요. 범위 끝에서는 그쪽 버튼이 막히고, 웹은 숫자를 바로 칠 수도 있어요.
- c95271f: TimePicker를 더했어요(웹·RN·Flutter). 오전/오후·시·분 세 열에서 시간을 고르고, 값은 'HH:mm' 글자로 주고받아요. 분 간격(`minuteStep`)과 고를 수 있는 범위(`minValue`·`maxValue`)를 정할 수 있어요.

### Patch Changes

- 1b75073: Flutter Carousel: Android에서 첫 프레임 폭이 0일 때 레이아웃 오류가 나던 문제를 고쳤어요(otbon_flutter 같은 번호로 반영)
- 8431dc5: RN·Flutter Dialog: 앱의 뒤로 가기가 웹의 Esc처럼 언제나 '취소'로 닫아요(삭제 확인 창 포함, 처리 중일 때만 막아요). 바깥을 눌러 닫는 규칙은 그대로예요.
- 46e4595: 패키지 정보의 홈페이지가 문서 사이트(https://otbon.yunjichoi.dev)를 가리켜요.
- 8a0f493: TopBar 큰 제목과 글자 버튼, 웹 Toast 좌우 여백이 화면 가장자리 여백(20)을 따라요
- 93c1704: Flutter: DatePicker 시트가 달력 높이만큼만 열리고, FileUpload 사진 칸의 테두리가 오류 덮개 위에 또렷하게 보여요.
- 33a263a: 링크와 아이콘을 채웠어요.
  
  - 웹 Button·IconButton에 `href`가 생겼어요. 주면 같은 모양의 링크(`<a>`)가 돼요. `isExternal`이면 새 창으로 열고 스크린리더에 알려요.
  - 웹 Card에 `isExternal`이 생겼어요. `onPress`를 함께 주면 열면서 클릭을 셀 수 있어요.
  - `RouterProvider`를 `@otbon/react`에서 내보내요. Next 템플릿은 처음부터 라우터와 연결돼 있어요.
  - Flutter에 Phosphor 아이콘 전체(일반·채움)를 `OtbonPhosphor`로 넣었어요. 웹·RN은 Phosphor 패키지를 쓰는 법을 문서에 적었어요.
- 52727dd: RN OtpField: Android에서 숨은 입력칸의 숫자가 첫 칸 위에 비치던 문제를 고쳤어요.
- e7b0f7c: RN Rating: reanimated(worklets)의 Babel 플러그인이 켜진 앱에서 값 글자색을 공유 값으로 잘못 읽어 reanimated를 불러오던 문제를 고쳤어요.
- 46b438b: README와 DESIGN.md에서 비공개 저장소의 문서(.md)로 가는 링크를 뺐어요. 컴포넌트 목록은 묶음별 이름으로 정리했어요
- 32c2ea8: RN: Android에서 Dialog·Drawer·Popover의 어두운 배경이 하단 내비게이션 바 영역까지 덮어요(BottomSheet와 같아요).
- Updated dependencies [46e4595]
- Updated dependencies [7bfe3c6]
- Updated dependencies [46b438b]
- Updated dependencies [c95271f]
  - @otbon/tokens@0.4.0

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

- db519de: Badge `count`를 웹·스펙처럼 둥글게: 한 자리는 정원, 길어지면 알약 모양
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
