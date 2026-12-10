# ProgressBar

- 상태: 초안
- 묶음: 피드백
- 토큰: `tokens/component/feedback.tokens.json` (`progress-bar.*`)

얼마나 진행됐는지 보이는 가로 막대(업로드, 단계형 가입, 목표 달성률). 끝을 모르는 기다림은 [Spinner](spinner.md)가 먼저지만, 막대 자리에서 기다릴 때는 끝을 모르는 막대를 쓴다.

## 구조

```
업로드                          40%    ← 라벨(숨길 수 있음) + 값
━━━━━━━━━━━━──────────────────         ← 트랙 + 채움
```

## 크기

| size | 막대 높이 | 쓰는 곳 |
| --- | --- | --- |
| `sm` | 2 | 화면 위쪽 가는 진행선(원티드 2) |
| `md` | 4 | 기본 |
| `lg` | 8 | 목표 달성률처럼 막대가 주인공일 때 |

토스(2/5/8)와 원티드(2)를 따랐다. 5 대신 옷본 크기 단위의 4. 끝은 완전히 둥글다. 라벨·값 글자 `label-md`(14/500), 막대와 사이 4.

## 상태

| 상태 | 모습 |
| --- | --- |
| 값 있음 | 채움 `bg.accent-strong`이 `progress-bar.duration`(300ms) 동안 늘어난다(토스 0.5s보다 짧게) |
| 끝을 모름 | `value`를 주지 않거나 `isIndeterminate`. 40% 막대가 왼쪽에서 오른쪽으로 계속 지나간다(1.2s), 값 글자 없음 |
| 동작 줄이기 | 값은 바로 바뀐다. 끝을 모르면 트랙 전체를 옅은 채움 색(40%)으로 멈춰 둔다 |

트랙은 `border.default`(토스 gray200과 같은 자리). 채움은 작은 표시라 `bg.accent-strong`(바탕과 3:1).

## 접근성

- 역할: `progressbar`. 값이 있을 때 min·max·now, 읽는 값은 '40%'(또는 `valueLabel`).
- 이름: `label`(필수). `isLabelHidden`이어도 이름으로 남는다.
- Flutter는 값이 있을 때만 `SemanticsRole.progressBar`(역할이 값을 꼭 요구한다). `valueLabel`은 이름 뒤에 붙인다.

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 막대 | `progress-bar.size.{size}`, `.color.track`, `.color.fill`, `.duration` |
| 글자 | `progress-bar.label-type`, `.color.label` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `label` | string | | | 모두 |
| `isLabelHidden` | boolean | false | | 모두 |
| `value` | number | | 없으면 끝을 모름 | 모두 |
| `minValue` / `maxValue` | number | 0 / 100 | | 모두 |
| `valueLabel` | string | 'N%' | '3/5단계'처럼 | 모두 |
| `isValueHidden` | boolean | false | | 모두 |
| `isIndeterminate` | boolean | false | | 모두 |
| `size` | `'sm' \| 'md' \| 'lg'` | `md` | | 모두 |

## 플랫폼별 구현

- 웹: React Aria `ProgressBar` + `Label`. 채움은 `scaleX`.
- React Native: `Animated` 폭.
- Flutter: `TweenAnimationBuilder` + `FractionallySizedBox`.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 단계형 흐름은 `valueLabel`로 '2/4'.
- 하지 말 것: 값이 거꾸로 가지 않게 한다(쓰는 쪽 책임).

## 남은 질문

- 단계형 가입의 점 표시(Stepper형)와 합칠지는 Stepper(#42)를 만들 때 본다.
