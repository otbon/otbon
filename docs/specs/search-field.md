# SearchField

- 상태: 초안
- 묶음: 입력
- 토큰: `tokens/component/input.tokens.json` (`search-field.*`)

화면 위쪽에 두는 검색어 입력. 돋보기, 지우기, 선택으로 '취소'가 붙는다. 폼 안에서 값을 받는 칸은 [TextField](text-field.md), 목록을 거르는 짧은 칩은 [Tag](tag.md).

## 구조

```
[🔍 검색어를 입력하세요          ⓧ]  취소
 └ 돋보기  └ 입력          └ 지우기   └ 취소(선택)
```

- 돋보기(필수, 꾸밈): 누를 수 없다.
- 지우기: 값이 있을 때만. 누르면 값을 비우고 입력칸으로 포커스를 돌려 바로 다시 칠 수 있다.
- 취소(선택): `onCancel`을 주면 포커스 중이거나 값이 있을 때 칸 오른쪽에 [TextButton](text-button.md) neutral로 나온다. 검색 화면을 닫고 돌아갈 때 쓴다(iOS 검색 막대의 관례).
- 바깥 라벨은 없다. 무엇을 찾는지는 `placeholder`로 보이고, 스크린리더 이름은 `label`(기본 '검색').

## 크기

| 높이 | 모서리 | 좌우 여백 | 글자 | 아이콘 |
| --- | --- | --- | --- | --- |
| 44 | `radius.control-lg`(14) | 12 | `input.value-type`(16) | 20, 지우기 16 |

한 가지 크기만 둔다. 토스(44)와 Seed(44)가 같고, 원티드 md(40)·lg(48) 사이다. 화면 위쪽 한 줄에만 쓰므로 크기 선택지를 두지 않는다.

## 상태

| 상태 | 모습 |
| --- | --- |
| 기본 | 테두리 없는 회색 면(`input.search.bg`, TextField search 변형과 같은 색) |
| focus | 안쪽 2px `input.border-focus`. 두께만큼 여백을 줄여 글자가 움직이지 않는다 |
| 값 있음 | 오른쪽 여백이 줄고 지우기가 나온다 |
| disabled | `input.disabled.bg`·`input.disabled.fg`, 지우기·취소 없음 |

## 동작

- 키보드의 엔터 키는 '검색'(`enterKeyHint="search"`, Flutter `TextInputAction.search`). 누르면 `onSubmit(value)`.
- 자동 대문자·자동 고침은 끈다(검색어는 고유 이름이 많다).
- 웹은 Esc로 값을 비운다(React Aria SearchField).
- 취소 버튼은 포커스가 빠지는 순간 사라지지 않는다. 누르는 동안 포커스가 버튼으로 옮겨 가도 묶음 전체의 포커스로 본다(웹 focus-within).

## 접근성

- 역할: 웹은 바깥 `role="search"` 안의 `searchbox`. RN은 입력에 `role="searchbox"`(RN에는 search 랜드마크가 없다). Flutter는 글자 입력 노드.
- 이름: `label`(기본 '검색'). placeholder를 이름으로 쓰지 않는다.
- 지우기 버튼 이름 '지우기', 취소는 글자 그대로.

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 면 | `search-field.bg`, `.radius`, `.height`, `.padding-x`, `.gap` |
| 아이콘 | `search-field.icon`, `.icon-color` |
| 글자 | `search-field.value-type`, `input.default.fg`, `input.default.placeholder` |
| 포커스 | `input.default.border-focus` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `label` | string | '검색' | 스크린리더 이름 | 모두 |
| `value` / `defaultValue` / `onChange` | string | | 제어·비제어 | 모두 |
| `onSubmit` | (value) => void | | 키보드 '검색' | 모두 |
| `onClear` | () => void | | 지우기를 눌렀을 때(onChange('')도 불린다) | 모두 |
| `onCancel` | () => void | | 주면 '취소' 버튼 | 모두 |
| `cancelLabel` | string | '취소' | | 모두 |
| `placeholder` | string | '검색어를 입력하세요' | | 모두 |
| `isDisabled` | boolean | false | | 모두 |
| `autoFocus` | boolean | false | Flutter는 `autofocus` | 모두 |
| `controller`, `focusNode` | | | | Flutter |

## 플랫폼별 구현

- 웹: React Aria `SearchField` + `Group`, 바깥 `div role="search"`가 focus-within을 잰다.
- React Native: `TextInput`(`returnKeyType="search"`), 지우기는 `Pressable`.
- Flutter: `OtbonEditable` + `OtbonOwnedTextState`(TextField와 같은 제어 방식).

## 해야 할 것 / 하지 말 것

- 해야 할 것: 결과 화면에서 무엇을 검색했는지 보이도록 값을 남겨 둔다.
- 하지 말 것: 검색 버튼을 따로 두지 않는다. 키보드 '검색'과 입력 중 결과 갱신으로 충분하다.

## 남은 질문

- 최근 검색어·자동 완성 목록은 패턴 문서(#46)에서 [Menu](menu.md)·[ListItem](list-item.md)과 묶어 정한다.
