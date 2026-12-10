# OtpField

- 상태: 초안
- 묶음: 입력
- 토큰: `tokens/component/input.tokens.json` (`otp.*`)

문자·이메일로 받은 인증번호(보통 6자리)를 한 칸에 한 자씩 보여 주는 입력. 비밀번호·PIN을 가려야 하면 이 컴포넌트가 아니라 보안 키패드나 [TextField](text-field.md) `type="password"`.

## 구조

```
인증번호
┌──┐ ┌──┐ ┌──┐ ┌──┐ ┌──┐ ┌──┐
│ 4│ │ 8│ │ 2│ │ |│ │  │ │  │
└──┘ └──┘ └──┘ └──┘ └──┘ └──┘
문자로 받은 6자리를 입력해 주세요
```

- 실제 입력칸은 **하나**다. 칸들 위를 보이지 않게 덮고, 칸은 그 값을 나눠 그릴 뿐이다. 그래서 붙여넣기, 문자 자동 채우기(iOS `oneTimeCode`, Android SMS), 지우기가 기본 입력과 똑같이 된다.
- 지금 칠 칸에 파란 테두리와 깜빡이는 커서. 커서는 항상 끝에 있다(가운데를 고치려면 지우고 다시 친다).
- 라벨, 도움말, 오류 문구는 [TextField](text-field.md)와 같다.

## 크기

| 칸 | 모서리 | 사이 | 글자 |
| --- | --- | --- | --- |
| 48×56 | `radius.control-lg`(14) | 8 | `title-lg`(22 bold) |

6칸 = 328. 360 화면 양쪽 16 여백 안에 들어간다. Seed segmented-text-input large(높이 52)보다 조금 높다.

## 상태

| 상태 | 칸 테두리 |
| --- | --- |
| 기본 | 1px `input.default.border` |
| 지금 칠 칸(포커스) | 2px `input.default.border-focus` |
| 오류 | 모든 칸 2px `input.default.border-error` |
| disabled | `input.disabled.*` |

## 동작

- 숫자만 받는다. 붙여넣은 "482 913"은 "482913"이 된다.
- `length`를 채우면 `onComplete(value)`. 보통 여기서 바로 확인 요청을 보낸다.
- 숫자 키패드(`inputMode="numeric"`, RN `number-pad`, Flutter `TextInputType.number`).

## 접근성

- 스크린리더는 입력칸 하나를 읽는다: 이름은 `label`, 값은 친 숫자. 칸들은 숨긴다.
- 오류 문구는 [TextField](text-field.md)처럼 바로 읽힌다.

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 칸 | `otp.cell-width`, `.cell-height`, `.radius`, `.gap`, `.color.bg`, `.color.border*` |
| 글자 | `otp.value-type`, `.color.fg`, `.color.caret` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `label` | string | | | 모두 |
| `isLabelHidden` | boolean | false | | 모두 |
| `length` | number | 6 | | 모두 |
| `value` / `defaultValue` / `onChange` | string | | | 모두 |
| `onComplete` | (value) => void | | | 모두 |
| `description`, `errorMessage`, `isInvalid` | | | TextField와 같음 | 모두 |
| `isDisabled` | boolean | false | | 모두 |
| `autoFocus` | boolean | false | Flutter는 `autofocus` | 모두 |
| `controller`, `focusNode` | | | | Flutter |

## 해야 할 것 / 하지 말 것

- 해야 할 것: 칸 아래에 다시 받기(TextButton)와 남은 시간을 둔다(화면 쪽에서).
- 하지 말 것: 칸마다 입력칸을 따로 만들지 않는다(자동 채우기·붙여넣기가 깨진다).
