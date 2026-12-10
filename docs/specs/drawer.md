# Drawer

- 상태: 초안
- 묶음: 겹침
- 토큰: `tokens/component/overlay.tokens.json` (`drawer.*`)

화면 옆에서 밀려 나오는 판(전체 메뉴, 넓은 화면의 필터·편집). 아래에서 올라오면 [BottomSheet](bottom-sheet.md), 화면 가운데 질문은 [Dialog](dialog.md). 앱에서는 탭 바가 먼저라 드물게 쓴다.

## 구조

```
┌───────────────┐░░░░░░░░
│ 전체 메뉴    ✕ │░░ 바깥은 어둡게(bg.overlay), 누르면 닫힌다
│               │░░
│  (내용, 스크롤) │░░
│               │░░
│ [  로그아웃  ] │░░  ← footer(선택)
└───────────────┘░░
```

- `placement`: `start`(왼쪽, 메뉴·탐색) 또는 `end`(오른쪽, 필터·상세).
- 머리 56(TopBar와 같음): 제목 + 닫기 ✕(기본 보임). 내용만 스크롤된다.

## 크기

| size | 폭 | 쓰는 곳 |
| --- | --- | --- |
| `md` | 320, 화면의 85%까지 | 메뉴, 앱 |
| `lg` | 480, 화면의 85%까지 | 넓은 웹의 필터·편집(Seed small 480) |

좌우 여백 20(BottomSheet와 같음), 제목 `title-md`(18 bold), 면 `surface-raised` + `elevation.3`. 기기 안전 영역만큼 위아래를 비운다.

## 동작

- 열고 닫을 때 옆에서 미끄러진다(`duration.normal`). 동작 줄이기면 바로.
- 바깥 누르기, Esc, 뒤로 가기로 닫힌다(`isDismissable={false}`면 ✕·버튼으로만).
- 포커스는 판 안에 갇히고, 닫히면 연 버튼으로 돌아온다(웹).

## 접근성

- `dialog`(모달), 이름은 제목(없으면 `accessibilityLabel`).

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 판 | `drawer.width`, `.width-wide`, `.padding-x`, `.header-height`, `.elevation`, `.color.bg` |
| 바깥 | `drawer.color.overlay`, `.duration` |
| 제목 | `drawer.title-type`, `.color.title` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `isOpen` / `onOpenChange` | boolean | | Flutter는 `showOtbonDrawer`(닫히면 끝나는 Future) | 웹·RN |
| `title` / `accessibilityLabel` | string | | 하나는 필수 | 모두 |
| `placement` | `'start' \| 'end'` | `start` | | 모두 |
| `size` | `'md' \| 'lg'` | `md` | | 모두 |
| `footer` | ReactNode | | | 모두 |
| `showClose` | boolean | true | | 모두 |
| `isDismissable` | boolean | true | | 모두 |

## 해야 할 것 / 하지 말 것

- 해야 할 것: 앱의 주요 이동은 [TabBar](tab-bar.md)에. Drawer에는 자주 안 가는 곳만.
- 하지 말 것: 한 화면에 Drawer와 BottomSheet를 함께 띄우지 않는다.
