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

- **비활성은 투명도가 아니라 전용 색으로** 그린다(`fg.disabled`, `bg.subtle`). 투명도로 그리면 바탕색에 따라 대비가 달라진다.
- **포커스 링**: `focus-ring.width`(2px) 굵기, `color.border.focus` 색, 요소 바깥 `focus-ring.offset`(2px). 모양은 요소의 모서리를 따른다. 키보드 포커스에만 보인다.
- **누름 효과는 색 변화 하나**로 통일한다. Android 물결(ripple)·iOS 투명도 변화·Flutter InkWell 물결을 쓰지 않는다.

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
| 600 미만 | 모바일 | `layout.margin.mobile` 16 | 4열 | 하단 TabBar, Select·Menu는 BottomSheet |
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
