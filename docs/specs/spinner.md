# Spinner

- 상태: 초안
- 묶음: 피드백
- 토큰: `tokens/component/feedback.tokens.json` (`spinner.*`)

끝나는 시점을 모르는 짧은 기다림을 알리는 도는 원. 버튼 처리 중, 당겨서 새로고침, 목록 끝 더 불러오기.
처음 화면을 불러올 때는 [Skeleton](skeleton.md), 진행률을 알면 2차 ProgressBar.

## 구조

```
 ◜   ← 연한 원(track) 위로 진한 호(3/4)가 돈다
```

## 크기

| size | 지름 | 쓰는 곳 |
| --- | --- | --- |
| `sm` | 16 | 버튼 `sm`·`md`, 입력창 안 |
| `md` | 24 | 기본, 버튼 `lg`·`xl`, 목록 끝 |
| `lg` | 40 | 화면 가운데(다른 방법이 없을 때만) |

선 굵기는 지름의 1/8(최소 2px).

## 색

- 기본 `spinner.color.default`(`fg.tertiary`), 원 `track`.
- 버튼 안에서는 그 버튼의 글자 색을 그대로 쓴다(`currentColor`). 그래서 primary 버튼 안에서는 `fg.on-accent`.

## 동작

- 한 바퀴 `spinner.duration`(0.8초), 일정한 속도.
- **지연**: `spinner.delay`(300ms) 안에 끝나면 보이지 않는다. 짧은 처리에서 깜빡이는 것을 막는다. 대신 한 번 보이면 최소 0.5초는 보인다.
- 동작 줄이기면 돌지 않고 천천히 깜빡인다(투명도 1 ↔ 0.5).

## 접근성

- 역할: 진행 표시(progressbar, 값 없음). 이름 기본값 "불러오는 중". 버튼 안에서는 이름을 "처리 중"으로 바꿔 버튼 안에 둔다. 웹(React Aria)은 이 진행 표시가 접근성 트리에 있어야 처리 중을 알리므로 숨기지 않고, 라벨만 투명하게 둔다.

## 쓰는 토큰

`spinner.size.*`, `.duration`, `.delay`, `spinner.color.*`.

## props

| 이름 | 타입 | 기본값 | 플랫폼 |
| --- | --- | --- | --- |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 모두 |
| `accessibilityLabel` | string | "불러오는 중" | 모두 |
| `color` | `'default' \| 'current'` | `'default'` | 모두 |

## 플랫폼별 구현

- **웹**: SVG + CSS 회전, React Aria `ProgressBar`(isIndeterminate). **RN**: Reanimated로 SVG 회전. `ActivityIndicator`는 플랫폼마다 모양이 달라 쓰지 않는다. **Flutter**: `CustomPainter` + `AnimationController`.

## 해야 할 것 / 하지 말 것

- 하지 말 것: 화면 전체를 Spinner 하나로 막기(→ Skeleton), 한 화면에 Spinner 여러 개.
