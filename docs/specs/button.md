# Button

- 상태: 초안
- 묶음: 행동
- 토큰: `tokens/component/button.tokens.json`

글자가 있는 버튼. 화면에서 무언가를 **실행**한다(저장, 결제, 다음 단계).
다른 화면으로 **이동**만 한다면 [TextButton](text-button.md)(링크)을, 글자 없이 아이콘만 있다면 [IconButton](icon-button.md)을 쓴다.

## 구조

```
┌──────────────────────────────┐
│ [iconStart]  라벨  [iconEnd]  │   ← 컨테이너(배경·테두리·모서리)
└──────────────────────────────┘
        처리 중: [스피너] (라벨은 자리만 유지)
```

- **컨테이너** (필수): 배경, 테두리(outline만), 모서리 `button.radius`.
- **라벨** (필수): 한 줄. 아이콘만 있는 버튼은 IconButton.
- **iconStart / iconEnd** (선택): 둘 중 하나만 쓴다. 뜻을 보태는 경우에만(예: 끝에 `ArrowRight`로 '다음').
- **스피너** (처리 중일 때): 컨테이너 가운데. 색은 라벨 색과 같다.

## 변형

| variant | 언제 쓰나 | 모양 |
| --- | --- | --- |
| `primary` | 화면(또는 카드·다이얼로그)의 가장 중요한 행동 **하나** | 브랜드 색 배경 |
| `secondary` | primary 옆의 보조 행동, 또는 primary가 너무 강한 곳 | 연한 브랜드 색 배경 |
| `outline` | 중립적인 행동(취소, 필터) | 바탕색 + 회색 테두리 |
| `ghost` | 목록·툴바처럼 버튼이 많이 모이는 곳 | 배경 없음, hover·pressed에만 배경 |
| `neutral` | 브랜드 색이 없는 보조 행동(확인 창의 '취소' 등, 토스 방식) | 회색 면(`bg.subtle`) + 기본 글자 |
| `danger` | 되돌릴 수 없는 행동(삭제, 탈퇴). 확인 다이얼로그 안에서 주로 | 빨간 배경 |

- 한 영역에 `primary`는 하나만.
- 버튼 두 개를 나란히 둘 때: 오른쪽(또는 아래)이 주 행동. 모바일 하단 고정 버튼은 `isFullWidth`.

## 크기

높이는 밀도에 따라 달라진다(compact / **default** / comfortable).

| size | 높이 | 좌우 여백 | 글자 | 모서리(rounded) | 아이콘 | 아이콘-글자 간격 | 쓰는 곳 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `sm` | 28 / **32** / 36 | 12 | `body-xs` 13px | 10 | 16 | 4 | 표·카드 안의 작은 행동 |
| `md` | 36 / **40** / 44 | 16 | `label-md` 14px | 10 | 20 | 4 | 기본 |
| `lg` | 44 / **48** / 52 | 20 | `label-xl` 16px | 14 | 20 | 8 | 폼 제출, 모바일 주요 행동 |
| `xl` | 52 / **56** / 60 | 24 | `label-2xl` 17px | 16 | 24 | 8 | 모바일 하단 고정 버튼 |

- 글자 굵기는 크기와 관계없이 `button.font-weight`(semibold 600).
- 모서리는 높이에 따라 커진다: sm·md는 `radius.control`, lg는 `radius.control-lg`, xl은 `radius.control-xl`(ADR-0009). 글자·모서리는 토스 TDS 크기 체계에 맞췄다(component-metrics 17절). 숫자는 테마의 모양(sharp·rounded·pill)에 따라 바뀐다.
- 너비: 기본은 내용에 맞춤. `isFullWidth`면 부모 너비를 채운다.
- 32px 이하 버튼도 터치 영역은 44×44로 넓힌다(README '크기와 터치').

## 상태

| 상태 | primary | secondary | outline | ghost | danger |
| --- | --- | --- | --- | --- | --- |
| 기본 | `bg.accent` | `bg.accent-subtle` | `bg.surface` + `border.default` | 투명 | `bg.danger` |
| hover | `bg.accent-hover` | 기본 + `color.state.hover` | 기본 + `color.state.hover` | `color.state.hover` | 기본 + `color.state.hover` |
| pressed | `bg.accent-pressed` | 기본 + `color.state.pressed` | 기본 + `color.state.pressed` | `color.state.pressed` | 기본 + `color.state.pressed` |
| focus | 바깥 2px 링 (모든 변형) | | | | |
| disabled | `bg.subtle` + `fg.disabled` | `bg.subtle` + `fg.disabled` | 배경 없음, `border.subtle` + `fg.disabled` | 배경 없음, `fg.disabled` | `bg.subtle` + `fg.disabled` |
| pending | 기본 색 그대로. 라벨은 투명하게 자리만 두고 스피너를 겹친다 | | | | |

- 처리 중(pending)은 비활성과 다르다: 포커스를 유지하고, 스크린리더가 "처리 중"을 읽고, 누름만 막는다. 두 번 누르는 것을 막는 용도로 쓴다.
- 처리 중일 때 버튼 너비가 바뀌지 않는다.

## 동작

- **누르기**: 손을 뗄 때 실행한다(누른 채 밖으로 빼면 취소). 키보드는 `Enter`·`Space`.
- **처리 중**: 비동기 행동은 `isPending`을 켠다. 0.3초 안에 끝나면 스피너가 깜빡이지 않도록 스피너는 300ms 뒤부터 보인다(자리는 처음부터 잡는다).
- **글자가 길 때**: 줄바꿈하지 않는다. 너비가 고정된 곳에서 넘치면 말줄임(…)하고, 전체 라벨은 `accessibilityLabel`로 남는다. 라벨은 짧게 쓰는 것이 먼저다.
- **폼 안에서**(웹): 기본 `type="button"`. 제출 버튼만 `type="submit"`.

## 접근성

- 역할: 버튼(`button`).
- 이름: 라벨 글자. 아이콘은 장식이라 읽지 않는다.
- 키보드: `Tab`으로 포커스, `Enter`·`Space`로 실행. 비활성 버튼은 `Tab` 순서에서 빠지고, 처리 중 버튼은 남는다.
- 스크린리더 상태: 비활성("사용 불가"), 처리 중("처리 중"·busy).
- 대비: 브랜드 색 위 글자는 테마가 정한 기준을 따른다(ADR-0008). 나머지는 WCAG AA.

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 배경·글자·테두리 | `button.{variant}.bg`, `.fg`, `.border` (outline), primary만 `-hover`·`-pressed`. 그 밖의 hover·pressed는 `color.state.*` 층 |
| 비활성 | `button.disabled.bg`, `button.disabled.fg` |
| 높이·여백·글자 | `button.size.{size}.height`, `.padding-x`, `.type`, `.gap`, `.icon` |
| 글자 굵기 | `button.font-weight` |
| 모서리 | `button.size.{size}.radius` (sm·md `radius.control`, lg `radius.control-lg`, xl `radius.control-xl`) |
| 포커스 링 | `focus-ring.width`, `focus-ring.offset`, `color.border.focus` |
| 움직임 | 색 바뀜 `motion.duration.fast` + `motion.easing.standard` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'outline' \| 'ghost' \| 'danger' \| 'neutral'` | `'primary'` | | 모두 |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | | 모두 |
| `children` / `label` | 글자 | | React는 `children`, Flutter는 `label: String` | 모두 |
| `iconStart`, `iconEnd` | 아이콘 | | Phosphor 아이콘 컴포넌트 | 모두 |
| `isFullWidth` | boolean | `false` | | 모두 |
| `isDisabled` | boolean | `false` | | 모두 |
| `isPending` | boolean | `false` | | 모두 |
| `onPress` | `() => void` | | | 모두 |
| `accessibilityLabel` | string | 라벨 | 라벨만으로 뜻이 부족할 때 | 모두 |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | | 웹 |
| `href` | string | | 주면 버튼 모양의 링크(`<a>`). 화면을 옮기는 행동이면 버튼 대신 이걸 쓴다. 링크에는 `isDisabled`·`isPending`을 두지 않는다 | 웹 |
| `isExternal` | boolean | `false` | `href`와 함께. 새 창으로 열고 "(새 창에서 열림)"을 스크린리더에만 읽힌다 | 웹 |

## 플랫폼별 구현

- **웹**: React Aria `Button` 위에 CSS Modules. 상태는 `[data-hovered]`, `[data-pressed]`, `[data-focus-visible]`, `[data-disabled]`, `[data-pending]`로 그린다. 처리 중 스피너는 React Aria `ProgressBar`(접근성 트리에 남도록 `display: none` 대신 `opacity: 0`).
- **React Native**: `Pressable` + `accessibilityRole="button"`, `accessibilityState={{ disabled, busy }}`. hover는 웹·포인터 기기에서만. 작은 버튼은 `hitSlop`으로 44×44.
- **Flutter**: `FocusableActionDetector` + `GestureDetector`(또는 `InkWell`의 물결을 끈 형태) + `Semantics(button: true, enabled:, label:)`. Material `ElevatedButton`을 감싸지 않는다(테마가 섞인다).

## 해야 할 것 / 하지 말 것

- 해야 할 것: 라벨은 행동을 나타내는 짧은 말("저장", "결제", "다음"). 위험한 행동은 `danger` + 확인 다이얼로그.
- 해야 할 것: 비동기 행동은 `isPending`으로 두 번 실행을 막는다.
- 하지 말 것: 한 영역에 `primary` 두 개.
- 하지 말 것: 버튼을 비활성으로 두고 이유를 숨기기. 폼이 덜 채워졌다면 누를 수 있게 두고, 눌렀을 때 무엇이 빠졌는지 알려 주는 편이 낫다.
- 하지 말 것: 링크(이동)를 Button으로 만들기, 라벨에 "~하기" 붙이기, 뜻을 보태지 않는 아이콘 넣기.

## 남은 질문
