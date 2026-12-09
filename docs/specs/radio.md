# Radio

- 상태: 초안
- 묶음: 입력
- 토큰: `tokens/component/selection.tokens.json`

여러 선택지 중 **하나만** 고른다. 선택지가 2~5개이고 모두 보여 주는 편이 좋을 때(배송 방법, 결제 수단). 많으면 [Select](select.md).
언제나 RadioGroup 안에서 쓴다. Radio 하나만 쓰지 않는다.

## 구조

```
배송 방법 *              ← 묶음 라벨(필수)
◉ 일반 배송
  2~3일, 무료            ← description (선택)
○ 빠른 배송
묶음 오류 문구
```

## 크기

Checkbox와 같다. 원 `selection.box`(20px), 켜지면 안쪽 점 8px.

## 상태

Checkbox와 같은 색을 쓴다. 켜짐 = 원 배경 `selection.color.bg-checked` + 가운데 점 `selection.color.mark`. 일부 선택 상태는 없다. hover·pressed·focus·disabled도 Checkbox와 같다(포커스 링은 원을 따른다).

## 동작

- 누르면 그 항목이 선택되고 다른 항목은 해제된다. 고른 것을 다시 눌러도 해제되지 않는다.
- 키보드(웹): 묶음에 `Tab`으로 한 번 들어온다(고른 항목, 없으면 첫 항목). `↑↓`(`←→`)로 이동하면서 바로 선택된다.
- 기본값: 대부분이 고르는 값이 있으면 미리 선택해 둔다. 아무것도 고르지 않은 상태로 시작했으면 다시 그 상태로 돌아갈 수 없음을 염두에 둔다.

## 접근성

- 역할: 라디오 묶음(radiogroup) + 라디오. "2개 중 1번째, 선택됨"처럼 읽힌다.
- 묶음 라벨이 필수다.

## 쓰는 토큰

Checkbox와 같다(`checkbox-radius` 대신 원).

## props

RadioGroup: `label`(필수), `value`, `defaultValue`, `onChange`, `description`, `errorMessage`, `isRequired`, `isDisabled`, `isInvalid`, `orientation`(기본 vertical).
Radio: `value`(필수), `children` / `label`, `description`, `isDisabled`.

## 플랫폼별 구현

- **웹**: React Aria `RadioGroup`, `Radio`.
- **React Native**: 묶음 `accessibilityRole="radiogroup"`, 항목 `accessibilityRole="radio"` + `accessibilityState={{ checked }}`.
- **Flutter**: `Semantics(inMutuallyExclusiveGroup: true, checked:)` + 직접 그린 원.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 선택지는 서로 겹치지 않게, 모두 합치면 빠짐없게("기타"가 필요하면 넣는다).
- 하지 말 것: 고르자마자 화면을 바꾸기, 선택지 하나짜리 Radio(→ Checkbox).
