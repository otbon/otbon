# Slider

- 상태: 초안
- 묶음: 입력
- 토큰: `tokens/component/selection.tokens.json` (`slider.*`)

막대를 끌어 범위 안의 숫자 하나나 범위(가격대)를 고른다. 정확한 숫자를 쳐야 하면 [TextField](text-field.md) `type="number"`, 몇 개 중 하나면 [SegmentedControl](segmented-control.md).

## 구조

```
월 예산                         150만원   ← 라벨 + 값(숨길 수 있음)
━━━━━━━━━━━━━━━━━━━◯─────────────────    ← 막대 + 채움 + 손잡이
100만원           150만원          200만원 ← 눈금 글자(선택)
```

- 손잡이 하나(값) 또는 둘(범위). 범위의 두 손잡이는 서로 넘지 않는다.
- 채움: 값이면 막대 시작부터 손잡이까지, 범위면 두 손잡이 사이.
- 막대 양 끝은 손잡이 반지름만큼 바깥까지 그린다. 손잡이 가운데가 최솟값·최댓값 자리다.
- 값 글자(`formatValue`)는 오른쪽 위 글자와 스크린리더가 같이 쓴다("150만원"). 범위는 "10만원 ~ 30만원".

## 크기

| 누르는 높이 | 막대 | 손잡이 | 글자 |
| --- | --- | --- | --- |
| 44 | 4 | 24, 흰색(`bg.thumb`) + 1px 테두리 + `elevation.2` | 라벨·값 `label-md`(14), 눈금 `body-xs`(13) |

한 가지 크기만. 막대 4는 Seed·원티드, 손잡이 24는 토스(Seed·원티드 20보다 손가락에 맞다).

## 상태

| 상태 | 모습 |
| --- | --- |
| 끄는 중 | 손잡이 1.1배 |
| focus | 손잡이 바깥 2px 링 |
| disabled | 채움 `fg.disabled`, 손잡이 그림자 없음, 눈금 글자 `fg.disabled` |

## 동작

- 막대 아무 곳이나 누르면 그 자리로 간다. 범위면 가까운 손잡이가 온다.
- `step` 단위로 맞춘다. `onChange`는 끄는 동안 계속, `onChangeEnd`는 손을 뗄 때 한 번(서버 요청은 여기서).
- 키보드: ←→↑↓ 한 칸, PageUp/PageDown 크게, Home/End 끝.

## 접근성

- 역할: 손잡이마다 `slider`(웹은 `input type="range"`, RN `role="slider"`, Flutter `slider` 표시).
- 이름: `label`. 범위면 "가격 최소", "가격 최대"(`thumbLabels`).
- 값: `formatValue` 글자를 그대로 읽는다(웹 `aria-valuetext`, RN `accessibilityValue.text`, Flutter `value`).
- 보조 기술의 늘리기·줄이기(iOS 위아래 쓸기)는 `step`만큼.

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 막대 | `slider.height`, `.track-height`, `.color.track`, `.color.fill`, `.color.fill-disabled` |
| 손잡이 | `slider.thumb`, `.thumb-elevation`, `.color.thumb`, `.color.thumb-border` |
| 글자 | `slider.label-type`, `.mark-type`, `.color.label`, `.color.mark` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `label` | string | | | 모두 |
| `isLabelHidden` | boolean | false | | 모두 |
| `value` / `defaultValue` / `onChange` | number \| [number, number] | `minValue` | 범위는 배열. Flutter는 `OtbonRangeSlider`에 `(double, double)` | 모두 |
| `onChangeEnd` | (value) => void | | | 모두 |
| `minValue` / `maxValue` / `step` | number | 0 / 100 / 1 | | 모두 |
| `formatValue` | (v) => string | 숫자 그대로 | | 모두 |
| `isValueHidden` | boolean | false | | 모두 |
| `marks` | `{ value, label }[]` | | 눈금 글자 | 모두 |
| `thumbLabels` | [string, string] | ['최소', '최대'] | 범위 손잡이 이름 | 모두 |
| `isDisabled` | boolean | false | | 모두 |

## 플랫폼별 구현

- 웹: React Aria `Slider`. `aria-valuetext`는 Intl 숫자 형식으로만 만들어져서, `formatValue` 글자로 덮어쓴다.
- React Native: 응답자(responder)로 끌기를 받고, 손잡이마다 `accessibilityActions` 늘리기·줄이기.
- Flutter: `OtbonSlider`, `OtbonRangeSlider`(Dart는 숫자와 쌍을 한 타입으로 받지 못해 둘로 나눴다). 역할 대신 `slider` 표시를 쓴다: `SemanticsRole.slider`는 값이 숫자여야 해서 "150만원"을 받지 못한다.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 값이 돈·단위면 `formatValue`로 단위까지.
- 하지 말 것: 고를 수 있는 값이 다섯 개 이하면 쓰지 않는다([SegmentedControl](segmented-control.md)).

## 남은 질문

- 끄는 동안 손잡이 위에 값 말풍선(Seed value indicator)이 필요한지는 화면 템플릿에서 본다.
