# IconButton

- 상태: 초안
- 묶음: 행동
- 토큰: `tokens/component/icon-button.tokens.json` (크기), 색은 `button.{variant}.*`

아이콘 하나만 있는 버튼. 닫기, 더 보기(⋯), 뒤로 가기, 좋아요처럼 **누구나 아는 아이콘**일 때만 쓴다.
뜻이 바로 통하지 않으면 글자가 있는 [Button](button.md)을 쓴다.

## 구조

```
┌──────┐
│  ✕   │   ← 정사각형 컨테이너 + 아이콘 하나
└──────┘
```

- **컨테이너** (필수): 정사각형. 모서리 `icon-button.radius`(Button과 같은 `radius.control`).
- **아이콘** (필수): 하나.
- **배지 자리** (선택, 2차): 알림 개수 점. Badge 스펙에서 정한다.

## 변형

Button과 같은 `primary` · `secondary` · `outline` · `ghost` · `danger`. 색 토큰도 `button.{variant}`를 그대로 쓴다.

- **기본값은 `ghost`**다(Button은 `primary`). 아이콘 버튼은 상단 바·카드 모서리·목록처럼 다른 요소 사이에 놓이는 경우가 대부분이기 때문이다.
- 떠 있는 주 행동(글쓰기 +)은 2차 컴포넌트 FAB를 쓴다.

## 크기

| size | 상자 (compact / **default** / comfortable) | 아이콘 | 쓰는 곳 |
| --- | --- | --- | --- |
| `sm` | 28 / **32** / 36 | 16 | 입력창 안(지우기 ✕), 칩 안 |
| `md` | 36 / **40** / 44 | 20 | 기본, 카드·목록 |
| `lg` | 44 / **48** / 52 | 24 | 모바일 상단 바 |
| `xl` | 52 / **56** / 60 | 24 | 큰 툴바 |

- 같은 줄의 Button과 같은 `size`를 쓰면 높이가 맞는다.
- 터치 영역은 언제나 44×44 이상(README '크기와 터치').

## 상태

Button과 같다. 추가로 켜고 끄는 아이콘(좋아요, 북마크)은 **선택 상태**를 가진다:

- `isSelected`가 참이면 채운 아이콘(Phosphor `weight="fill"`)과 `fg.accent` 색을 쓴다(ghost 기준).
- 선택 상태를 색으로만 구분하지 않는다. 아이콘 모양(빈 것 ↔ 채운 것)도 바뀐다.

## 동작

- 누르기·키보드·처리 중은 Button과 같다. 처리 중에는 아이콘 자리에 스피너.
- **툴팁**: 웹에서 마우스를 올리면 `accessibilityLabel`을 Tooltip으로 보여 준다(0.5초 뒤). 모바일은 길게 누르면 보여 준다.

## 접근성

- 역할: 버튼. 켜고 끄는 버튼은 토글 버튼(웹 `aria-pressed`, RN `accessibilityState.selected`, Flutter `Semantics(toggled:)`).
- 이름: **`accessibilityLabel` 필수.** 없으면 개발 환경에서 경고를 띄운다. 아이콘 이름이 아니라 행동을 쓴다("X" 아님 → "닫기").
- 키보드·상태: Button과 같다.

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 색 | `button.{variant}.*`, `button.disabled.*`, 선택됨 `color.fg.accent` |
| 크기 | `icon-button.size.{size}.box`, `.icon` |
| 모서리 | `icon-button.radius` |
| 포커스 링 | `focus-ring.*`, `color.border.focus` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `icon` | 아이콘 | (필수) | | 모두 |
| `selectedIcon` | 아이콘 | `icon` | 켠 상태의 아이콘(보통 채운 아이콘). 웹은 아이콘을 요소로 받으므로 따로 준다 | 모두 |
| `accessibilityLabel` | string | (필수) | 행동 이름 | 모두 |
| `variant` | Button과 같음 | `'ghost'` | | 모두 |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | | 모두 |
| `isSelected` | boolean | | 주면 토글 버튼이 된다 | 모두 |
| `href` | string | | 주면 아이콘 링크(`<a>`). 머리글의 검색·지도·찜처럼 화면을 옮기는 아이콘. 토글과 함께 쓰지 않는다 | 웹 |
| `isExternal` | boolean | `false` | `href`와 함께. 새 창으로 열고 읽는 이름 끝에 "(새 창에서 열림)"을 더한다 | 웹 |
| `onChange` | `(isSelected: boolean) => void` | | 토글 버튼일 때 | 모두 |
| `isDisabled`, `isPending`, `onPress` | | | Button과 같음 | 모두 |

## 플랫폼별 구현

- **웹**: 일반은 React Aria `Button`, 토글은 `ToggleButton`(토글에는 처리 중 상태가 없다). 툴팁은 React Aria `TooltipTrigger`(Tooltip 구현 때 붙인다).
- **React Native**: Button과 같은 `Pressable`. 토글이면 `accessibilityState={{ selected }}`.
- **Flutter**: Button과 같은 구성. Material `IconButton`을 감싸지 않는다.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 닫기 ✕, 뒤로 ←, 더 보기 ⋯, 검색 🔍처럼 널리 쓰는 아이콘만.
- 해야 할 것: 같은 줄의 아이콘 버튼들은 같은 크기·같은 변형.
- 하지 말 것: 아이콘만으로 뜻을 짐작하게 하기(예: 낯선 아이콘 하나로 '내보내기'). 그럴 땐 Button.
- 하지 말 것: 상자 없이 아이콘만 작게 두고 터치 영역을 좁게 남기기.

## 남은 질문

- 원형(완전히 둥근) 아이콘 버튼이 필요한지. 지금은 테마의 모서리(`radius.control`)를 따른다. pill 테마에서는 원형이 된다.
