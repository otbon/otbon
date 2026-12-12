# otbon_flutter

버전 번호는 npm의 `@otbon/*`와 같다. 웹·React Native와 같은 스펙의 변경이 함께 들어간다.

## 0.5.0

- 이름을 웹·React Native와 맞췄어요(1.0 전 마지막 이름 정리): `semanticLabel` → `accessibilityLabel`, OtbonTooltip `message` → `content`, OtbonTopBar `actions` → `end`, OtbonDivider·OtbonCheckboxGroup·OtbonRadioGroup `axis` → `orientation`.
- 웹에 레시피 패키지(`@otbon/recipes`)가 생겼어요. 레시피 토큰은 Flutter 출력에 들어가지 않아요.

## 0.4.0

- Card: `CardTitle`에 `isStrong`이 생겼어요. 가격이 없는 글 카드(게시물·공고)에서 제목을 같은 크기로 굵게 해요. RN·Flutter의 plain 카드 제목(14)과 메타(13) 크기를 웹과 같게 맞췄어요.
- Phosphor 아이콘 전체(일반·채움 1,512개씩)를 `OtbonPhosphor`로 넣었어요. `OtbonPathIcon(OtbonPhosphor.heart)`처럼 써요.
- QuantityPicker를 더했어요(웹·RN·Flutter). 주문 수량이나 인원처럼 정수를 −/+로 정해요. 범위 끝에서는 그쪽 버튼이 막히고, 웹은 숫자를 바로 칠 수도 있어요.
- TimePicker를 더했어요(웹·RN·Flutter). 오전/오후·시·분 세 열에서 시간을 고르고, 값은 'HH:mm' 글자로 주고받아요. 분 간격(`minuteStep`)과 고를 수 있는 범위(`minValue`·`maxValue`)를 정할 수 있어요.
- 패키지 정보의 홈페이지가 문서 사이트(https://otbon.yunjichoi.dev)를 가리켜요.
- TopBar 큰 제목과 글자 버튼, 웹 Toast 좌우 여백이 화면 가장자리 여백(20)을 따라요
- README와 DESIGN.md에서 비공개 저장소의 문서(.md)로 가는 링크를 뺐어요. 컴포넌트 목록은 묶음별 이름으로 정리했어요
- Flutter Carousel: Android에서 첫 프레임 폭이 0일 때 레이아웃 오류가 나던 문제를 고쳤어요(otbon_flutter 같은 번호로 반영)
- RN·Flutter Dialog: 앱의 뒤로 가기가 웹의 Esc처럼 언제나 '취소'로 닫아요(삭제 확인 창 포함, 처리 중일 때만 막아요). 바깥을 눌러 닫는 규칙은 그대로예요.
- Flutter: DatePicker 시트가 달력 높이만큼만 열리고, FileUpload 사진 칸의 테두리가 오류 덮개 위에 또렷하게 보여요.
- RN OtpField: Android에서 숨은 입력칸의 숫자가 첫 칸 위에 비치던 문제를 고쳤어요.
- RN Rating: reanimated(worklets)의 Babel 플러그인이 켜진 앱에서 값 글자색을 공유 값으로 잘못 읽어 reanimated를 불러오던 문제를 고쳤어요.
- RN: Android에서 Dialog·Drawer·Popover의 어두운 배경이 하단 내비게이션 바 영역까지 덮어요(BottomSheet와 같아요).

## 0.3.0

- pub.dev 첫 배포. 1차 위젯 26개와 2차 위젯 20개(웹 전용 SideNav 빼고), 브랜드 테마(`OtbonTheme`)
- 기본값 점검: 모바일 가장자리 여백 16 → 20(목록 줄 여백도 같이), 누르는 동안 버튼·아이콘 버튼·칩·FAB가 0.97로 살짝 작아짐(`motion.pressed-scale`, 동작 줄이기면 꺼짐)
