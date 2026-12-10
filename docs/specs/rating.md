# Rating

- 상태: 초안
- 묶음: 표시
- 토큰: `tokens/component/display.tokens.json` (`rating.*`)

별점을 고르거나(리뷰 쓰기) 보여 준다(상품 목록의 평균). 좋아요 하나는 [IconButton](icon-button.md) 토글.

## 구조

```
고르기:     ★ ★ ★ ☆ ☆
보여 주기:  ★★★★⯪ 4.5 (1,280)
```

- 고르기: 정수만. 별을 누르거나 가로로 끌어 고른다. 별의 왼쪽 반을 눌러도 그 별까지다.
- 보여 주기(`isReadOnly`): 0.5 단위까지 반 별. 숫자(`isValueShown`)와 개수(`count`)를 옆에.

## 크기

| size | 별 | 별 사이 | 쓰는 곳 |
| --- | --- | --- | --- |
| `sm` | 16 | 0 | 보여 주기 기본(목록, 카드) |
| `md` | 24 | 4 | 고르기 기본, 상세 화면 보여 주기 |
| `lg` | 32 | 6 | 리뷰 쓰기 화면 가운데 |

토스(보여 주기 16·24 붙여서, 고르기 24·32·40)를 따랐다. 고르기는 누르는 높이 최소 44.
숫자 `label-md`(14) 600 `fg.default`, 개수 `body-sm`(14) `fg.tertiary`.

## 색

- 채운 별 `color.yellow.400`, 빈 별 `border.default`. 비활성은 채운 별도 `fg.disabled`.
- 노란 별은 흰 바탕과 3:1이 되지 않는다(2.4:1). 별점의 뜻은 옆 숫자와 스크린리더 값이 전하므로 대비 검사에서 뺐다(입력창 테두리와 같은 판단). 숫자 없이 별만 보일 때도 스크린리더는 숫자를 읽는다.

## 동작

- 키보드: ←→↑↓ 한 점, Home 0점, End 만점.
- 0점은 키보드·보조 기술로만 된다(누르기는 1점부터).

## 접근성

- 고르기: `slider` 하나. 값은 "5점 만점 중 3점"(토스와 같은 말).
- 보여 주기: 그림(`img`) 하나로 "별점 5점 만점에 4.5점, 1,280개".

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 별 | `rating.size.{size}.icon`, `.gap`, `.color.fill`, `.color.empty` |
| 글자 | `rating.value-type`, `.count-type`, `.color.value`, `.color.count` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `label` | string | '별점' | | 모두 |
| `value` / `defaultValue` / `onChange` | number | 0 | | 모두 |
| `maxValue` | number | 5 | | 모두 |
| `isReadOnly` | boolean | false | | 모두 |
| `isDisabled` | boolean | false | | 모두 |
| `size` | `'sm' \| 'md' \| 'lg'` | 고르기 md, 보여 주기 sm | | 모두 |
| `isValueShown` | boolean | false | 보여 주기 | 모두 |
| `count` | number | | 보여 주기 | 모두 |

## 해야 할 것 / 하지 말 것

- 해야 할 것: 목록에서는 숫자를 같이 보인다.
- 하지 말 것: 별을 브랜드 색으로 바꾸지 않는다(별점은 노랑이 관례다).
