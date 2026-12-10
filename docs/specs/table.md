# Table

- 상태: 초안
- 묶음: 표시
- 토큰: `tokens/component/display.tokens.json` (`table.*`)

여러 줄을 같은 열로 견주어 보는 표(주문 내역, 정산 내역, 관리 화면 목록). 줄마다 한두 값만 있으면 [ListItem](list-item.md)이 낫다.

## 구조

```
┌──────────────────────────────────────────┐
│ ☐  상품            상태        ⌄ 금액     │ ← 머리: label-md 600, fg.secondary, 높이 44
├──────────────────────────────────────────┤
│ ☐  구스 이불 세트    배송 중     129,000원 │ ← 칸: body-md, 위아래 16
│ ☐  메모리폼 베개     배송 완료    39,000원 │   줄 사이 1px border.subtle
└──────────────────────────────────────────┘   바깥 1px border.default, 반지름 control-lg
```

- 숫자·금액 열은 오른쪽 맞춤(`align="end"`)에 고정폭 숫자.
- 정렬은 표가 하지 않는다. 머리를 누르면 `onSortChange`만 부르고, 쓰는 쪽이 정렬한 `rows`를 다시 넘긴다.
- 자리보다 넓으면 표 안에서 가로로 스크롤한다. 웹은 폭을 정하지 않은 열도 120 아래로 줄지 않는다. 앱(RN·Flutter)은 열마다 폭(기본 120)이 정해져 있고, 자리가 남으면 첫 열이 나머지를 갖는다.
- 고르기(`selectionMode="multiple"`)를 켜면 줄 앞에 체크박스, 머리에 '모두 고르기'(일부만 골랐으면 섞임 표시). 고른 줄은 `bg.selected`.

## 크기

| 머리 높이 | 머리 위아래 | 칸 위아래 | 좌우 | 반지름 | 정렬 아이콘 |
| --- | --- | --- | --- | --- | --- |
| 44 | 8 | 16 | 20 | `control-lg`(12) | 16 |

원티드 Montage Table의 머리 8/20·최소 44, 칸 16/20, 1px 테두리 r12를 따랐다. 토스는 표 대신 키-값 줄(`TableRow`)만 있다.

## 접근성

- 웹: React Aria `Table`(grid). 줄 이름이 되는 열은 `isRowHeader`(없으면 첫 열). 정렬 머리는 `aria-sort`. 화살표 키로 칸을 옮긴다.
- RN: `role="table"`·`row`·`columnheader`·`cell`. 정렬 머리는 "금액, 오름차순" 버튼.
- Flutter: 머리는 `header`, 정렬 머리는 버튼, 체크박스는 checked/mixed.

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 틀 | `table.radius`, `.color.bg`, `.color.border`, `.color.divider` |
| 머리 | `table.head-height`, `.head-padding-y`, `.head-type`, `.color.head`, `.sort-icon` |
| 칸 | `table.padding-x`, `.cell-padding-y`, `.cell-type`, `.color.cell` |
| 고른 줄 | `table.color.row-selected` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `label` | string | | 표 이름(스크린리더) | 모두 |
| `columns` | `{ key, label, align?, width?, isSortable?, render?, isRowHeader? }[]` | | Flutter는 `OtbonTableColumn`(`cell`: 글자를 돌려주는 함수), 앱의 `width`는 숫자 | 모두 |
| `rows` | `{ id, … }[]` | | Flutter는 아무 타입 + `rowId` | 모두 |
| `sort` / `onSortChange` | `{ column, direction }` | | | 모두 |
| `selectionMode` | `'none' \| 'multiple'` | `none` | | 모두 |
| `selectedKeys` / `onSelectionChange` | string[] | | Flutter는 `Set<String>` | 모두 |
| `onRowAction` | `(id) => void` | | 줄을 눌러 들어가기 | 모두 |
| `emptyState` | ReactNode / string | | 줄이 없을 때 | 모두 |

## 해야 할 것 / 하지 말 것

- 해야 할 것: 열은 다섯 개 안팎. 휴대폰 화면에서는 꼭 견줘야 할 열만.
- 하지 말 것: 칸 안에 버튼을 여러 개 넣지 않는다(줄 하나에 행동 하나, `onRowAction`).
