# Menu

- 상태: 초안
- 묶음: 겹침
- 토큰: `tokens/component/overlay.tokens.json` (`menu.*`)

버튼을 누르면 열리는 **행동 목록**(⋯ 더 보기 → 수정 / 공유 / 삭제). 계획서의 Menu/Dropdown이다.
값을 고르는 것은 [Select](select.md)다(목록 모양 토큰 `menu.*`는 Select도 같이 쓴다).

## 구조

```
         [⋯]
   ┌────────────────┐
   │ ✎  수정          │   ← 항목: 아이콘(선택) + 글자 + 단축키·끝 글자(선택)
   │ ↗  공유          │
   │ ─────────────── │   ← 구분선(묶음 사이)
   │ 🗑  삭제          │   ← danger 항목은 맨 아래, 빨간 글자
   └────────────────┘
```

- 묶음 제목(선택): `label-sm`, `menu.color.section`.
- 체크 항목(선택): 보기 방식 고르기처럼 켜고 끄는 항목은 끝에 ✓(`item-check`).

## 크기

너비 200~320(`min-width`·`max-width`), 최대 높이 400(넘으면 스크롤), 모서리 `menu.radius`(16), 안쪽 여백 `menu.padding`(사방 8), 그림자 `elevation.2`, 테두리 `menu.color.border`(`border.subtle`, 다크 모드 구분용).
항목 높이 `menu.item-height`(= `size.control.lg`, 48), 메뉴 가장자리에서 글자까지 `item-padding-x`(16), hover 면 모서리 `item-radius`(8), 아이콘-글자 간격 `item-gap`, 글자 `body-md`. 실측 component-metrics 14절(Montage 48·16·400, Seed 위아래 8·좌우 16).

## 상태

| 상태 | 모양 |
| --- | --- |
| hover·키보드 포커스 | `color.state.hover` 층 (포커스 링 대신 면. 방향키로 옮겨 다니는 목록이기 때문). 면은 메뉴 가장자리에서 `menu.padding`만큼 떨어지고, 모서리는 메뉴 모서리 − `menu.padding`(바깥 모서리 규칙) |
| pressed | `color.state.pressed` 층 |
| danger | 글자·아이콘 `item-fg-danger` |
| disabled | `item-fg-disabled` |

## 동작

- 여는 버튼 바로 아래(시작 쪽 맞춤), 자리가 없으면 위. 앱과 600px 미만 웹에서는 **BottomSheet**로 연다(Select와 같은 규칙).
- 항목을 고르면 닫힌다. 바깥을 누르거나 `Esc`로 닫는다. 닫히면 여는 버튼으로 포커스가 돌아간다.
- 키보드: `↑↓` 이동, 글자를 치면 그 글자로 시작하는 항목으로, `Enter`·`Space` 실행. `Home`/`End`.
- `danger` 항목은 바로 실행하지 않고 Dialog로 확인한다.
- 하위 메뉴는 2차.

## 접근성

- 여는 버튼은 메뉴가 있음을 알린다(`aria-haspopup`, 열림 상태). 메뉴는 `menu`, 항목은 `menuitem`(체크 항목은 `menuitemcheckbox`).

## 쓰는 토큰

`menu.*`, 구분선은 `divider.*`.

## props

MenuTrigger 안에 여는 버튼과 Menu를 둔다.

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `trigger` | 요소 | | 여는 버튼 | 모두 |
| `label` | string | | 메뉴 이름(스크린리더). 좁은 화면 시트 제목이 없을 때도 쓴다 | 모두 |
| `title` | string | | 좁은 화면 시트의 머리 제목 | 웹 |
| `sheetBelow` | number | 600 | 이보다 좁으면 BottomSheet | 웹 |
| `items` | `{ id, label, icon?, end?, isDanger?, isDisabled? }[]` | | 묶음은 `{ id, title?, items }` | 모두 |
| `onAction` | `(id) => void` | | | 모두 |
| `selectionMode` | `'none' \| 'single' \| 'multiple'` | `'none'` | 체크 항목 | 모두 |
| `selectedKeys`, `onSelectionChange` | | | | 모두 |
| `placement` | `'bottom start' \| 'bottom end' \| …` | `'bottom start'` | | 웹 |

## 플랫폼별 구현

- **웹**: React Aria `MenuTrigger` + `Popover` + `Menu` + `MenuItem` + `MenuSection` + `Separator`.
- **RN**: otbon BottomSheet + 항목 목록. iOS·Android의 기본 메뉴(`UIMenu`, 길게 눌러 미리보기)는 2차에서 검토.
- **Flutter**: 같은 구성(BottomSheet). `PopupMenuButton`은 쓰지 않는다.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 자주 쓰는 순서, 위험한 행동은 맨 아래 따로 묶음.
- 하지 말 것: 항목 1개짜리 메뉴(→ 버튼), 화면의 주 행동을 메뉴 안에 숨기기, 8개 넘는 항목.
