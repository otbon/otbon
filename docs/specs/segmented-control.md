# SegmentedControl

- 상태: 초안
- 묶음: 입력
- 토큰: `tokens/component/selection.tokens.json` (`segmented-control.*`)

2~5개 중 하나를 바로 고르는 버튼 묶음(목록/지도, 일/주/월). 고르는 즉시 화면이 바뀐다. 아래 내용 전체를 바꾸는 탭은 [Tabs](tabs.md), 폼 안에서 값을 고르는 것은 [Radio](radio.md).

## 구조

```
┌──────────────────────────────┐
│ ┌────────┐                   │  ← 회색 트랙
│ │  주    │   월     연       │  ← 흰 손잡이(고른 칸) + 글자
│ └────────┘                   │
└──────────────────────────────┘
```

- 트랙 안 여백 4. 손잡이 모서리 = 트랙 모서리 − 4(안쪽 동심원).
- 칸마다 글자, 선택으로 앞 아이콘(16).
- 손잡이는 하나만 두고 고른 칸으로 미끄러진다(토스·원티드). 칸마다 따로 그리지 않는다.

## 크기

| size | 높이 | 트랙 모서리 | 손잡이 모서리 | 글자 |
| --- | --- | --- | --- | --- |
| `sm` | 32 | 10 | 6 | `label-md`(14) |
| `md` | 40 | 10 | 6 | `label-lg`(15) |
| `lg` | 48 | 14 | 10 | `label-2xl`(17) |

원티드(48/40/32, 14/12/10)와 토스 큰 것(48, 14·손잡이 10)에 맞췄다. 모서리는 옷본 `radius.control`·`control-lg`.

기본은 가로를 꽉 채우고 칸을 똑같이 나눈다. `isFitContent`면 글자 폭만큼(정렬 바꾸기처럼 작게 쓸 때).

## 상태

| 상태 | 모습 |
| --- | --- |
| 기본 칸 | 글자 `fg.tertiary`, 500 |
| 고른 칸 | 손잡이 `bg.thumb` + `elevation.1`, 글자 `fg.default`, 600 |
| pressed | 고르지 않은 칸의 글자 64% |
| focus | 칸 안쪽 2px 링 |
| disabled(칸·전체) | 글자 `fg.disabled`. 전체 비활성이면 손잡이 그림자 없음 |

`bg.thumb`는 이 컴포넌트를 위해 만든 의미 토큰: 라이트는 흰색, 다크는 gray.700. 다크에서 `surface-raised`를 쓰면 트랙(`bg.subtle`)과 같은 색이 되어 손잡이가 보이지 않는다.

## 동작

- 손잡이 이동 `motion.duration.normal`, `easing.standard`. 동작 줄이기 설정이면 바로 옮긴다.
- 처음 그릴 때는 움직이지 않고 제자리에 놓는다.
- 글자가 길면 한 줄 말줄임. 칸은 5개까지 권장.
- 키보드: 방향키로 이동하며 바로 고른다(라디오 묶음 규칙).

## 접근성

- 역할: `radiogroup` + 칸마다 `radio`. Flutter `SemanticsRole.radioGroup` + `inMutuallyExclusiveGroup`.
- 이름: `label`(필수, 화면에는 보이지 않는다).
- 읽는 상태: 선택됨, 사용 불가.

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 트랙 | `segmented-control.color.track`, `.padding`, `.size.{size}.radius`, `.height` |
| 손잡이 | `segmented-control.color.thumb`, `.elevation` |
| 글자 | `segmented-control.size.{size}.type`, `.color.fg`, `.color.fg-selected` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `label` | string | | 스크린리더 이름 | 모두 |
| `items` | `{ id, label, icon?, isDisabled? }[]` | | Flutter는 `OtbonSegmentedControlItem` | 모두 |
| `value` / `defaultValue` / `onChange` | string | 첫 사용 가능 칸 | | 모두 |
| `size` | `'sm' \| 'md' \| 'lg'` | `md` | | 모두 |
| `isFitContent` | boolean | false | 글자 폭만큼 | 모두 |
| `isDisabled` | boolean | false | | 모두 |

## 플랫폼별 구현

- 웹: React Aria `RadioGroup` + `Radio`. 손잡이는 칸의 `offsetLeft`·`offsetWidth`를 ResizeObserver로 재서 그린다(RAC 1.23의 `SelectionIndicator`는 `Radio`에서 동작하지 않는다).
- React Native: 칸의 `onLayout`으로 재고 `Animated`로 옮긴다.
- Flutter: 칸 `GlobalKey`로 재고 `AnimatedPositioned`.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 칸 글자는 짧은 명사(2~4자).
- 하지 말 것: 고르면 서버에 저장되는 설정에 쓰지 않는다([Switch](switch.md)나 [Radio](radio.md)). 칸이 6개 이상이면 [Tabs](tabs.md) scrollable이나 [Select](select.md).

## 남은 질문

- 토스처럼 트랙 없이 밑줄만 있는 변형이 필요한지는 화면 템플릿(#46)을 그려 보고 정한다.
