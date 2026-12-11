# QuantityPicker

- 상태: 초안
- 묶음: 입력
- 토큰: `tokens/component/input.tokens.json` (`quantity-picker.*`)

수량을 −/+로 정하는 입력(주문 수량, 장바구니, 인원, 박 수). 값은 정수.

## 구조

```
아메리카노 수량
┌────┬──────┬────┐
│ −  │  2   │ +  │   ← 테두리 상자 하나(TextField와 같은 테두리), 버튼은 높이와 같은 정사각형
└────┴──────┴────┘
```

- 범위 끝에 닿으면 그쪽 버튼이 흐려지고 눌리지 않는다.
- 웹은 가운데 숫자를 바로 칠 수 있고, 위아래 화살표로도 바뀐다(React Aria NumberField, spinbutton).
- 앱은 숫자를 치지 않고 버튼만 쓴다(토스 NumericSpinner처럼 키보드 없이). 바뀐 숫자는 스크린리더가 바로 읽는다.

## 크기

| size | 높이 | 모서리 | 아이콘 | 숫자 |
| --- | --- | --- | --- | --- |
| sm | 32 | `radius.control` | 16 | label-md(14) |
| md (기본) | 40 | `radius.control` | 16 | label-lg(15) |
| lg | 48 | `radius.control-lg` | 20 | label-xl(16) |

Seed QuantityPicker(테두리 상자, 36/40/52, 버튼 정사각형, 숫자 medium 16)와 토스 NumericSpinner(회색 면, 32/39/50/58, 숫자 semibold 13~17)의 사이. 높이는 옷본 컨트롤 크기에 맞췄고, 모양은 토스 느낌을 덜기 위해 Seed처럼 테두리로 했다(docs/research/component-metrics.md 29).

## 접근성

- 버튼 이름은 "줄이기 아메리카노 수량", "늘리기 아메리카노 수량". `label`이 숨겨져도 읽힌다.
- 웹: 숫자는 spinbutton. 버튼은 탭으로 가지 않고(React Aria 기본), 키보드는 숫자칸에서 화살표로 바꾼다.
- 앱: 바뀐 숫자를 "아메리카노 수량 2"로 읽어 준다(RN live region, Flutter 알림).

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `label` | string | | 무엇의 수량인지 | 모두 |
| `isLabelHidden` | boolean | `false` | 목록 줄 안에 둘 때 | 모두 |
| `value` / `defaultValue` / `onChange` | number | `0` | | 모두 |
| `minValue` / `maxValue` | number | `0` / `999` | 토스 기본값과 같다 | 모두 |
| `step` | number | `1` | | 모두 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | | 모두 |
| `description` / `errorMessage` / `isInvalid` / `isDisabled` | | | TextField와 같음 | 모두 |
| `decrementLabel` / `incrementLabel` | string | `'줄이기'` / `'늘리기'` | 버튼 이름 앞부분 | 모두 |

## 해야 할 것 / 하지 말 것

- 해야 할 것: 목록 줄(ListItem)의 끝에 둘 때는 `size="sm"`과 `isLabelHidden`을 쓰고, label에 상품 이름을 넣는다("아메리카노 수량").
- 해야 할 것: 재고가 정해져 있으면 `maxValue`를 재고로 두고, 끝에 닿은 이유를 `description`으로 알린다("남은 수량 3개").
- 하지 말 것: 금액·무게처럼 소수나 큰 수는 TextField(`type="number"`)를 쓴다.
- 하지 말 것: 0이 되면 줄을 지우는 동작은 이 컴포넌트가 하지 않는다. 화면에서 0일 때 처리한다.
