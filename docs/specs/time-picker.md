# TimePicker

- 상태: 초안
- 묶음: 입력
- 토큰: `tokens/component/input.tokens.json` (`time-picker.*`), 입력칸은 TextField 그대로

시간 하나를 고르는 입력(예약 공개 시간, 방문 시간, 알림 시간). 값은 모든 플랫폼에서 `'HH:mm'`(24시간) 글자.
날짜와 함께 고를 때는 DatePicker 옆에 두고, 두 값을 합쳐 쓴다(`'2026-12-24T15:30'`).

## 구조

```
공개 시간
┌───────────────────────────────┐
│ 오후 3:30                  🕒 │ ← 웹: 오전/오후·시·분 칸에 바로 입력 + 목록 버튼
└───────────────────────────────┘   앱: "오후 3:30", 누르면 아래 시트

   오전    1     10                ← 세 열: 오전/오후 · 시 · 분
  [오후]   2     20                   줄 44, 열 64, 사이 8, 다섯 줄이 보인다
          [3]   [30]               ← 고른 칸: 옅은 회색 면(bg.selected) r8, 굵게
           4     40
           5     50
  ┌───────────────────────────┐
  │           확인            │   ← 앱만. 웹은 분을 고르면 닫힌다
  └───────────────────────────┘
```

- 웹은 팝오버, 앱(RN·Flutter)은 아래 시트. 앱은 세 열을 다 고른 뒤 '확인'으로 정한다(날짜와 달리 한 번에 끝나지 않아서).
- 열 때 고른 칸이 목록 가운데에 온다.
- `minValue`·`maxValue` 밖의 칸은 흐리게 하고 누를 수 없다.
- 분 간격은 `minuteStep`. 예약은 10·30분이 흔하다.

## 크기

| 줄 | 열 폭 | 열 사이 | 보이는 줄 | 모서리 |
| --- | --- | --- | --- | --- |
| 44 | 64 | 8 | 5 (220) | 8 |

Seed time-picker(휠, 줄 44, 높이 220, 선택 띠 r8 옅은 회색)와 원티드 Montage TimePicker(오전/오후·시·분 세 열 목록, 열 60, 분 간격)의 사이. 휠 대신 원티드처럼 누르는 목록으로 해서 세 플랫폼이 같은 동작을 한다(docs/research/component-metrics.md 27).

## 접근성

- 웹: React Aria `TimeField`. 오전/오후·시·분 칸은 각각 입력되고 화살표 키로 바꾼다. 목록은 열마다 listbox("오전/오후", "시", "분").
- 앱: 입력은 "공개 시간, 오후 3:30" 버튼. 열은 radiogroup, 칸은 radio("3", 선택됨). 범위 밖 칸은 사용할 수 없음.

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 입력칸 | TextField와 같음(`input.*`) |
| 목록 | `time-picker.item-height`, `.column-width`, `.gap`, `.item-radius` |
| 글자 | `time-picker.item-type` |
| 색 | `time-picker.color.item`, `.item-disabled`, `.selected-bg`, `.selected-fg` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `label` | string | | | 모두 |
| `value` / `defaultValue` / `onChange` | `'HH:mm' \| null` | | 24시간 | 모두 |
| `minValue` / `maxValue` | `'HH:mm'` | | | 모두 |
| `minuteStep` | number | `1` | 분 간격(원티드 기본 1) | 모두 |
| `description` / `errorMessage` / `isInvalid` / `isRequired` / `isDisabled` | | | TextField와 같음 | 모두 |
| `size` | `'md' \| 'lg'` | 웹 `md`, 앱 `lg` | | 모두 |
| `placeholder` | string | `'시간 선택'` | | 앱 |

목록만 따로 `TimeColumns`(RN)·`OtbonTimeColumns`(Flutter)로 쓸 수 있다. 값 글자는 `formatKoreanTime`(웹·RN)·`otbonFormatTime`(Flutter)으로 만든다.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 예약 공개처럼 날짜와 시간이 함께 필요하면 DatePicker와 TimePicker를 한 줄(좁으면 두 줄)에 둔다.
- 해야 할 것: 30분 단위 예약처럼 고를 수 있는 시간이 몇 개뿐이면 TimePicker 대신 Tag나 SegmentedControl로 보여 준다.
- 하지 말 것: 걸리는 시간(15분, 1시간)을 고르는 데 쓰지 않는다. 그건 Select다.
