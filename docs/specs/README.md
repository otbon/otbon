# 컴포넌트 스펙

웹(@otbon/react)·React Native(@otbon/react-native)·Flutter(otbon)가 함께 따르는 컴포넌트 스펙. 컴포넌트당 파일 하나.
스펙이 원본이다. 구현이 스펙과 다르면 구현을 고치고, 스펙을 바꿔야 하면 스펙을 먼저 고친다.

새 스펙은 [_template.md](_template.md)를 복사해 쓴다.

## 1차 컴포넌트 (MVP 26개)

| 묶음 | 컴포넌트 |
| --- | --- |
| 행동 | [Button](button.md), [IconButton](icon-button.md), [TextButton](text-button.md) |
| 입력 | [TextField](text-field.md), [TextArea](text-area.md), [Select](select.md), [Checkbox](checkbox.md), [Radio](radio.md), [Switch](switch.md) |
| 표시 | [Badge](badge.md), [Tag](tag.md), [Avatar](avatar.md), [Card](card.md), [ListItem](list-item.md), [Divider](divider.md) |
| 피드백 | [Toast](toast.md), [Dialog](dialog.md), [Skeleton](skeleton.md), [Spinner](spinner.md), [EmptyState](empty-state.md) |
| 겹침 | [BottomSheet](bottom-sheet.md), [Tooltip](tooltip.md), [Menu](menu.md) |
| 탐색 | [TopBar](top-bar.md), [TabBar](tab-bar.md), [Tabs](tabs.md) |

모두 초안이다. Figma로 화면 3개(로그인, 목록, 설정)를 그려 본 뒤 확정한다.

### 여러 스펙에 걸친 결정

- **작은 컨트롤의 브랜드 색은 `bg.accent-strong`**: Checkbox·Radio·Switch·Tabs 표시줄처럼 작은 표시는 바탕과 3:1 이상이어야 알아볼 수 있다. 버튼 배경(`bg.accent`)은 브랜드 색 그대로지만, 작은 표시는 바탕 대비가 보장되는 단계를 쓴다(ADR-0008의 '바탕 위 브랜드 색').
- **선택 상태는 브랜드 색이 아니라 진한 중립색**: Tag 필터, TabBar, Tabs 글자. 화면이 브랜드 색으로 덮이지 않게 하고, 밝은 브랜드 색에서도 잘 보이게 한다. 서비스가 원하면 컴포넌트 토큰을 덮어쓴다.
- **앱과 좁은 웹(600px 미만)에서는 목록을 BottomSheet로**: Select, Menu.
- **플랫폼 기본 컴포넌트(Material·Cupertino)를 감싸지 않고 직접 그린다**: 세 플랫폼의 모양을 같게 하고, 플랫폼 테마가 섞이지 않게 한다. 동작(제스처, 접근성)만 빌려 쓴다.

## 2차 컴포넌트 (Phase 8)

| 묶음 | 컴포넌트 |
| --- | --- |
| 행동 | [FAB](fab.md), [SplitButton](split-button.md) |
| 입력 | [SearchField](search-field.md), [SegmentedControl](segmented-control.md), [Slider](slider.md), [OtpField](otp-field.md), [DatePicker](date-picker.md), [TimePicker](time-picker.md), [QuantityPicker](quantity-picker.md) |
| 표시 | [Rating](rating.md), [Accordion](accordion.md), [Carousel](carousel.md), [Timeline](timeline.md), [Table](table.md), [FileUpload](file-upload.md) |
| 피드백 | [Banner](banner.md), [ProgressBar](progress-bar.md) |
| 겹침 | [Popover](popover.md), [Drawer](drawer.md) |
| 탐색 | [Stepper](stepper.md), [Pagination](pagination.md), [Breadcrumb](breadcrumb.md), [SideNav](side-nav.md)(웹) |

자주 쓰는 것부터 네댓 개씩, 세 플랫폼 함께 만들었다(SideNav만 웹). 수량을 늘이고 줄이는 칸(NumericSpinner)은 아직 정하지 않았다.

## 공통 규칙

모든 스펙이 따르는 규칙. 스펙에는 여기서 달라지는 점만 쓴다.

### props 이름

세 플랫폼이 **같은 이름**을 쓴다. 웹 이름은 React Aria(ADR-0003)를 따르고, React Native·Flutter도 그 이름을 쓴다.

| 종류 | 규칙 | 예 |
| --- | --- | --- |
| 참·거짓 상태 | `is` + 형용사 | `isDisabled`, `isPending`, `isSelected`, `isInvalid`, `isRequired`, `isReadOnly`, `isFullWidth` |
| 눌렀을 때 | `onPress` | Flutter도 `onPressed`가 아니라 `onPress` |
| 값 | `value` / `defaultValue` / `onChange` | 제어·비제어 둘 다. Flutter는 `value` + `onChange`만 |
| 글자 | `label`, `description`, `errorMessage`, `placeholder` | |
| 모양 | `variant`, `size` | 값은 소문자 문자열. Flutter는 enum(`OtbonButtonVariant.primary`) |
| 아이콘 | `iconStart`, `iconEnd` | 왼쪽·오른쪽이 아니라 시작·끝(오른쪽에서 왼쪽으로 쓰는 언어 대비) |
| 접근성 이름 | `accessibilityLabel` | 웹은 `aria-label`도 받는다 |

- 플랫폼에만 있는 props는 스펙의 'props' 표에 플랫폼을 적는다(예: 웹의 `type="submit"`).
- Flutter만 다르게 쓰는 것은 아래뿐이다. 언어나 Flutter 구조 때문에 같은 이름을 쓸 수 없는 경우다.
  - 글자 내용: `children` 대신 `label`(Button·Checkbox·Radio·Switch·Tag·TextButton). Flutter 위젯은 글자를 자식으로 받지 않는다.
  - 그림: `src` 대신 `image`(`ImageProvider`). 네트워크·파일·애셋을 한 타입으로 받는다.
  - 기본 모양: `variant`의 `default`는 Dart 예약어라 `base`.
  - 입력 제어: `controller`, `focusNode`, `autofocus`, `autofillHints`는 Flutter에만 있다.
  - 방향: `orientation`의 타입은 Flutter `Axis`(`Axis.horizontal`).
- Flutter는 `onPress`가 `null`이어도 비활성이 되지 않는다. 비활성은 언제나 `isDisabled`로만 정한다. 세 플랫폼의 동작을 같게 하기 위해서다.

### 상태와 토큰

| 상태 | 언제 | 토큰 이름 끝 | 웹(React Aria) |
| --- | --- | --- | --- |
| 기본 | | (없음) | |
| hover | 마우스를 올렸을 때. 터치 기기에서는 없음 | `-hover` | `[data-hovered]` |
| pressed | 누르는 동안 | `-pressed` | `[data-pressed]` |
| focus | 키보드로 포커스했을 때만 링을 보인다 | `focus` | `[data-focus-visible]` |
| disabled | 쓸 수 없음 | `-disabled` 또는 `*.disabled.*` | `[data-disabled]` |
| pending | 처리 중. 포커스는 유지하고 누름은 막는다 | | `[data-pending]` |
| invalid | 입력 오류 | `-error`, `danger` | `[data-invalid]` |
| selected | 선택됨 | `-selected` | `[data-selected]` |

### 상태를 그리는 법

모든 컴포넌트가 아래 방식 중 하나로만 반응한다. 화면 시안 `apps/screens`의 '상태 점검표'에서 컴포넌트×상태를 한 번에 비교할 수 있다.

**1. hover·pressed: 면이 있으면 상태 층, 없으면 내용**

| 무엇 | 예 | hover | pressed |
| --- | --- | --- | --- |
| 브랜드 색 면 | Button primary | `bg.accent-hover` | `bg.accent-pressed` |
| 그 밖의 면 | Button secondary·outline·ghost·danger, IconButton, Tag, ListItem, Menu 항목, 내비 항목, Switch | 면 위에 `color.state.hover` | 면 위에 `color.state.pressed` |
| 진한 선택 면 | 선택된 Tag | 없음 | 면 위에 밝은 층(`fg-selected` 16%) |
| 면이 없는 것 | TextButton, Tabs, TabBar, Card | 글자가 진해지거나(`fg.default`) 밑줄 | 내용이 흐려짐(`opacity.64`) |
| 입력 틀 | TextField, Checkbox·Radio(꺼짐) | 테두리 `border-hover`·`fg.default` | (TextField 없음) 상자 위 `color.state.pressed` |

- **상태 층**은 반투명 색이다(라이트: 검정 5%·10%, 다크: 흰색 6%·12%). 아래 면이 흰색이든 회색이든 브랜드 색이든 같은 비율로 어두워져서, 면마다 hover 색을 따로 만들지 않는다. 웹은 `background-image`로 얹고, React Native는 같은 모양의 덮개 View, Flutter는 `overlayColor`로 얹는다.
- 상태 층의 모양은 **그 요소의 모서리**를 그대로 따른다. 둥근 상자 안에 있으면 '겹친 모서리' 규칙을 따른다.
- **pressed는 hover보다 진하다.** 둘이 같으면 마우스로 눌렀을 때 반응이 없어 보인다.
- hover는 마우스가 있는 기기에서만 붙는다(`@media (hover: hover)`, React Aria `isHovered`). 터치 기기에서 눌린 색이 남지 않게 한다.
- **누르는 동안 살짝 작아진다**: Button, IconButton, Tag, FAB(와 이들로 만든 SplitButton)는 누르는 동안 `motion.pressed-scale`(0.97)로 줄어든다. 목록 줄·메뉴 항목·입력처럼 넓은 면은 색만 바뀐다. 사용자가 '동작 줄이기'를 켜면 크기는 그대로 둔다. 물결(ripple)·확대는 쓰지 않는다. 세 플랫폼이 같은 반응을 보인다. 근거: 토스 0.96, Seed 2px 줄임(40 버튼 0.95), 원티드는 줄이지 않음 → 토스보다 약하게(component-metrics 26).

**2. 포커스: 키보드로 왔을 때만, 하나의 선**

| 무엇 | 모양 |
| --- | --- |
| 기본 | 요소 바깥 2px(`focus-ring.offset`)에 2px 선(`focus-ring.width`, `color.border.focus`). 모서리는 요소를 따른다 |
| 입력창(TextField·TextArea·Select) | 링 없음. **바깥 틀의 테두리가 안쪽으로 2px** 포커스 색이 된다. 안쪽의 실제 입력 요소는 링을 그리지 않는다. 글자를 넣을 곳이므로 마우스로 눌러도 보인다 |
| 이웃과 붙은 항목(ListItem, Tabs, TabBar) | 링을 **안쪽**에 그린다. 바깥은 상자에 잘리거나 이웃을 덮는다 |
| 방향키로 옮겨 다니는 목록(Menu, Select 목록) | 링 대신 hover와 같은 면 |
| 숨긴 실제 요소가 있는 것(Checkbox, Radio) | 보이는 상자에 링 |
| 모서리 없는 것(TextButton, Card) | 링을 그릴 때만 모서리를 준다(TextButton `radius.4`, Card 썸네일 모서리) |

- 한 요소에 선은 하나만 보인다. 테두리와 링이 겹쳐 두 겹으로 보이면 잘못이다.

**3. 선택: 브랜드 색이 아니라 중립색** (위 '스펙 사이의 결정')

| 세기 | 예 | 모양 |
| --- | --- | --- |
| 진함 | Tag 필터 | `bg.inverse` + `fg.inverse` |
| 연함 | SideNav 현재 항목, 고른 ListItem | `bg.selected` + 글자 semibold |
| 글자만 | Header 현재 링크, Tabs, TabBar | 글자 bold·`fg.default`(+ Tabs 표시줄, TabBar 채운 아이콘) |
| 작은 컨트롤 | Checkbox, Radio, Switch | `bg.accent-strong` |

- 선택된 항목에는 hover 층을 얹지 않는다. 선택과 hover가 섞여 보이지 않게 한다.

**4. 비활성: 전용 색, 반응 없음**

- 투명도가 아니라 전용 색으로 그린다(`fg.disabled`, `bg.subtle`). 투명도로 그리면 바탕색에 따라 대비가 달라진다.
- 면이 있던 모양만 비활성 면(`bg.subtle`)을 쓴다. outline은 연한 테두리(`border.subtle`)만, ghost·TextButton은 글자만 흐려진다.
- hover·pressed·커서 변화가 없다(웹 `cursor: not-allowed`). 처리 중(pending)도 반응하지 않지만 색은 기본 그대로다.

**5. 겹칠 때의 순서**

비활성 > 오류 > 포커스 > 누름 > hover > 선택 순으로 앞의 것이 이긴다. 예: 포커스된 입력창에 마우스를 올려도 테두리는 포커스 색, 오류인 입력창을 포커스하면 테두리는 오류 색 2px.

**6. 대비**

- hover 상태의 글자도 대비 검사(`pnpm --filter @otbon/tokens contrast`)에 넣는다. 반투명 층은 아래 면과 합성한 색으로 잰다.
- 누르는 순간(pressed)은 잠깐이라 검사하지 않는다.

### 겹친 모서리

둥근 상자 안에 면(hover·선택 배경)이 있으면 두 가지 중 하나로 맞춘다. 어긋나면 면의 각진 모서리가 상자의 둥근 모서리 밖으로 삐져나와 보인다.

1. **안쪽 여백을 두고 모서리를 줄인다**(팝오버 Menu, Select 목록): 안쪽 모서리 = 바깥 모서리 − 여백. 0보다 작으면 0.
2. **여백 없이 가장자리까지 채운다**(설정 묶음처럼 줄이 붙은 목록): 첫 줄은 위 두 모서리, 마지막 줄은 아래 두 모서리만 바깥 모서리를 따르고 가운데 줄은 각지게.

### 크기와 터치

- 컨트롤 높이는 `size.control.{sm|md|lg|xl}`. 밀도(compact·default·comfortable)에 따라 테마가 바꾼다.
- **터치 영역은 최소 44×44**(`size.touch-min`). 눈에 보이는 크기가 작으면(sm 32px 등) 누르는 영역만 넓힌다: 웹 `::before` 가상 요소, RN `hitSlop`, Flutter `MaterialTapTargetSize.padded`에 해당하는 여백.
- 글자 크기를 시스템 설정으로 키워도(최대 200%) 잘리지 않는다. 높이는 최소값이고 글자에 맞춰 늘어난다.

### 글자

- 화면 글자(버튼·목록·입력·라벨)는 줄 높이 `snug`(1.375), 길게 읽는 글만 `body-reading`(1.6). 제목은 굵기 700(ADR-0009).
- 크기는 촘촘하게: 목록 제목·설정 항목 `body-md` 15, 설명·상품 이름 `body-sm` 14, 메타 `body-xs` 13 또는 `caption` 12. 입력 글자만 16.
- 자간: 13~16px은 −0.1~−0.2px, 18px 이상 제목은 더 좁힌다.

### 화면 배치(웹·앱 공통)

옷본은 모바일 앱, 모바일 웹, 데스크톱 웹을 모두 대상으로 한다. 스펙의 컴포넌트는 세 곳에서 같은 크기로 쓰고, 화면 배치만 너비에 따라 바꾼다(docs/research/component-metrics.md 8, ADR-0010).

| 너비 | 이름 | 가장자리 여백 | 그리드 | 바뀌는 것 |
| --- | --- | --- | --- | --- |
| 600 미만 | 모바일 | `layout.margin.mobile` 20 | 4열 | 하단 TabBar, Select·Menu는 BottomSheet |
| 600~1023 | 태블릿(`sm`·`md`) | `layout.margin.tablet` 24 | 8열 | Select·Menu는 팝오버 |
| 1024 이상 | 데스크톱(`lg`) | `layout.margin.desktop` 32 | 12열 | 상단 머리글(Header 64)에 주 메뉴, TabBar 없음, hover 상태 |

- 내용 최대 너비 `layout.container.default` 1200(넓게 `wide` 1280, 폼·글 `narrow` 640).
- 글자 단계는 너비와 관계없이 하나다. 데스크톱 페이지 제목만 `display-*`를 쓸 수 있다.
- hover 효과는 마우스가 있는 기기에서만(`@media (hover: hover)`). 터치 기기에서 hover가 눌린 채 남지 않게 한다.

### 움직임

- 시간은 `motion.duration.*`, 곡선은 `motion.easing.*`만 쓴다.
- 사용자가 '동작 줄이기'를 켜면 이동·확대 움직임은 없애고 투명도 변화만 남긴다.

### 글(말투)

- 해요체. 버튼은 "저장", "삭제", "다음"처럼 짧게 쓴다. "저장하기", "삭제하기"처럼 쓰지 않는다.
- 오류 문구는 "무슨 일인지 + 어떻게 하면 되는지".
- 한글은 단어 중간에서 줄을 바꾸지 않는다(웹 `word-break: keep-all`, 앱은 화면에서 줄바꿈 위치를 확인). 주소·영문 URL처럼 너무 긴 단어만 아무 곳에서나 끊는다.

### 아이콘

- Phosphor(ADR-0004), 굵기 Regular. 크기는 `size.icon.*`.
- 장식용 아이콘은 스크린리더에서 숨긴다. 아이콘만 있는 컨트롤은 `accessibilityLabel`이 필수다.
- 아이콘을 남발하지 않는다. 글자만으로 뜻이 통하면 아이콘을 넣지 않는다(Phase 0 조사: 당근·여기어때).
