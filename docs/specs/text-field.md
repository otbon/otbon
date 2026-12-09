# TextField

- 상태: 초안
- 묶음: 입력
- 토큰: `tokens/component/input.tokens.json`

한 줄 글자 입력. 이름, 이메일, 비밀번호, 숫자처럼 짧은 값을 받는다. 여러 줄은 [TextArea](text-area.md), 정해진 값 중 고르기는 [Select](select.md).

## 구조

```
라벨 *                          ← label (필수), 필수 표시
┌──────────────────────────┐
│ [iconStart] 값·placeholder [✕][iconEnd] │  ← 입력창
└──────────────────────────┘
도움말 또는 오류 문구             ← description / errorMessage
```

- **라벨** (필수): 입력창 **위**에 둔다. 입력창 안에 라벨을 넣고 떠오르게 하는 방식(floating label)은 쓰지 않는다.
- **입력창** (필수): 배경, 테두리, 모서리 `input.radius`.
- **iconStart** (선택): 검색 돋보기처럼 입력 종류를 알려 줄 때만.
- **지우기 버튼** (선택, `isClearable`): 값이 있고 포커스가 있을 때만 보이는 IconButton `sm`.
- **iconEnd** (선택): 비밀번호 보기 버튼, 단위("원", "kg") 글자.
- **도움말 / 오류 문구** (선택): 오류가 있으면 도움말 자리를 오류 문구가 대신한다.

## 변형

| variant | 모양 | 쓰는 곳 |
| --- | --- | --- |
| `outline` (기본) | 테두리 | 폼(로그인, 주소, 결제) |
| `search` | 테두리 없이 연한 면(`input.search.bg`), 앞에 돋보기 아이콘, 지우기 버튼 | 검색창. 국내 서비스 대부분이 검색창을 면으로 그린다(docs/research/component-metrics.md 7) |

밑줄만 있는 입력창은 쓰지 않는다. 폼 안에서는 모양을 `outline` 하나로 두어야 어느 화면에서든 입력창을 알아본다. `search`는 포커스되면 바탕이 `input.search.bg-focus`로 바뀌고 테두리가 생긴다.

## 크기

| size | 높이 (compact / **default** / comfortable) | 글자 | 쓰는 곳 |
| --- | --- | --- | --- |
| `md` | 36 / **40** / 44 | `input.value-type` 16px | 기본, 웹 |
| `lg` | 44 / **48** / 52 | `input.value-type` 16px | 모바일 폼 |

- 모서리: `md`는 `input.size.md.radius`(= `radius.control`), `lg`는 `input.size.lg.radius`(= `radius.control-lg`).
- 입력 글자는 언제나 16px 이상이다. iOS Safari는 16px보다 작은 입력창에 포커스하면 화면을 확대한다.
- 좌우 여백 `input.padding-x`(md 12), `input.size.lg.padding-x`(lg 16). 라벨-입력창 간격 `input.label.gap`(6), 입력창-도움말 간격 `input.description.gap`(4).
- 테두리는 연한 `border.default`다. 라벨이 입력창을 알려 주므로 테두리 대비 3:1은 요구하지 않는다. 마우스를 올리면 `border.strong`(3:1)으로 진해진다(실측: `docs/research/component-metrics.md` 10절).

## 상태

| 상태 | 테두리 | 배경 | 그 밖 |
| --- | --- | --- | --- |
| 기본 | `input.default.border` | `input.default.bg` | |
| hover | `border-hover` | | 포인터 기기만. 포커스 중에는 바뀌지 않는다 |
| focus | `border-focus`, 안쪽으로 2px | search는 `search.bg-focus` | 포커스 링 대신 테두리가 굵어진다(마우스로 눌러도 보인다). 안쪽 실제 입력 요소는 링을 그리지 않는다 |
| invalid + focus | `border-error`, 안쪽으로 2px | | |
| invalid | `border-error` | | 오류 문구 + 아이콘 `WarningCircle` |
| disabled | `input.disabled.border` | `input.disabled.bg` | 글자 `input.disabled.fg` |
| readOnly | `input.disabled.border` | `bg.surface` | 글자는 그대로, 복사 가능 |

- 오류를 빨간 테두리로만 알리지 않는다. 오류 문구가 반드시 같이 나온다.
- 테두리가 1px → 2px로 바뀔 때 크기와 내용이 밀리지 않게, 1px 테두리 안쪽에 1px 선을 하나 더 그린다(웹 `outline` + 음수 `outline-offset`).

## 동작

- **검증 시점**: 입력 중에는 오류를 띄우지 않는다. 포커스를 벗어날 때(blur)와 제출할 때 검사한다. 오류가 난 뒤에는 입력할 때마다 다시 검사해, 고치는 즉시 오류가 사라진다.
- **필수**: 라벨 뒤에 `*`(`fg.danger`)와 스크린리더용 "필수". 대부분이 필수인 폼에서는 반대로 선택 항목에만 "(선택)"을 붙인다.
- **키보드 종류**: `type`(email, tel, number, url, password, search)에 맞는 모바일 키보드와 자동 완성(`autoComplete`)을 켠다.
- **비밀번호**: iconEnd에 보기·숨기기 IconButton(`Eye`/`EyeSlash`).
- **글자 수 제한**: `maxLength`가 있으면 도움말 오른쪽에 "12/20".

## 접근성

- 역할: 글자 입력(textbox). 라벨이 입력창 이름이 된다.
- 도움말·오류 문구는 입력창 설명으로 연결된다(웹 `aria-describedby`).
- 오류 상태는 "잘못된 값"으로 읽힌다(`aria-invalid`). 제출할 때 오류가 있으면 첫 오류 입력창으로 포커스를 옮긴다(폼 패턴).
- placeholder는 라벨 대신 쓰지 않는다. 예시 값("example@mail.com")에만 쓴다.

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 입력창 | `input.default.*`, `input.disabled.*`, `input.radius`, `input.padding-x`, `input.size.{size}.height` |
| 라벨 | `input.label.type`, `.fg`, `.gap` |
| 입력 글자 | `input.value-type` |
| 도움말·오류 | `input.description.type`, `.fg`, `.fg-error` |
| 아이콘 | `input.icon` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `label` | string | (필수) | 눈에 보이는 라벨을 숨겨야 하면 `accessibilityLabel` | 모두 |
| `value`, `defaultValue`, `onChange` | string | | | 모두 |
| `placeholder` | string | | 예시 값만 | 모두 |
| `description` | string | | 도움말 | 모두 |
| `errorMessage` | string | | 있으면 invalid | 모두 |
| `isInvalid`, `isRequired`, `isDisabled`, `isReadOnly` | boolean | `false` | | 모두 |
| `isClearable` | boolean | `false` | 지우기 버튼 | 모두 |
| `variant` | `'outline' \| 'search'` | `'outline'` | | 모두 |
| `type` | `'text' \| 'email' \| 'password' \| 'tel' \| 'number' \| 'url' \| 'search'` | `'text'` | | 모두 |
| `size` | `'md' \| 'lg'` | `'md'` | | 모두 |
| `iconStart`, `iconEnd` | 아이콘·글자 | | | 모두 |
| `maxLength` | number | | 글자 수 표시 | 모두 |
| `autoComplete` | string | | 웹 `autocomplete`, RN `autoComplete`, Flutter `autofillHints` | 모두 |
| `onBlur`, `onFocus`, `onSubmit` | | | `onSubmit`: 키보드의 완료·이동 | 모두 |
| `name` | string | | 폼 전송 | 웹 |

## 플랫폼별 구현

- **웹**: React Aria `TextField` + `Label` + `Input` + `Text slot="description"` + `FieldError`.
- **React Native**: `TextInput`. 라벨은 `Text` + `accessibilityLabelledBy`(Android)·`accessibilityLabel`. `keyboardType`·`textContentType`·`autoComplete`를 `type`에서 정한다.
- **Flutter**: `TextField` + 직접 그린 라벨(`InputDecoration`의 floating label은 끔). `keyboardType`, `autofillHints`, `obscureText`.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 라벨은 언제나 보이게. 오류 문구는 "무엇이 + 어떻게"("이메일 형식이 아니에요. @를 포함해 입력해 주세요").
- 하지 말 것: placeholder를 라벨로 쓰기, 입력 도중 오류 띄우기, 붙여넣기 막기.

## 남은 질문

- (정함) 라벨은 `label-md` 14px medium, 도움말은 `body-xs` 13px, 입력 글자는 `input.value-type` 16px. 처음엔 Seed를 따라 라벨 16·도움말 14였다가 토스(라벨 13·도움말 13) 쪽으로 옮겼다(실측 10·17절).
