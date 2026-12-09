# Checkbox

- 상태: 초안
- 묶음: 입력
- 토큰: `tokens/component/selection.tokens.json`

켜고 끄는 선택. 여러 개 중 **몇 개든** 고르거나(관심사), 하나를 동의하는 데(약관) 쓴다.
누르자마자 설정이 바뀌는 것(알림 켜기)은 [Switch](switch.md), 여러 개 중 하나만 고르는 것은 [Radio](radio.md).

## 구조

```
☐ 라벨                  ← 상자 + 라벨(필수). 라벨까지 누를 수 있다
  설명 (선택)            ← description, 라벨 아래 들여쓰기
```

- **CheckboxGroup**: 여러 체크박스를 묶는다. 묶음 라벨 + 오류 문구를 가진다.
- **전체 선택**: 묶음 맨 위의 체크박스. 일부만 골랐으면 "일부 선택"(가로줄 표시) 상태.

## 크기

하나. 상자 `selection.box`(20px), 테두리 `selection.border-width`(1px, 색 `border.strong` 3:1), 모서리 `selection.checkbox-radius`(4px, 테마의 모양과 관계없이 고정). 라벨과 간격 `selection.gap`. 라벨 글자 `selection.label-type`(`body-md`).
누르는 영역은 상자+라벨 전체이고, 높이는 최소 44px.

## 상태

| 상태 | 상자 | 표시 |
| --- | --- | --- |
| 꺼짐 | 테두리 `selection.color.border`, 배경 `bg` | |
| 켜짐 | 배경 `bg-checked` | 체크 `mark` |
| 일부 선택 | 배경 `bg-checked` | 가로줄 `mark` |
| invalid | 테두리 `border-error` | |
| disabled | 테두리·표시 `disabled`, 배경 `bg-disabled` | 라벨 `fg.disabled` |
| hover | 꺼짐이면 테두리 `color.fg.default`, 켜짐이면 변화 없음 | |
| pressed | 상자 위 `color.state.pressed` | |
| focus | 보이는 상자 바깥 2px 링(숨긴 실제 input이 아니라) | |

- 켜진 상자 색은 `bg.accent`(브랜드 색 그대로)가 아니라 **`bg.accent-strong`**이다. 작은 컨트롤은 바탕과 3:1 이상이어야 알아볼 수 있는데, 노랑처럼 밝은 브랜드 색은 흰 바탕과 대비가 부족하기 때문이다(ADR-0008의 '바탕 위 브랜드 색' 규칙). Radio·Switch·Tabs 표시줄도 같다.

## 동작

- 상자나 라벨을 누르면 바뀐다. 키보드는 `Space`.
- 체크 표시는 `motion.duration.fast`로 그려진다(동작 줄이기면 바로).
- 필수 동의(약관)는 꺼진 채로 제출하면 오류 문구를 보인다. 버튼을 비활성으로 막지 않는다(Button 스펙).

## 접근성

- 역할: 체크박스. 상태 "선택됨 / 선택 안 됨 / 일부 선택됨".
- CheckboxGroup은 묶음(group)이고 묶음 라벨이 이름이 된다.
- 라벨 안에 링크("약관 보기")가 있으면 링크는 따로 포커스된다. 링크를 눌러도 체크가 바뀌지 않는다.

## 쓰는 토큰

`selection.box`, `.border-width`, `.checkbox-radius`, `.gap`, `.label-type`, `selection.color.*`, 포커스 링 `focus-ring.*`.

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `children` / `label` | 글자 | (필수) | | 모두 |
| `description` | string | | | 모두 |
| `isSelected`, `defaultSelected`, `onChange` | boolean | | | 모두 |
| `isIndeterminate` | boolean | `false` | 일부 선택 | 모두 |
| `isInvalid`, `isRequired`, `isDisabled` | boolean | `false` | | 모두 |
| `value` | string | | CheckboxGroup 안에서 | 모두 |

CheckboxGroup: `label`, `value: string[]`, `defaultValue`, `onChange`, `description`, `errorMessage`, `isRequired`, `isDisabled`, `orientation: 'vertical' | 'horizontal'`(기본 vertical).

## 플랫폼별 구현

- **웹**: React Aria `Checkbox`, `CheckboxGroup`. 체크 표시는 SVG.
- **React Native**: `Pressable` + `accessibilityRole="checkbox"`, `accessibilityState={{ checked: true | false | 'mixed' }}`.
- **Flutter**: `Semantics(checked:, mixed:)` + 직접 그린 상자. Material `Checkbox`는 쓰지 않는다.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 라벨은 긍정형("알림 받기"). 묶음은 세로로.
- 하지 말 것: 누르자마자 저장되는 설정에 Checkbox(→ Switch), 부정형 라벨("알림 받지 않기").
