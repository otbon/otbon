# Select

- 상태: 초안
- 묶음: 입력
- 토큰: `tokens/component/input.tokens.json` (닫힌 모양), `menu.*` (열린 목록)

정해진 값 중 **하나**를 고른다(지역, 정렬 기준, 은행). 닫힌 모양은 [TextField](text-field.md)와 같은 입력창이고, 누르면 목록이 열린다.

- 선택지가 2~4개이고 화면에 자리가 있으면 [Radio](radio.md)나 2차 SegmentedControl이 낫다(한눈에 보인다).
- 여러 개를 고르면 [Checkbox](checkbox.md) 목록.
- 선택지가 많아 검색이 필요하면 2차 ComboBox.

## 구조

```
라벨
┌──────────────────────────┐
│ 선택한 값 (없으면 placeholder)  ⌄ │  ← 닫힌 모양: TextField와 같은 입력창 + CaretDown
└──────────────────────────┘
도움말 / 오류 문구

열면 ─ 웹: 입력창 아래 팝오버 목록 / 모바일: BottomSheet 목록
  ✓ 서울
    부산
    ──────  (구분선, 선택)
    제주
```

## 크기

TextField와 같은 `md` · `lg`. 목록 항목 높이는 [Menu](menu.md)와 같다.

## 상태

닫힌 모양의 상태는 TextField와 같다. 열려 있는 동안은 focus 모양(테두리 2px)을 유지하고 아이콘이 `CaretUp`으로 바뀐다.

## 동작

- **어디에 열리나**: 웹은 입력창 바로 아래 팝오버(자리가 없으면 위). 앱(RN·Flutter)과 너비 600px 미만 웹은 [BottomSheet](bottom-sheet.md)로 연다. 손가락이 닿기 쉽고 목록이 길어도 스크롤이 편하다.
- **고르면 바로 닫힌다.** 확인 버튼이 없다.
- **키보드**(웹): 포커스 후 `Enter`·`Space`·`↓`로 연다. `↑↓`로 이동, 글자를 치면 그 글자로 시작하는 항목으로 이동, `Enter`로 고르고 `Esc`로 닫는다.
- **선택 해제**: 필수가 아니면 목록 맨 위에 "선택 안 함" 항목을 둘 수 있다(`allowEmpty`).
- 목록이 길면(10개 이상) 최대 높이까지만 열리고 안에서 스크롤한다. 고른 항목이 보이도록 스크롤해서 연다.

## 접근성

- 웹: 버튼 + 목록상자(listbox). 열리면 고른 항목으로 포커스가 가고, 닫히면 버튼으로 돌아온다.
- 앱: 닫힌 모양은 버튼으로 읽히며 "라벨, 선택한 값"을 읽는다. BottomSheet 안의 항목은 라디오처럼 "선택됨" 상태를 읽는다.

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 닫힌 모양 | TextField와 같음, 아이콘 `input.icon` |
| 열린 목록 | `menu.*` ([Menu](menu.md)) |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `label`, `description`, `errorMessage`, `placeholder` | string | | placeholder 기본값 "선택해 주세요" | 모두 |
| `options` | `{ value, label, isDisabled? }[]` | | 묶음이 필요하면 `{ section, options }[]` | 모두 |
| `value`, `defaultValue`, `onChange` | string \| null | | | 모두 |
| `isInvalid`, `isRequired`, `isDisabled` | boolean | `false` | | 모두 |
| `allowEmpty` | boolean | `false` | "선택 안 함" 항목 | 모두 |
| `size` | `'md' \| 'lg'` | `'md'` | | 모두 |
| `name` | string | | 폼 전송 | 웹 |

## 플랫폼별 구현

- **웹**: React Aria `Select` + `Popover` + `ListBox`. 좁은 화면에서는 같은 `ListBox`를 BottomSheet 안에 넣는다.
- **React Native**: 닫힌 모양은 `Pressable`, 목록은 otbon BottomSheet + 항목 목록. OS 기본 피커(iOS 휠)는 쓰지 않는다(플랫폼마다 모양이 달라진다).
- **Flutter**: 같은 구성. `DropdownButton`을 쓰지 않는다.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 항목은 자주 고르는 순서 또는 가나다순. 기본값이 분명하면 미리 골라 둔다.
- 하지 말 것: 선택지가 2개인데 Select(→ Radio 또는 Switch), 고르자마자 화면을 이동시키기.

## 남은 질문

- BottomSheet로 열리는 너비 기준(600px)이 적절한지 Phase 4에서 확인.
