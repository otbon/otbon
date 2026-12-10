# SplitButton

- 상태: 초안
- 묶음: 행동
- 토큰: `tokens/component/button.tokens.json` (`split-button.*`, 나머지는 `button.*`)

기본 행동 하나와, 비슷한 다른 행동을 ▾ 메뉴로 묶은 버튼(저장 ▾ 다른 이름으로 저장·임시 저장, 내보내기 ▾ PDF·이미지). 행동이 서로 다르면 [Button](button.md) 여러 개나 [Menu](menu.md).

## 구조

```
[  저장  ][▾]
 기본 행동  다른 행동 메뉴
```

- 두 칸은 2만큼 떨어지고, 붙는 쪽 모서리만 4로 각진다. 바깥 모서리는 [Button](button.md) 크기별 모서리 그대로.
- ▾ 칸은 정사각형(md 40, sm 32). 메뉴는 [Menu](menu.md)와 같다(좁은 화면·앱은 아래 시트).

## 변형·크기

[Button](button.md)의 `primary`·`secondary`·`outline`, 크기 `sm`·`md`·`lg`를 그대로 쓴다.

## 접근성

- 두 칸을 감싼 `group`(이름은 기본 행동 글자). ▾는 `menuLabel`(기본 '다른 행동') 버튼이고 메뉴가 열린다.

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `label` | string | | 기본 행동 | 모두 |
| `onPress` | () => void | | | 모두 |
| `items` | Menu 항목 | | Flutter는 `OtbonMenuEntry` | 모두 |
| `onAction` | (id) => void | | | 모두 |
| `menuLabel` | string | '다른 행동' | | 모두 |
| `variant` | `'primary' \| 'secondary' \| 'outline'` | `primary` | | 모두 |
| `size` | `'sm' \| 'md' \| 'lg'` | `md` | | 모두 |
| `isDisabled` | boolean | false | 두 칸 함께 | 모두 |

## 해야 할 것 / 하지 말 것

- 해야 할 것: 가장 자주 쓰는 행동을 왼쪽 칸에.
- 하지 말 것: 메뉴에 삭제처럼 위험한 행동을 넣지 않는다.
