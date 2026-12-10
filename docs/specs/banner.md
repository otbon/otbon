# Banner

- 상태: 초안
- 묶음: 피드백
- 토큰: `tokens/component/feedback.tokens.json` (`banner.*`)

화면 안에 자리를 차지하고 머무는 안내 상자(점검 안내, 결제 실패, 인증 완료). 잠깐 떴다 사라지는 알림은 [Toast](toast.md), 답을 받아야 하는 것은 [Dialog](dialog.md). 원티드 SectionMessage, Seed Callout과 같은 자리.

## 구조

```
┌──────────────────────────────────────────────┐
│ (i)  점검 안내                      [행동] ✕ │
│      오늘 밤 2시부터 30분 동안 쓸 수 없어요    │
└──────────────────────────────────────────────┘
```

- 아이콘: tone마다 기본 아이콘(info·neutral ⓘ, success ✓, warning △, danger !). 다른 아이콘을 주거나 없앨 수 있다. 제목 첫 줄 가운데에 맞춘다.
- 제목(필수) + 설명(선택). 제목 15/500, 설명 14/400, 둘 사이 2.
- 행동(선택): [TextButton](text-button.md) sm 하나.
- 닫기(선택): `onClose`를 주면 [IconButton](icon-button.md) sm ✕. 패딩 안쪽으로 조금 당겨 모서리에 맞춘다.

## 변형

| tone | 언제 | 바탕 | 아이콘 |
| --- | --- | --- | --- |
| `neutral` | 기본 안내 | `bg.subtle` | `fg.secondary` |
| `info` | 공지, 점검 | `bg.info-subtle` | `fg.info` |
| `success` | 끝난 일 | `bg.success-subtle` | `fg.success` |
| `warning` | 곧 문제가 될 일 | `bg.warning-subtle` | `fg.warning` |
| `danger` | 실패, 막힘 | `bg.danger-subtle` | `fg.danger` |

글자 색은 tone과 상관없이 제목 `fg.default`, 설명 `fg.secondary`. 색만으로 뜻을 전하지 않도록 아이콘을 둔다.

## 크기

한 가지. 여백 12, 아이콘과 글자 사이 12, 모서리 `radius.control-lg`(14), 아이콘 20.
원티드(r12, 여백 12)와 Seed(r10, 여백 14) 사이에서 옷본 카드·입력과 같은 모서리를 쓴다.

## 동작

- 닫으면 사라지는 것은 쓰는 쪽이 정한다(컴포넌트는 `onClose`만 부른다).
- 글자는 줄바꿈. 행동·닫기는 위쪽에 붙는다.

## 접근성

- 역할: 기본은 없음(처음부터 화면에 있는 안내는 일반 글로 읽힌다).
- `isLive`: 나중에 끼워 넣는 안내. danger는 `alert`, 그 밖은 `status`. Flutter는 liveRegion(Android)과 iOS 알림(Toast와 같은 방식).
- 닫기 버튼 이름 '닫기'.

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 상자 | `banner.radius`, `.padding`, `.gap`, `.color.{tone}.bg` |
| 아이콘 | `banner.icon`, `.color.{tone}.icon` |
| 글자 | `banner.title-type`, `.description-type`, `.color.title`, `.color.description` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `tone` | `'neutral' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `neutral` | | 모두 |
| `title` | string | | | 모두 |
| `description` | ReactNode / string | | Flutter는 String | 모두 |
| `icon` | ReactNode \| false | tone 아이콘 | Flutter는 `icon` + `hasIcon` | 모두 |
| `action` | ReactNode | | TextButton 하나 | 모두 |
| `onClose` | () => void | | 주면 ✕ | 모두 |
| `isLive` | boolean | false | | 모두 |

## 해야 할 것 / 하지 말 것

- 해야 할 것: 제목 한 줄로 무슨 일인지, 설명으로 어떻게 하면 되는지.
- 하지 말 것: 한 화면에 여러 개 쌓지 않는다. 광고·홍보 띠로 쓰지 않는다.

## 남은 질문

- 다크의 tone 바탕(`*-subtle`)이 진하다. Badge와 같은 토큰이라 같이 손볼지 화면 템플릿(#46)에서 본다.
