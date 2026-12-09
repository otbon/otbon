# Tag

- 상태: 초안
- 묶음: 표시
- 토큰: `tokens/component/display.tokens.json` (`tag.*`)

누르거나 고를 수 있는 작은 알약 모양. 계획서의 Tag/Chip이다. 쓰임이 셋이다.

| 종류 | 예 | 동작 |
| --- | --- | --- |
| **필터** (`selectable`) | 목록 위 "전체 · 굿즈 · 앨범" | 누르면 켜고 끈다. 하나만 고를지 여럿 고를지는 묶음이 정한다 |
| **입력값** (`removable`) | 검색어·관심사로 넣은 값 "포카 ✕" | ✕를 누르면 지운다 |
| **이동** (`href`) | 해시태그 "#시즌그리팅" | 누르면 그 목록으로 이동 |

누를 수 없는 상태 표시는 [Badge](badge.md).

## 구조

```
( [icon] 라벨 [✕] )      ← 테두리 있는 알약. 아이콘·지우기는 선택
```

## 크기

높이 `tag.height`(= `size.control.sm`, 32px), 좌우 여백 `tag.padding-x`, 글자 `label-md`, 모서리는 언제나 완전히 둥글다(`tag.radius`). 누르는 영역은 위아래로 넓혀 44px.

## 상태

| 상태 | 배경 | 테두리 | 글자 |
| --- | --- | --- | --- |
| 기본 | `tag.color.bg` (연한 회색 면) | 없음(면과 같은 색) | `tag.color.fg` |
| hover | 기본 + `color.state.hover` | | |
| pressed | 기본 + `color.state.pressed` | | |
| 선택됨 | `bg-selected` (진한 회색, 다크 모드는 밝은 회색) | 없음 | `fg-selected` |
| 선택됨 + pressed | 위에 밝은 층(`fg-selected` 16%). hover는 없음 | | |
| disabled | | | `fg-disabled` |

- 선택됨은 브랜드 색이 아니라 **진한 중립색**이다. 필터가 여러 개 켜져도 화면이 브랜드 색으로 덮이지 않고, 주요 버튼과 겹쳐 보이지 않는다(당근·무신사 필터 칩과 같은 방식).

## 동작

- 필터 묶음(TagGroup)은 가로로 늘어놓고, 넘치면 가로 스크롤(모바일) 또는 줄바꿈(웹)한다. `selectionMode`: `single` | `multiple`.
- 입력값 Tag의 ✕는 IconButton `sm`이고, 지우면 포커스가 옆 Tag로 간다. 키보드 `Backspace`·`Delete`로도 지운다.

## 접근성

- 필터 묶음: 웹은 React Aria `TagGroup`(grid), 앱은 각 Tag가 토글 버튼("선택됨").
- 지우기 버튼 이름: "삭제"에 Tag 이름이 이어져 "삭제 포카"로 읽힌다(React Aria가 Tag 이름을 붙인다).
- 이동 Tag는 링크.

## 쓰는 토큰

`tag.height`, `.padding-x`, `.gap`, `.radius`, `.type`, `.icon`, `tag.color.*`, 포커스 링.

## props

TagGroup: `label`(스크린리더용), `selectionMode`, `selectedKeys`, `defaultSelectedKeys`, `onSelectionChange`, `onRemove(keys)`, `isWrapping`(웹 줄바꿈, 기본 true).
Tag: `id`, `children` / `label`, `icon`, `href`, `isDisabled`.

## 플랫폼별 구현

- **웹**: React Aria `TagGroup`, `TagList`, `Tag`.
- **React Native**: 가로 `ScrollView` + `Pressable`(`accessibilityRole="button"`, `accessibilityState.selected`).
- **Flutter**: `SingleChildScrollView` + 직접 그린 칩. Material `FilterChip`은 쓰지 않는다.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 필터 맨 앞에 "전체". 라벨은 짧게(1~6글자).
- 하지 말 것: Tag에 긴 문장, 필터에 브랜드 색 배경.
