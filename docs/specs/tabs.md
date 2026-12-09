# Tabs

- 상태: 초안
- 묶음: 탐색
- 토큰: `tokens/component/navigation.tokens.json` (`tabs.*`)

한 화면 안에서 **같은 높이의 내용 묶음**을 바꿔 보는 탭(상품 '정보 / 리뷰 / 문의', 프로필 '게시글 / 댓글'). 앱의 주 메뉴는 [TabBar](tab-bar.md), 값 고르기(보기 방식 '목록 / 지도')는 2차 SegmentedControl.

## 구조

```
  정보     리뷰 128    문의
 ━━━━━                          ← 선택 표시줄 2px (fg.default)
──────────────────────────────  ← 아래 경계선 border.subtle
 [탭 내용]
```

## 변형

| variant | 배치 | 쓰는 곳 |
| --- | --- | --- |
| `fixed` (기본) | 너비를 똑같이 나눔 | 탭 2~4개, 모바일 |
| `scrollable` | 글자 너비만큼, 가로 스크롤 | 5개 이상, 카테고리 |

## 크기

크기 `md`(기본): 높이 `tabs.height`(48), 글자 `tabs.type`(16 굵게). `sm`: 높이 `height-sm`(40), 글자 `type-sm`(14 굵게). 탭 좌우 여백 `padding-x`(12), scrollable 목록 양 끝 `list-padding-x`(4, 첫 글자가 화면 여백 16에 온다). 선택 표시줄 `tabs.indicator`(2px), fixed에서는 칸 너비에서 탭 여백만큼 들인다. 탭 옆 개수는 같은 글자 크기, `fg.tertiary`. 실측 component-metrics 15절.

## 상태

| 상태 | 글자 | 표시줄 |
| --- | --- | --- |
| 기본 | `tabs.color.fg` | 없음 |
| 선택됨 | `fg-selected` (굵기는 그대로) | `tabs.color.indicator` |
| hover | `fg-selected` (포인터 기기만) | 없음 |
| pressed | 글자 `opacity.64` | 없음 |
| focus | 안쪽 2px 링 | |
| disabled | `color.fg.disabled` | |

- 모든 탭을 굵게 두고 색으로만 선택을 가른다. 굵기가 바뀌면 글자 너비가 달라져 옆 탭이 밀린다(Seed·Montage·오늘의집 모두 같은 방식).
- 선택 표시줄도 글자와 같은 진한 색(`fg.default`). 선택은 중립색 규칙(README '상태를 그리는 법')과 맞춘다.

## 동작

- 누르면 표시줄이 새 탭으로 미끄러진다(`motion.duration.normal`). 동작 줄이기면 바로.
- 내용 전환: 앱은 좌우로 밀어서도 바뀐다(2차에서 기본값 확정). 웹은 누름만.
- scrollable은 선택된 탭이 화면 안에 보이도록 스크롤한다.
- 키보드(웹): 탭 목록에 `Tab`으로 한 번 들어오고 `←→`로 이동하며 바로 바뀐다. `Tab`을 한 번 더 누르면 탭 내용으로.
- 탭을 바꾸면 화면 위치를 탭 막대 바로 아래로 맞춘다(탭 막대가 화면 위에 고정된 경우).

## 접근성

- 역할: 탭 목록 + 탭 + 탭 내용(tabpanel). "리뷰 128, 탭, 3개 중 2번째, 선택됨".

## 쓰는 토큰

`tabs.*`.

## props

| 이름 | 타입 | 기본값 | 플랫폼 |
| --- | --- | --- | --- |
| `items` | `{ id, label, count?, isDisabled? }[]` | (필수) | 모두 |
| `selectedId`, `defaultSelectedId`, `onChange` | string | | 모두 |
| `variant` | `'fixed' \| 'scrollable'` | `'fixed'` | 모두 |
| `size` | `'md' \| 'sm'` | `'md'` | 모두 |
| `children` | 탭 내용(`TabPanel`) | | 모두 |

## 플랫폼별 구현

- **웹**: React Aria `Tabs`, `TabList`, `Tab`, `TabPanel`. 표시줄 움직임은 `SelectionIndicator` 또는 CSS 위치 변화.
- **RN**: `Pressable` 목록 + Reanimated 표시줄. 밀어서 전환은 `react-native-pager-view`(2차).
- **Flutter**: 직접 그린 탭 막대 + `PageView`. `TabBar`(Material)는 쓰지 않는다.

## 해야 할 것 / 하지 말 것

- 하지 말 것: 탭 안에 탭, 탭을 눌러 다른 화면으로 이동(→ 링크), 탭 라벨 두 줄.
