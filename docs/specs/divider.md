# Divider

- 상태: 초안
- 묶음: 표시
- 토큰: `tokens/component/display.tokens.json` (`divider.*`)

내용 사이를 나누는 선. **여백만으로 구분이 안 될 때만** 쓴다.

## 변형

| variant | 모양 | 쓰는 곳 |
| --- | --- | --- |
| `line` (기본) | 1px, `border.subtle` | 목록 항목 사이, 카드 안 구역 |
| `thick` | 8px 띠, `bg.subtle` | 앱 화면에서 큰 구역 사이(주문 상세의 '상품 / 배송 / 결제') |

- 방향: 가로(기본), 세로(툴바 안 버튼 묶음 사이, 높이는 부모를 따름).
- 들여쓰기(`inset`): ListItem의 시작 요소 너비만큼 왼쪽을 비운다.

## 접근성

- 장식이면 스크린리더에서 숨긴다(기본). 내용 구역을 나누는 의미가 있으면 `isSemantic`으로 구분선(separator)으로 읽힌다.

## 쓰는 토큰

`divider.width`, `.thick`, `divider.color.default`, `.thick`.

## props

| 이름 | 타입 | 기본값 | 플랫폼 |
| --- | --- | --- | --- |
| `variant` | `'line' \| 'thick'` | `'line'` | 모두 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 모두 |
| `inset` | number(토큰 이름) | | 모두 |
| `isSemantic` | boolean | `false` | 모두 |

## 플랫폼별 구현

- **웹**: `hr`(의미) 또는 `div aria-hidden`(장식). React Aria `Separator`. **RN**: `View` + `StyleSheet.hairlineWidth` 대신 토큰 1px. **Flutter**: `Container`(높이 1).

## 해야 할 것 / 하지 말 것

- 해야 할 것: 먼저 여백(`space.xl` 이상)으로 나눠 보고, 부족할 때 선.
- 하지 말 것: 카드 테두리 바로 안쪽에 선, 모든 목록 항목 사이에 선.
