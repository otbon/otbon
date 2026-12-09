# TextButton

- 상태: 초안
- 묶음: 행동
- 토큰: `tokens/component/text-button.tokens.json`

배경·테두리 없이 글자만 있는 버튼 또는 링크. "비밀번호 찾기", "전체 보기", "약관 보기"처럼 **가벼운 행동이나 이동**에 쓴다.
`href`를 주면 **링크**(이동), 주지 않으면 **버튼**(실행)이 된다. 둘은 접근성 역할이 달라 스크린리더가 다르게 읽는다.

## 구조

```
전체 보기 →        ← 라벨 + (선택) iconEnd
‾‾‾‾‾‾‾‾          ← 밑줄: 문장 안 링크는 항상, 따로 놓인 것은 hover·focus에만
```

- **라벨** (필수)
- **iconStart / iconEnd** (선택): 이동이면 끝에 `CaretRight`, 외부 링크면 `ArrowSquareOut`.

## 변형

| variant | 언제 쓰나 | 색 |
| --- | --- | --- |
| `accent` | 기본. 눈에 띄어야 하는 이동·행동 | `fg.accent` |
| `neutral` | 눈에 덜 띄어야 할 때(약관, 로그아웃, "나중에 하기") | `fg.secondary`, hover `fg.default` |

## 크기

| size | 글자 | 쓰는 곳 |
| --- | --- | --- |
| `sm` | `label-sm` 12px | 캡션 옆, 약관 |
| `md` | `label-md` 14px | 기본 |
| (없음) | 주변 글자를 따른다 | 문장 안 링크(`isInline`) |

- 높이와 좌우 여백이 없다. 글자 크기만큼만 차지한다.
- 터치 영역은 44×44로 넓힌다. 다른 TextButton과 붙어 있으면 넓힌 영역이 겹치지 않게 간격을 둔다(최소 `space.sm`).

## 상태

| 상태 | 모양 |
| --- | --- |
| 기본 | 색만. 문장 안 링크(`isInline`)는 밑줄 |
| hover | 밑줄 (`text-button.underline.thickness` 1px, `offset` 2px). neutral은 글자도 `fg.default` |
| pressed | 글자 `opacity.64` |
| focus | 포커스 링(모서리 `radius.4`로 글자 둘레) |
| disabled | `text-button.disabled.fg`, 밑줄 없음. 링크는 비활성으로 두지 않는다(아래 '하지 말 것') |

## 동작

- 버튼이면 Button과 같다(손을 뗄 때 실행, `Enter`·`Space`).
- 링크면 `Enter`로 이동. 웹에서는 보통의 `<a>`처럼 새 탭 열기(⌘·Ctrl+클릭), 주소 미리보기가 된다.
- 외부 링크(`isExternal`)는 새 창으로 열고, 그 사실을 라벨에 알린다("새 창에서 열림").
- 글자가 길면 줄바꿈한다(Button과 다름). 문장 안 링크는 문장과 같이 흐른다.

## 접근성

- 역할: `href`가 있으면 링크(`link`), 없으면 버튼(`button`).
- 이름: 라벨. "여기", "더 보기"만 쓰지 않는다. 무엇을 더 보는지 쓴다("공지 전체 보기").
- 키보드: 링크 `Enter`, 버튼 `Enter`·`Space`.
- 대비: 바탕 위 `fg.accent`는 WCAG AA 4.5:1(ADR-0008, 바탕 위 브랜드 글자 규칙). 문장 안 링크는 색만으로 구분하지 않도록 밑줄을 항상 보인다.

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 글자 색 | `text-button.{variant}.fg`, `neutral.fg-hover`, `disabled.fg` |
| 글자 | `text-button.size.{size}.type` |
| 밑줄 | `text-button.underline.thickness`, `.offset` |
| 포커스 링 | `focus-ring.*`, `color.border.focus` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `children` / `label` | 글자 | | | 모두 |
| `variant` | `'accent' \| 'neutral'` | `'accent'` | | 모두 |
| `size` | `'sm' \| 'md'` | `'md'` | `isInline`이면 무시 | 모두 |
| `href` | string | | 주면 링크 | 모두 |
| `isExternal` | boolean | `false` | 새 창, 외부 아이콘 | 모두 |
| `isInline` | boolean | `false` | 문장 안 링크: 주변 글자 크기, 밑줄 항상 | 모두 |
| `iconStart`, `iconEnd` | 아이콘 | | | 모두 |
| `isDisabled` | boolean | `false` | 버튼일 때만 | 모두 |
| `onPress` | `() => void` | | | 모두 |

## 플랫폼별 구현

- **웹**: 링크는 React Aria `Link`(`<a>`), 버튼은 `Button`. Next.js 등 라우터와는 React Aria `RouterProvider`로 연결한다.
- **React Native**: `Pressable` + `accessibilityRole="link"` 또는 `"button"`. `href`는 Expo Router `Link`나 `Linking.openURL`로 처리. 문장 안 링크는 `Text` 안의 `Text onPress`.
- **Flutter**: `Semantics(link: true)` 또는 `(button: true)`. 문장 안 링크는 `TextSpan` + `TapGestureRecognizer`. `href`는 `url_launcher`·라우터.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 이동은 링크(`href`), 실행은 버튼. 섞지 않는다.
- 해야 할 것: 문장 안 링크는 밑줄을 항상 보인다.
- 하지 말 것: 주요 행동(결제, 저장)을 TextButton으로. Button을 쓴다.
- 하지 말 것: 링크를 비활성으로 두기. 갈 수 없는 곳이면 링크를 빼고 글자로 둔다.
- 하지 말 것: 라벨을 "여기"·"클릭"으로 쓰기.

## 남은 질문

- `neutral` 외에 `danger`(로그아웃·탈퇴 링크)가 필요한지. 지금은 탈퇴 같은 행동을 Button `danger` + 확인 다이얼로그로 처리한다.
