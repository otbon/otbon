# ListItem

- 상태: 초안
- 묶음: 표시
- 토큰: `tokens/component/display.tokens.json` (`list-item.*`)

목록의 한 줄. 설정 항목, 메뉴, 연락처, 알림, 주문 내역처럼 **세로로 반복되는 항목**에 쓴다. 앱 화면의 대부분이 이것으로 만들어진다.

## 구조

```
┌──────────────────────────────────────────┐
│ [시작]  제목                         [끝] │
│         설명 (선택, 최대 2줄)              │
└──────────────────────────────────────────┘
```

- **시작** (선택): 아이콘(24), Avatar(`md`), 썸네일(48, `radius.thumbnail`), Checkbox·Radio.
- **제목** (필수): `body-lg`(16px), `fg.default`.
- **설명** (선택): `body-sm`(14px), `fg.tertiary`. 날짜·부가 정보.
- **끝** (선택): 하나만. `CaretRight`(이동), Switch, 값 글자("한국어"), Badge, IconButton(⋯), 시간.

## 크기

최소 높이 `list-item.min-height`(56px, 설명이 있으면 내용만큼 늘어남), 밀도 compact면 `min-height-compact`(48px). 좌우 여백 `padding-x`(16), 위아래 `padding-y`(12), 요소 간격 `gap`(12).

## 상태와 동작

| 쓰임 | 누르면 | 끝 요소 | 상태 |
| --- | --- | --- | --- |
| 이동 | 다음 화면 | `CaretRight` | hover `color.state.hover`, pressed `color.state.pressed`, 포커스는 안쪽 링 |
| 켜고 끄기 | Switch가 바뀐다(줄 어디를 눌러도) | Switch | |
| 고르기 | 선택 | Checkbox·Radio 또는 ✓ | 선택됨 `bg-selected`(`bg.selected`) + 제목 semibold |
| 정보만 | 없음 | 값 글자 | 누름 효과 없음 |

- 구분: 항목 사이에 [Divider](divider.md)를 넣지 않는 것이 기본이다(여백만으로 구분). 정보가 빽빽한 목록에만 시작 요소 뒤부터 이어지는 들여쓴 구분선.
- 묶음 제목(섹션 헤더): `label-md`, `fg.tertiary`, 위 여백 `space.xl`.
- 밀어서 삭제(스와이프)는 2차.

## 접근성

- 줄 전체가 하나의 누름 영역이고, 제목이 이름, 설명이 설명이다. 끝 요소가 Switch면 줄 전체가 스위치로 읽힌다("알림 받기, 켜짐").
- 목록(list) 안에서 쓰면 개수와 위치를 읽는다.
- 끝에 별도 행동 버튼(⋯)이 있으면 그것만 따로 포커스된다.

## 쓰는 토큰

`list-item.*`, 아이콘 `size.icon.lg`, 썸네일 모서리 `radius.thumbnail`.

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `title` | string | (필수) | | 모두 |
| `description` | string | | | 모두 |
| `start`, `end` | 요소 | | | 모두 |
| `onPress` / `href` | | | 이동·실행 | 모두 |
| `isSelected`, `isDisabled` | boolean | `false` | | 모두 |
| `descriptionLines` | number | `2` | 넘으면 말줄임 | 모두 |

## 플랫폼별 구현

- **웹**: 고르는 목록은 React Aria `ListBox`/`GridList`, 이동 목록은 `ul` + 링크.
- **RN**: `FlashList`/`FlatList`의 항목으로 쓰도록 가볍게(`Pressable` + `View`, 그림자 없음).
- **Flutter**: `ListView.builder` 항목. Material `ListTile`은 쓰지 않는다.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 같은 목록의 시작 요소는 같은 종류·같은 크기.
- 하지 말 것: 끝 요소 두 개 이상, 제목 줄바꿈 3줄 이상.
