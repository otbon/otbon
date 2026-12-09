# BottomSheet

- 상태: 초안
- 묶음: 겹침
- 토큰: `tokens/component/overlay.tokens.json` (`bottom-sheet.*`)

화면 아래에서 올라오는 면. 앱에서 **선택지 목록**(정렬, 공유, Select 목록), **짧은 작업**(필터, 옵션 고르기)에 쓴다. 엄지가 닿기 쉬워 모바일에서 Dialog·Menu보다 먼저 쓴다.
넓은 화면에서도 아래에 붙은 채 가운데 최대 480으로 보인다(Seed·Montage와 같음). Menu처럼 넓은 화면에 따로 모양이 있는 컴포넌트는 600px 미만에서만 시트를 쓴다.

## 구조

```
 뒤: bg.overlay
┌──────────────────────────┐
│          ───            │  ← 손잡이(handle), 끌어서 닫기 표시
│ 제목                  [✕] │  ← 머리(선택), 위 24 · 아래 16
│ 내용 (스크롤)              │
│ [하단 고정 버튼, 선택]       │  ← 필터 '적용' 등. 기기 안전 영역 위
└──────────────────────────┘
```

## 변형(높이)

| 높이 | 동작 | 쓰는 곳 |
| --- | --- | --- |
| `auto` (기본) | 내용만큼, 최대 화면의 90% | 선택지 목록, 확인 |
| `full` | 처음부터 90% | 긴 필터, 댓글 |
| `snap` | 중간(50%)과 90% 두 단계, 끌어 올리면 커진다 | 지도 위 장소 목록(2차) |

## 크기

기본은 아래에 붙은 시트(`bottom-sheet.inset` 0). 테마에서 inset을 주면 화면 양옆·아래에서 띄운 시트(토스 방식)가 된다. 위 모서리 `bottom-sheet.radius`(rounded 24), 띄우면 아래 모서리도 둥글게, 내용 좌우 여백 `padding-x`(20), 아래 여백 `padding-bottom`(16) + 기기 안전 영역. 손잡이 36×4(`handle-*`)는 위에서 `handle-top`(6). 머리는 위 `header-padding-top`(24)·아래 `header-padding-bottom`(16), 손잡이는 머리 위 여백 안에 떠 있다. 하단 고정 버튼 위 `footer-padding-top`(12). 넓은 화면에서는 가운데 최대 `bottom-sheet.max-width`(480). 실측 component-metrics 14·16절. 모서리는 테마 모양을 따른다(`radius.sheet-bottom`: rounded 24, pill 32, sharp 8). 홈 표시줄(안전 영역)은 시트 안쪽 아래 여백으로 비킨다(component-metrics 18절).

## 동작

- 열 때 아래에서 올라온다(`motion.duration.slow`, `easing.enter`), 닫힐 때 내려간다(`easing.exit`). 동작 줄이기면 투명도만.
- **닫기**: 아래로 끌기(속도가 빠르거나 1/3 이상 내리면 닫힘), 뒤 누르기, ✕, 뒤로 가기, `Esc`. 입력 중인 내용이 있으면 닫기 전에 확인한다.
- 내용이 스크롤되는 동안에는 끌기가 스크롤에 먼저 쓰이고, 맨 위에서 더 끌면 시트가 내려간다.
- 키보드가 올라오면 시트도 그만큼 올라간다.
- 선택지 목록은 고르면 바로 닫힌다(Select). 필터는 '적용'을 눌러야 닫힌다.

## 접근성

- 역할: 대화상자(모달). 제목이 이름. 열리면 포커스가 시트로, 닫히면 연 요소로 돌아간다.
- 손잡이는 스크린리더에 "닫기" 버튼으로 노출하거나, 머리에 ✕ 버튼을 둔다(끌기만으로 닫게 두지 않는다).

## 쓰는 토큰

`bottom-sheet.*`, 움직임 `motion.duration.slow`.

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `isOpen`, `onOpenChange` | boolean | | | 모두 |
| `title` | string | | 없으면 `accessibilityLabel` 필수 | 모두 |
| `height` | `'auto' \| 'full'` | `'auto'` | | 모두 |
| `footer` | 요소 | | 하단 고정 영역 | 모두 |
| `isDismissable` | boolean | `true` | | 모두 |
| `showClose` | boolean | `false` | 머리의 ✕ | 모두 |

## 플랫폼별 구현

- **웹**: React Aria `ModalOverlay` + `Modal` + `Dialog`에 시트 모양 + 끌기(pointer 이벤트). 손잡이는 "닫기" 버튼(✕가 있으면 탭 순서에서 뺀다).
- **RN**: `@gorhom/bottom-sheet`(Reanimated·Gesture Handler 기반) 위에 모양만 입힌다.
- **Flutter**: `showModalBottomSheet`의 동작을 쓰고 모양은 직접(`backgroundColor` 투명 + 직접 그린 면).

## 해야 할 것 / 하지 말 것

- 하지 말 것: 시트 위에 시트, 시트 안에서 다른 화면으로 깊이 이동, 꼭 알아야 할 오류를 시트로.

## 남은 질문

- RN의 `@gorhom/bottom-sheet` 대신 Expo의 기본 시트(iOS form sheet)를 쓸지 Phase 5에서 비교.
