# Card

- 상태: 초안
- 묶음: 표시
- 토큰: `tokens/component/display.tokens.json` (`card.*`)

관련된 내용을 한 덩어리로 묶는 면. 상품, 게시글, 이벤트처럼 **같은 모양이 반복되는 항목**이나 대시보드의 구역에 쓴다.
목록의 한 줄은 [ListItem](list-item.md)이 더 가볍다. 모든 것을 카드로 감싸지 않는다.

## 구조

```
┌─────────────────────┐
│ [미디어: 이미지 1:1·4:3·16:9] │  ← 선택. 카드 모서리를 따라 잘린다
│ 제목                 │
│ 설명·가격·메타        │  ← 내용(자유 구성, 간격 card.gap)
│ [행동 버튼들]          │  ← 선택
└─────────────────────┘
```

Card는 **틀**만 정한다. 안쪽 내용은 다른 컴포넌트와 글자 토큰으로 채운다.

## 변형

| variant | 모양 | 쓰는 곳 |
| --- | --- | --- |
| `plain` (기본) | 상자 없음. 이미지만 `card.media-radius`로 둥글리고 글자는 맨바탕에 | 상품·게시글처럼 반복되는 목록. 국내 서비스는 목록 카드에 테두리를 두르지 않는다(docs/research/component-metrics.md 3) |
| `outline` | 바탕 `bg.surface` + 테두리 `border.default` | 대시보드 구역, 설정 묶음 |
| `elevated` | 바탕 + 그림자 `elevation.1`(둘레 1px 고리 + 아래 그림자), 테두리 없음 | 회색 바탕 위, 흰 바탕에서 띄워야 할 때 |
| `filled` | 바탕 `bg.subtle`, 테두리·그림자 없음 | 카드 안의 카드, 요약 상자 |

다크 모드에서는 그림자가 잘 보이지 않으므로 `elevated`도 테두리를 그린다.

## 크기

안쪽 여백 `card.padding`(16px), 내용 간격 `card.gap`(12px), 모서리 `card.radius`(테마의 모양: 4·16·24). 너비는 부모(그리드)가 정한다. 미디어는 `padding` 바깥으로 꽉 차게(full-bleed).

## 상태와 동작

- **글자**: plain 카드 제목은 본문 크기 `type.body-sm`(14, regular), 상자가 있는 카드(outline·elevated·filled) 제목은 `type.title-sm`(16, bold), 메타는 `type.body-xs`(13, `fg.tertiary`). 상품 목록은 가격이 가장 굵은 줄이라 제목을 보통 굵기로 둔다(당근 16/400, 오늘의집 13/400). 가격 같은 굵은 줄이 없는 글 카드(게시물·공고)는 `CardTitle`의 `isStrong`으로 같은 크기에서 semibold(원티드 공고 15/600). 웹·RN·Flutter가 같다(docs/research/component-metrics.md 30).
- **누를 수 있는 카드**(`onPress` 또는 `href`): 카드 전체가 하나의 누름 영역이다. 면이 없는 컴포넌트라 상태 층 대신 내용이 반응한다: hover는 제목 밑줄(포인터 기기만), pressed는 썸네일 `opacity.64`. 포커스 링은 카드 바깥이고, plain은 썸네일 모서리, outline은 `card.radius`를 따른다.
- 누를 수 있는 카드 안에 버튼을 또 넣지 않는다. 꼭 필요하면(좋아요) 그 버튼만 따로 포커스되고, 누름이 카드로 번지지 않게 한다.
- 이미지 비율은 고정(`aspectRatio`)해 불러오는 동안 레이아웃이 밀리지 않게 한다. 불러오는 중에는 [Skeleton](skeleton.md).

## 접근성

- 누를 수 있는 카드는 링크(이동) 또는 버튼(실행). 이름은 제목이고, 나머지 내용은 설명으로 읽힌다. 카드 안 글자를 모두 한 덩어리로 읽지 않도록 제목을 제목 요소로 둔다.
- 목록으로 반복되면 목록(list)으로 감싸 "12개 중 3번째"가 읽히게 한다.

## 쓰는 토큰

`card.radius`, `.padding`, `.gap`, `card.color.*`, `card.elevation`, 미디어 비율은 이미지 규칙(1:1, 4:3, 16:9).

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `variant` | `'plain' \| 'outline' \| 'elevated' \| 'filled'` | `'plain'` | | 모두 |
| `onPress` | `() => void` | | 있으면 버튼 카드 | 모두 |
| `href` | string | | 있으면 링크 카드 | 모두 |
| `isStrong` (CardTitle) | boolean | `false` | plain 카드 제목을 semibold로. 가격 같은 굵은 줄이 없는 글 카드 | 모두 |
| `isExternal` | boolean | `false` | `href`와 함께. 바깥 사이트를 새 창으로 열고 스크린리더에 알린다. `onPress`를 같이 주면 열면서 함께 불려 클릭을 셀 수 있다 | 웹 |
| `padding` | `'none' \| 'md' \| 'lg'` | `'lg'` | `none`은 미디어만 있는 카드 | 모두 |
| `data-recipe` | string | | `@otbon/recipes` 레시피 이름(`'lift zoom'`). 바깥 상자에 그대로 붙인다(ADR-0015) | 웹 |
| `children` | | | | 모두 |
| `Card.Media` | `src`, `aspectRatio`, `alt` | | 하위 요소 | 모두 |

## 플랫폼별 구현

- **웹**: `article` 또는 React Aria `Link`/`Button` 감싸기 대신, 제목 링크를 카드 전체로 넓히는 방식(가상 요소)으로 안쪽 버튼과 충돌을 피한다.
- **RN**: `Pressable` + `View`. 그림자는 iOS `shadow*`, Android `elevation`을 토큰에서 변환(Phase 1 출력).
- **Flutter**: `Material`/`InkWell` 없이 `DecoratedBox` + `GestureDetector`.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 한 그리드의 카드는 같은 변형·같은 비율.
- 하지 말 것: 카드 안에 카드 안에 카드, 그림자와 테두리를 둘 다 진하게.
