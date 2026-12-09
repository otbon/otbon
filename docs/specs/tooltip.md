# Tooltip

- 상태: 초안
- 묶음: 겹침
- 토큰: `tokens/component/overlay.tokens.json` (`tooltip.*`)

요소에 마우스를 올리거나 키보드로 포커스하면 뜨는 짧은 설명. 주로 **아이콘 버튼의 이름**을 보여 준다.
터치 화면에는 '올리기'가 없으므로 꼭 알아야 할 내용을 Tooltip에만 두지 않는다.

## 구조

```
   [⋯]
  ┌──────┐
  │ 더 보기 │   ← 진한 바탕(inverse) 글자 한두 줄. 화살표 없음
  └──────┘
```

## 크기

글자 `label-sm`(12), 여백 `padding-x`·`padding-y`(8·4), 모서리 `tooltip.radius`(8), 최대 너비 280. 요소와 간격 `tooltip.offset`(4). 실측 component-metrics 14절(Montage small).

## 동작

- 나타나기: 마우스 올린 뒤 `tooltip.delay`(0.2초), 키보드 포커스는 바로. 사라지기 전 `tooltip.close-delay`(0.25초). 한 Tooltip이 떠 있을 때 옆 요소로 옮기면 지연 없이 바로 바뀐다.
- 사라지기: 벗어나거나 `Esc`. Tooltip 위로 마우스를 옮겨도 유지된다(글을 고를 수 있게).
- 위치: 기본 위. 자리가 없으면 아래·좌우로 뒤집는다.
- **앱(RN·Flutter)**: 길게 누르면 보이고 손을 떼면 1.5초 뒤 사라진다. IconButton에만 자동으로 붙인다.
- 누를 수 없는 요소(글자, 아이콘 하나)에는 붙이지 않는다. 포커스할 수 없어 키보드 사용자가 볼 수 없다.

## 접근성

- 역할: 툴팁. 붙은 요소의 설명(또는 이름)으로 연결된다. 아이콘 버튼은 `accessibilityLabel`이 따로 있으므로 Tooltip 글은 같은 문장이다.
- 대비: inverse 쌍(검사됨).

## 쓰는 토큰

`tooltip.*`.

## props

TooltipTrigger로 감싼다: `content`(필수, string), `placement`(`'top' | 'bottom' | 'start' | 'end'`, 기본 top), `delay`, `isDisabled`.

## 플랫폼별 구현

- **웹**: React Aria `TooltipTrigger` + `Tooltip`. **RN**: 길게 누르기 + 직접 띄우는 작은 면(포털). **Flutter**: `Tooltip`의 동작을 쓰고 모양만 토큰으로(`decoration`, `textStyle`).

## 해야 할 것 / 하지 말 것

- 하지 말 것: 버튼·링크를 Tooltip 안에, 긴 설명(→ 화면 안 도움말이나 2차 Popover), 이미 라벨이 보이는 버튼에 같은 말 Tooltip.
