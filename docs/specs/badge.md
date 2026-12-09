# Badge

- 상태: 초안
- 묶음: 표시
- 토큰: `tokens/component/display.tokens.json` (`badge.*`)

누를 수 없는 작은 표시. 개수(새 알림 3), 상태(배송 중, 품절), 새 것 표시(N, 점)를 알린다. 누를 수 있거나 고를 수 있으면 [Tag](tag.md).

## 구조와 변형

| 종류 | 모양 | 쓰는 곳 |
| --- | --- | --- |
| `count` | 빨간 바탕 숫자. 99를 넘으면 "99+" | 아이콘·탭 모서리의 새 알림 수 |
| `dot` | 8px 빨간 점, 글자 없음 | 새 것이 있다는 표시만 |
| `label` | 연한 바탕 + 글자 | 상태·분류("배송 중", "할인") |

`label`의 색(`tone`): `neutral`(회색), `accent`(브랜드), `success`, `warning`, `danger`, `info`. 색은 `bg.{tone}-subtle` + `fg.{tone}`.

## 크기

높이 `badge.height`(20px), 좌우 여백 `badge.padding-x`(6px), 글자 `label-sm`(12px), 굵기 `badge.font-weight`(700, 토스), 모서리 `badge.radius`(4, 오늘의집·무신사). `count`는 한 자리일 때 정원(20×20), 길어지면 가로로 늘어난다. 크기 변형은 없다.

## 동작

- 아이콘이나 Avatar 모서리에 붙일 때는 오른쪽 위에, 요소 밖으로 반쯤 걸치게 둔다. 바탕과 구분되게 `bg.surface` 색 테두리 2px.
- 개수가 0이면 숨긴다.

## 접근성

- 붙어 있는 요소의 이름에 포함해 읽는다: "알림, 새 알림 3개". Badge 자체는 따로 포커스되지 않는다.
- `dot`은 눈에만 보이므로, 붙은 요소 이름에 "새 소식 있음"을 넣는다.
- 상태를 색으로만 알리지 않는다. `label`은 언제나 글자가 있다.

## 쓰는 토큰

`badge.height`, `.padding-x`, `.radius`, `.type`, `.dot`, `badge.count.*`, `badge.neutral.*`, `badge.accent.*`, 나머지 tone은 `color.bg.{tone}-subtle` + `color.fg.{tone}`.

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `variant` | `'count' \| 'dot' \| 'label'` | `'label'` | | 모두 |
| `tone` | `'neutral' \| 'accent' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'neutral'` | `label`만 | 모두 |
| `count` | number | | `count`만 | 모두 |
| `max` | number | `99` | | 모두 |
| `children` / `label` | 글자 | | `label`만 | 모두 |

## 플랫폼별 구현

- 모두 `View`/`span`/`Container` 하나. 붙이는 위치는 부모(IconButton, Avatar, TabBar)가 정한다.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 글자는 2~4글자. 한 카드에 Badge는 2개까지.
- 하지 말 것: Badge를 버튼처럼 누르게 하기, 모든 항목에 "NEW" 붙이기.
