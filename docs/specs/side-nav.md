# SideNav

- 상태: 초안
- 묶음: 탐색
- 플랫폼: 웹만 (앱은 [TabBar](tab-bar.md)·[Drawer](drawer.md))
- 토큰: `tokens/component/navigation.tokens.json` (`side-nav.*`)

넓은 화면 왼쪽에 늘 떠 있는 메뉴(관리 화면, 문서 사이트, 개발자센터).

## 구조

```
  홈                         ← 항목 36, 좌우 12, 반지름 control, body-sm
  통계
                             ← 묶음 사이 16
  결제                       ← 묶음 제목 label-sm, fg.tertiary
  결제 연동하기          ⌃    ← 펼치는 묶음(아래 항목이 있으면)
     결제 흐름               ← 지금 쪽: bg.selected, fg.default, 600
     어드민 설정              들여쓰기 28
  설정
```

- 폭 240, 좌우 8. 항목 사이 2.
- 지금 쪽이 들어 있는 묶음은 처음부터 펼쳐 둔다. 한 단계 아래까지만.
- 링크(`href`)로 옮기거나, `onNavigate`로 앱 안에서 옮긴다.

## 크기

| 폭 | 항목 | 좌우 | 반지름 | 들여쓰기 | 아이콘 | 펼침 화살표 |
| --- | --- | --- | --- | --- | --- | --- |
| 240 | 36 | 12 | `control`(8) | 28 | 20 | 16 |

토스페이먼츠 개발자센터 사이드바(폭 236, 항목 34·r10·14/500, 지금 쪽 600 + 옅은 남색 면, 들여쓰기 28)를 재서 옷본 단위로 맞췄다.

## 접근성

- `nav`(이름 기본 '메뉴') 안의 목록. 지금 쪽 링크에 `aria-current="page"`.
- 묶음 버튼은 `aria-expanded`.

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 틀 | `side-nav.width`, `.padding-x`, `.section-gap` |
| 항목 | `side-nav.item-height`, `.item-padding-x`, `.item-radius`, `.item-gap`, `.indent`, `.type` |
| 색 | `side-nav.color.fg`, `.fg-current`, `.bg-current`, `.section`, `.icon` |

## props

| 이름 | 타입 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `sections` | `{ id, title?, items: { id, label, href?, icon?, items? }[] }[]` | | |
| `currentId` | string | | 지금 쪽 |
| `onNavigate` | `(id) => void` | | 링크 대신 |
| `label` | string | `'메뉴'` | |

## 해야 할 것 / 하지 말 것

- 해야 할 것: 아이콘은 맨 위 단계에만, 넣으면 그 단계 모두에.
- 하지 말 것: 세 단계 이상 들여 쓰지 않는다. 쪽 안의 목차는 SideNav가 아니다.
