# Carousel

- 상태: 초안
- 묶음: 표시
- 토큰: `tokens/component/display.tokens.json` (`carousel.*`)

가로로 넘겨 보는 슬라이드(홈 배너, 상품 사진, 추천 카드 묶음). 손가락으로 밀면 한 장씩 멈춘다. 쪽 번호로 넘기는 목록은 [Pagination](pagination.md).

## 구조

```
┌──────────────────────────┐┌──
│                          ││     ← 다음 장이 16 보인다(isPeek)
│                    1/3   ││     ← counter(사진 배너)
└──────────────────────────┘└──
          ━ • • •                  ← dots(아래, 지금 장은 길쭉하게)
```

- 슬라이드는 무엇이든(사진, 카드). 모서리 `radius.card`(16)로 자른다.
- 표시: `dots`(아래 점, 기본), `counter`(오른쪽 아래 "1/3", 사진 위), `none`.
- 웹은 마우스로 쓸 때 양옆에 화살표(올리거나 키보드로 오면 보인다). 터치 화면에서는 밀어서 넘긴다.

## 크기

| 부분 | 값 |
| --- | --- |
| 슬라이드 사이 | 8 |
| 다음 장 보이는 폭(isPeek) | 16 |
| 점 | 6, 지금 장 16×6, 사이 6. 누르는 자리는 위아래 8씩 넓힌다 |
| counter | 위아래 2, 좌우 8, `label-sm`(12), 검정 40% 바탕 흰 글자(오늘의집과 같음) |
| 화살표 | 40 흰 원 + `elevation.2`(오늘의집 48) |

## 동작

- 한 장씩 멈춘다(웹 scroll-snap, RN `snapToInterval`, Flutter `PageView`). 점·화살표로 옮기면 300ms 미끄러진다(동작 줄이기면 바로).
- **자동 넘김은 없다.** 멈춤 버튼 없이 저절로 바뀌면 읽는 중에 사라진다(WCAG 2.2.2). 꼭 필요하면 화면 쪽에서 멈춤 버튼과 함께.
- 지금 장이 아닌 슬라이드는 스크린리더·키보드가 건너뛴다(여러 장 보기에서는 웹만 남긴다).

## 접근성

- 웹: `section` + `aria-roledescription="carousel"` + 이름 `label`. 슬라이드마다 `group` + `aria-roledescription="slide"` + "2 / 5". 점은 "3번째 슬라이드" 버튼.
- RN·Flutter: 슬라이드 묶음 이름, 지금 장만 읽고, 점 버튼으로 옮긴다.

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 슬라이드 | `carousel.radius`, `.gap`, `.peek`, `.duration` |
| 점 | `carousel.dot`, `.dot-active`, `.dot-gap`, `.color.dot*` |
| counter | `carousel.counter-*`, `.color.counter-bg`, `.color.counter-fg` |
| 화살표 | `carousel.arrow`, `.arrow-elevation`, `.color.arrow-*` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `label` | string | | | 모두 |
| `children` | 슬라이드들 | | | 모두 |
| `value` / `defaultValue` / `onChange` | number | 0 | 0부터 | 모두 |
| `indicator` | `'dots' \| 'counter' \| 'none'` | `dots` | | 모두 |
| `isPeek` | boolean | false | | 모두 |
| `hasArrows` | boolean | true | | 웹 |
| `height` | number | 폭의 16:9 | | Flutter |

## 해야 할 것 / 하지 말 것

- 해야 할 것: 첫 장에 가장 중요한 것을. 뒤 장은 잘 보지 않는다.
- 하지 말 것: 꼭 봐야 하는 정보를 둘째 장 뒤에 두지 않는다.
