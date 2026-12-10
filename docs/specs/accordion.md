# Accordion

- 상태: 초안
- 묶음: 표시
- 토큰: `tokens/component/display.tokens.json` (`accordion.*`)

제목을 누르면 내용이 펼쳐지는 목록(자주 묻는 질문, 약관 조항, 접어 둘 상세 정보). 내용이 짧고 늘 보여야 하면 [ListItem](list-item.md), 화면 전체를 바꾸면 [Tabs](tabs.md).

## 구조

```
배송은 얼마나 걸려요?                      ⌃
주문 후 평일 기준 2~3일이 걸려요.
──────────────────────────────────────────
교환이나 반품을 할 수 있나요?               ⌄
받은 날부터 7일 이내                         ← description(선택)
```

- 줄 전체가 버튼. 제목 + 선택으로 작은 설명, 오른쪽 끝 화살표(펼치면 위로 돌아간다).
- 내용은 제목과 같은 왼쪽 선에서 시작한다. 글자면 그대로, 다른 컴포넌트를 넣어도 된다.

## 변형

| variant | 언제 | 모양 |
| --- | --- | --- |
| `inline` | 화면 목록(자주 묻는 질문) | 항목 사이 1px `border.subtle` 줄 |
| `separated` | 카드처럼 떨어진 묶음 | 항목마다 1px `border.default` 테두리, r14, 사이 12 |

## 크기

| 줄 높이 | 여백 | 제목 | 설명 | 내용 | 화살표 |
| --- | --- | --- | --- | --- | --- |
| 최소 56 | 좌우 16, 위아래 16 | `label-xl`(16 medium) | `body-xs`(13) | `body-md`(15) `fg.secondary` | 20 |

## 상태

| 상태 | 모습 |
| --- | --- |
| hover·pressed | 줄 전체에 `color.state.*` |
| focus | 줄 안쪽 2px 링 |
| disabled | 제목·설명·화살표 `fg.disabled`, 누를 수 없다 |

## 동작

- 기본은 하나만 펼친다(다른 것을 펼치면 앞 것이 접힌다). `allowsMultipleExpanded`면 여럿.
- 높이와 화살표가 `accordion.duration`(300ms) 동안 움직인다. 동작 줄이기면 바로.
- 웹은 접힌 내용도 페이지 찾기(Ctrl+F)에 걸리고, 찾으면 펼쳐진다(`hidden="until-found"`).

## 접근성

- 제목 줄: 제목 요소(`h3` 기본, `headingLevel`) 안의 버튼, `aria-expanded`. RN·Flutter는 버튼 + 제목 표시 + 펼침 상태.
- 접힌 내용은 스크린리더가 건너뛴다.

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 줄 | `accordion.padding-x`, `.padding-y`, `.gap`, `.color.divider`, `.color.border`, `.separated-*` |
| 글자 | `accordion.title-type`, `.description-type`, `.content-type`, `.color.title`, `.color.description`, `.color.content` |
| 화살표 | `accordion.icon`, `.color.icon`, `.duration` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `items` | `{ id, title, description?, content, isDisabled? }[]` | | Flutter는 `OtbonAccordionItem` | 모두 |
| `allowsMultipleExpanded` | boolean | false | | 모두 |
| `expandedKeys` / `defaultExpandedKeys` / `onExpandedChange` | string[] | [] | | 모두 |
| `variant` | `'inline' \| 'separated'` | `inline` | | 모두 |
| `headingLevel` | 2~6 | 3 | | 웹 |

## 해야 할 것 / 하지 말 것

- 해야 할 것: 제목은 질문이나 짧은 명사로, 펼치지 않아도 무엇이 들어 있는지 알게.
- 하지 말 것: 꼭 읽어야 하는 내용(가격, 위험 안내)을 접어 두지 않는다.
