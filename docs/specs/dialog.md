# Dialog

- 상태: 초안
- 묶음: 피드백
- 토큰: `tokens/component/feedback.tokens.json` (`dialog.*`)

화면 가운데에 뜨고 뒤를 막는 창. **사용자가 지금 답해야 하는 것**에만 쓴다: 위험한 행동 확인("삭제할까요?"), 꼭 알아야 할 오류, 짧은 입력 하나.
선택지가 많거나 내용이 길면 앱에서는 [BottomSheet](bottom-sheet.md), 웹에서는 새 화면.

## 구조

```
        ┌─────────────────────────┐
        │ 제목                     │  ← 필수, 질문 또는 결과
        │ 본문 (선택)               │  ← 무엇이 일어나는지
        │ [내용: 입력창 하나 등, 선택] │
        │        [취소]  [삭제]     │  ← 행동 1~2개
        └─────────────────────────┘
 뒤는 bg.overlay로 어둡게
```

## 변형

| variant | 행동 | 예 |
| --- | --- | --- |
| `alert` | 확인 버튼 하나 | "결제에 실패했어요" |
| `confirm` (기본) | 취소 + 확인 | "글을 삭제할까요?" |
| `danger` | 취소 + `danger` 버튼 | 되돌릴 수 없는 삭제·탈퇴 |

- 버튼 배치: 앱·좁은 화면은 두 버튼을 **가로로 반씩**(취소 `outline`/`secondary` 왼쪽, 주 행동 오른쪽). 버튼 글자가 길면 세로로 쌓고 주 행동이 위.
- 넓은 웹은 오른쪽 정렬, 내용 너비.

## 크기

취소 버튼은 회색 면 `neutral`(토스 방식, component-metrics 17절), 위험한 확인은 `danger`.

최대 너비 `dialog.max-width`(320, 넓은 창 `max-width-lg` 560), 화면 가장자리와 최소 `dialog.margin`. 여백 `padding`(24), 모서리 `radius.sheet`(rounded 20), 그림자 `elevation.3`. 제목 `title-md`(18px, bold), 본문 `body-md`(15px) `fg.secondary`. 버튼은 `lg`.
높이가 화면을 넘으면 본문만 스크롤한다(제목과 버튼은 고정).

## 동작

- 열 때: 뒤가 어두워지고(`motion.duration.normal`) 창은 살짝 확대되며 나타난다(0.96 → 1). 닫을 때 반대. 동작 줄이기면 투명도만.
- **닫기**: 취소 버튼, `Esc`, 뒤를 누르기, 앱의 뒤로 가기. 단, `danger`와 입력이 있는 Dialog는 뒤(바깥)를 눌러도 닫히지 않는다(실수로 날리지 않게). `Esc`와 앱의 뒤로 가기는 일부러 하는 행동이라 언제나 '취소'로 닫는다(처리 중일 때만 막는다).
- **포커스**: 열리면 Dialog 안으로 들어가고 밖으로 나가지 않는다. 처음 포커스는 `danger`면 **취소** 버튼, 그 밖은 주 행동 버튼(입력이 있으면 입력창). 닫히면 연 버튼으로 돌아간다.
- 확인 버튼이 비동기면 `isPending` 동안 Dialog를 닫지 않는다.
- 뒤 화면은 스크롤되지 않는다.

## 접근성

- 역할: 대화상자(`dialog`), 확인을 요구하면 경고 대화상자(`alertdialog`). 제목이 이름, 본문이 설명.
- 뒤 화면은 스크린리더에서 숨긴다.

## 쓰는 토큰

`dialog.*`, 버튼은 Button 토큰.

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `isOpen`, `onOpenChange` | boolean | | 제어 | 모두 |
| `variant` | `'alert' \| 'confirm' \| 'danger'` | `'confirm'` | | 모두 |
| `title` | string | (필수) | | 모두 |
| `description` | string | | | 모두 |
| `confirmLabel`, `cancelLabel` | string | "확인", "취소" | | 모두 |
| `onConfirm` | `() => void \| Promise` | | Promise면 끝날 때까지 처리 중 | 모두 |
| `isDismissable` | boolean | variant에 따라 | 뒤 누르면 닫힘 | 모두 |
| `children` | | | 본문 아래 내용 | 모두 |

함수로도 띄울 수 있다: `const ok = await confirm({ title, description, variant: 'danger', confirmLabel: '삭제' })`.

## 플랫폼별 구현

- **웹**: React Aria `Modal` + `ModalOverlay` + `Dialog`(alertdialog는 `role` 지정).
- **RN**: `Modal`(transparent) + 직접 그린 창, `accessibilityViewIsModal`, Android 뒤로 가기 처리.
- **Flutter**: `showGeneralDialog` + 직접 그린 창. Material `AlertDialog`는 쓰지 않는다.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 제목은 질문, 버튼은 그 답("삭제", "나가기"). "확인/취소"만으로 무엇을 하는지 모르게 하지 않는다.
- 해야 할 것: `danger` 본문에 되돌릴 수 없다는 것과 무엇이 사라지는지.
- 하지 말 것: Dialog 위에 Dialog, 광고·안내를 Dialog로, 성공 알림을 Dialog로(→ Toast).
