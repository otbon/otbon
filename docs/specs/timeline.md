# Timeline

- 상태: 초안
- 묶음: 표시
- 토큰: `tokens/component/display.tokens.json` (`timeline.*`)

이미 일어난 일을 시간 순서로 늘어놓은 기록(배송 조회, 환불 처리 내역, 활동 기록). 앞으로 남은 단계까지 보여야 하면 [Stepper](stepper.md) 세로형.

## 구조

```
●  배송 출발                       ← 가장 최근: 브랜드 색 점, 진한 제목
│  서울 송파 배송 기사님이 출발했어요
│  12월 11일 오전 9:02
•  집화 처리                       ← 지난 일: 회색 점
   12월 10일 오후 6:40
```

- 기본은 최근이 위(`order="newest"`). 처음부터 읽는 기록이면 `oldest`.
- 점은 제목 첫 줄 가운데, 선은 다음 점까지.

## 크기

| 점 | 선 | 점과 글자 | 항목 사이 | 제목 | 설명 | 시각 |
| --- | --- | --- | --- | --- | --- | --- |
| 10 | 2 | 12 | 16 | `label-lg`(15), 최근은 600 | `body-sm`(14) | `caption`(12) `fg.tertiary` |

토스 Stepper(세로)의 2px 선을 따르되, 단계 번호 대신 작은 점으로 '기록'임을 구분한다.

## 접근성

- 웹: `ol`, 최근 항목에 `aria-current="step"`.
- RN·Flutter: 항목마다 "배송 출발, 최근, …, 12월 11일 오전 9:02"처럼 한 덩어리로.

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 점·선 | `timeline.dot`, `.line`, `.color.dot`, `.color.dot-active`, `.color.line` |
| 글자 | `timeline.title-type`, `.description-type`, `.time-type`, `.color.title*`, `.color.description`, `.color.time` |
| 간격 | `timeline.gap`, `.item-gap` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `items` | `{ id, title, description?, time? }[]` | | Flutter는 `OtbonTimelineItem`(설명은 글자만) | 모두 |
| `order` | `'newest' \| 'oldest'` | `newest` | | 모두 |
| `label` | string | | | 모두 |

## 해야 할 것 / 하지 말 것

- 해야 할 것: 시각은 같은 형식으로("12월 10일 오후 2:14").
- 하지 말 것: 누르는 목록으로 쓰지 않는다(눌러서 들어가면 [ListItem](list-item.md)).
