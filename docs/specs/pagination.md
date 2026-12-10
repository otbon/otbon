# Pagination

- 상태: 초안
- 묶음: 탐색
- 토큰: `tokens/component/navigation.tokens.json` (`pagination.*`)

긴 목록을 쪽으로 나눠 넘긴다(검색 결과, 게시판, 리뷰). 앱에서는 끝까지 내리면 더 불러오기가 먼저다. 사진 넘기기의 점은 Carousel.

## 구조

```
pages(웹 기본):    ‹  1  …  9  [10]  11  …  20  ›
compact(앱 기본):  ‹  3 / 12  ›
```

- 첫 쪽과 끝 쪽은 늘 보인다. 지금 쪽 양옆으로 `siblingCount`(기본 1)개, 나머지는 …로 줄인다. 쪽이 7개 이하면 다 보인다.
- 이전·다음은 끝에서 비활성.
- 폭이 모자라면 옆 번호를 줄이고, 그래도 안 들어가면 compact로 바뀐다(RN·Flutter).

## 크기

| 칸 | 모서리 | 사이 | 글자 | 화살표 |
| --- | --- | --- | --- | --- |
| 40×40 | `radius.control`(10) | 4 | `label-md`(14), 지금 쪽 600 | 16 |

Seed(40, r8, 14 bold)와 원티드(14)를 따랐다.

## 상태

| 상태 | 모습 |
| --- | --- |
| 지금 쪽 | 바탕 `bg.selected`, 글자 `fg.default` 600(원티드처럼 옅은 면. Seed는 검정 면) |
| hover·pressed | `color.state.*` |
| disabled(이전·다음) | `fg.disabled` |

## 접근성

- `nav` 이름 `label`(기본 '페이지'). 번호 버튼 이름 "10페이지", 지금 쪽 `aria-current="page"`.
- compact는 "12쪽 중 3쪽"으로 읽고, 바뀌면 다시 읽는다.

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 칸 | `pagination.item`, `.radius`, `.gap`, `.icon` |
| 글자 | `pagination.type`, `.color.fg`, `.color.fg-selected`, `.color.bg-selected`, `.color.fg-disabled` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `pageCount` | number | | 전체 쪽 수 | 모두 |
| `value` / `defaultValue` / `onChange` | number | 1 | 1부터 | 모두 |
| `variant` | `'pages' \| 'compact'` | 웹 `pages`, 앱 `compact` | | 모두 |
| `siblingCount` | number | 1 | | 모두 |
| `label` | string | '페이지' | | 모두 |

## 해야 할 것 / 하지 말 것

- 해야 할 것: 쪽을 넘기면 목록 맨 위로 스크롤한다(화면 쪽에서).
- 하지 말 것: 전체 수를 모르는 목록(피드)에는 쓰지 않는다.
