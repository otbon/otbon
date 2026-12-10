# Popover

- 상태: 초안
- 묶음: 겹침
- 토큰: `tokens/component/overlay.tokens.json` (`popover.*`)

버튼 옆에 뜨는 작은 설명 창(용어 설명, 수수료 안내, 짧은 안내와 행동 하나). 이름만 알려 주면 [Tooltip](tooltip.md), 고르는 목록이면 [Menu](menu.md), 답을 받아야 하면 [Dialog](dialog.md).

## 구조

```
       [수수료 안내]
┌─────────────────────────────┐
│ 송금 수수료                 ✕ │  ← 제목(선택) + 닫기(선택)
│ 한 달에 10번까지 무료예요.     │  ← 설명
│                   자세히 보기 │  ← 행동(선택)
└─────────────────────────────┘
```

- 버튼 아래 8에 뜬다. 아래 자리가 없으면 위로. 화면 양쪽 16 안에 든다.
- 바깥을 누르거나 Esc(앱은 뒤로 가기)로 닫힌다. 닫기 ✕는 선택.

## 크기

| 모서리 | 여백 | 폭 | 제목 | 설명 |
| --- | --- | --- | --- | --- |
| 16 | 16 | 200~320 | `title-sm`(16 bold) | `body-sm`(14) `fg.secondary` |

원티드(r12·16, 여백 12~16, 최대 360)와 Seed(r20, 최소 320)의 사이. 면·테두리·그림자는 [Menu](menu.md)와 같다(`surface-raised`, `border.subtle`, `elevation.2`).

## 동작

- 열릴 때 살짝 커지며 나타난다(0.96 → 1, `duration.fast`). 동작 줄이기면 바로.
- 포커스는 창 안으로 들어가고, 닫히면 버튼으로 돌아온다(웹).

## 접근성

- `dialog`, 이름은 제목(없으면 `label`). 닫기 버튼 이름 '닫기'.
- 웹은 여는 버튼에 펼침 상태(`aria-expanded`). 앱은 창이 화면을 덮는 겹침이라 스크린리더가 창 안만 읽는다.

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 면 | `popover.radius`, `.padding`, `.min-width`, `.max-width`, `.elevation`, `.color.bg`, `.color.border` |
| 위치 | `popover.offset` |
| 글자 | `popover.title-type`, `.description-type`, `.gap`, `.color.title`, `.color.description` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `trigger` | ReactElement | | 여는 버튼. Flutter는 `builder: (context, open)` | 웹·RN |
| `title` | string | | | 모두 |
| `description` | ReactNode / string | | | 모두 |
| `children` | ReactNode | | 자유 내용. Flutter는 `child` | 모두 |
| `actions` | ReactNode | | Flutter는 `List<Widget>` | 모두 |
| `hasCloseButton` | boolean | false | | 모두 |
| `label` | string | | 제목이 없을 때 이름 | 모두 |
| `placement` | `'bottom' \| 'top'` (웹은 `'bottom start'` 등도) | `bottom` | | 모두 |
| `isOpen` / `defaultOpen` / `onOpenChange` | boolean | | Flutter는 `showOtbonPopover`가 닫힐 때 끝나는 Future | 웹·RN |

## 플랫폼별 구현

- 웹: React Aria `DialogTrigger` + `Popover` + `Dialog`.
- React Native: 투명 `Modal` 위에 버튼 위치(`measureInWindow`)를 재서 놓는다.
- Flutter: `PopupRoute`(뒤로 가기·Esc·바깥 누르기가 Dialog와 같다) + `CustomSingleChildLayout`으로 창 크기를 재서 놓는다.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 두세 문장 안에서 끝낸다.
- 하지 말 것: 입력 폼을 넣지 않는다(BottomSheet나 화면). 마우스를 올리면 열리게 하지 않는다(누르면 연다).
