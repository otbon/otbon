# DatePicker

- 상태: 초안
- 묶음: 입력
- 토큰: `tokens/component/input.tokens.json` (`calendar.*`), 입력칸은 TextField 그대로

날짜 하나를 고르는 입력(방문 날짜, 예약일, 생일). 값은 모든 플랫폼에서 `'YYYY-MM-DD'` 글자.

## 구조

```
방문 날짜
┌───────────────────────────────┐
│ 2026. 12. 10.             📅 │ ← 웹: 연·월·일 칸에 바로 입력 + 달력 버튼
└───────────────────────────────┘   앱: "2026년 12월 10일", 누르면 아래 시트 달력

   ‹     2026년 12월     ›          ← 머리 48, title-sm
  일  월  화  수  목  금  토         ← 요일 32, label-sm fg.tertiary
           1   2   3   4   5
   6   7   8   9  ⑩  11  12         ← 칸 44, 날 원 40, label-lg
                                       오늘: 브랜드 글자 굵게 / 고른 날: 브랜드 원
```

- 웹은 팝오버, 앱(RN·Flutter)은 아래 시트에 달력. 앱에서는 날을 누르면 바로 닫힌다.
- 고를 수 없는 날(`minValue`·`maxValue` 밖, `isDateUnavailable`)은 흐리게 하고 줄을 긋는다.

## 크기

| 칸 | 날 원 | 머리 | 요일 줄 | 안쪽 |
| --- | --- | --- | --- | --- |
| 44 | 40 | 48 | 32 | 16 |

Seed date-picker(머리 48, 칸 48·원 42, 고른 날 검정 원)와 원티드 Montage(칸 36, 오늘 브랜드 글자, 고른 날 브랜드 면)의 사이. 칸은 옷본 최소 터치 44, 고른 날은 원티드처럼 브랜드 색.

## 접근성

- 웹: React Aria `DatePicker`. 연·월·일 칸은 각각 숫자 입력, 달력은 grid. 화살표 키로 날을 옮긴다.
- 앱: 입력은 "방문 날짜, 2026년 12월 10일" 버튼. 날짜 칸은 "12월 24일, 오늘", "12월 25일, 고를 수 없음". 달 넘김 버튼 "이전 달"·"다음 달".

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 입력칸 | TextField와 같음(`input.*`) |
| 달력 | `calendar.cell`, `.day`, `.padding`, `.header-height`, `.weekday-height` |
| 글자 | `calendar.title-type`, `.weekday-type`, `.day-type` |
| 색 | `calendar.color.title`, `.weekday`, `.day`, `.day-outside`, `.today`, `.selected-bg`, `.selected-fg` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `label` | string | | | 모두 |
| `value` / `defaultValue` / `onChange` | `'YYYY-MM-DD' \| null` | | | 모두 |
| `minValue` / `maxValue` | `'YYYY-MM-DD'` | | | 모두 |
| `isDateUnavailable` | `(date) => boolean` | | 휴무일 | 모두 |
| `description` / `errorMessage` / `isInvalid` / `isRequired` / `isDisabled` | | | TextField와 같음 | 모두 |
| `size` | `'md' \| 'lg'` | 웹 `md`, 앱 `lg` | | 모두 |
| `formatValue` | `(date) => string` | "2026년 12월 10일" | 입력칸에 보일 글자 | 앱 |
| `placeholder` | string | `'날짜 선택'` | | 앱 |

달력만 따로 `Calendar`(RN)·`OtbonCalendar`(Flutter)로 쓸 수 있다.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 생일처럼 먼 날짜는 연도를 바로 고칠 수 있게 웹 입력칸을 쓰거나, 앱에서는 Select 세 개로.
- 하지 말 것: 기간(시작~끝)에 둘을 붙여 쓰지 않는다. 기간 고르기는 따로 만든다.
