# Toast

- 상태: 초안
- 묶음: 피드백
- 토큰: `tokens/component/feedback.tokens.json` (`toast.*`)

방금 한 행동의 결과를 **잠깐** 알리는 메시지("저장했어요", "장바구니에 담았어요"). 계획서의 Toast/Snackbar를 하나로 합쳤다. 저절로 사라지고, 화면을 막지 않는다.
사용자가 읽고 판단해야 하는 내용(오류로 진행 불가, 되돌릴 수 없는 일)은 [Dialog](dialog.md)나 화면 안 메시지로 알린다.

## 구조

```
┌──────────────────────────────────────┐
│ [아이콘]  저장했어요            [실행 취소] │   ← 진한 바탕(inverse) + 글자 + 행동(선택)
└──────────────────────────────────────┘
```

- **아이콘** (선택): 성공 `CheckCircle`, 오류 `WarningCircle`. 색은 글자와 같다(진한 바탕 위라 상태 색을 쓰지 않는다).
- **글자** (필수): 한 줄, 최대 두 줄.
- **행동** (선택): 하나. "실행 취소", "보기". TextButton 모양, 글자 색 `toast.color.fg`, 굵게.

## 변형

없다. 성공·오류 모두 같은 진한 바탕이다. 구분은 아이콘과 문구로 한다. 화면 어디에 떠도 눈에 띄고 브랜드·다크 모드에 상관없이 같은 대비를 갖기 위해서다.

## 위치와 크기

- 앱·좁은 웹: 화면 아래 가운데. TabBar·하단 고정 버튼 위로 `toast.offset`만큼 띄운다. 좌우는 화면 여백만큼 비우고 너비를 채운다.
- 넓은 웹: 아래 가운데, 최대 너비 `toast.max-width`.
- **화면 키보드가 올라와 있으면 키보드 위로** `toast.offset`만큼 띄운다. 키보드와 하단 고정 영역(안전 영역·TabBar·하단 버튼) 가운데 높은 쪽 위에 놓인다. 입력하고 '추가'를 누른 결과가 키보드에 가려 보이지 않으면 안 되기 때문이다.
  - 근거: 토스 TDS의 `higherThanCTA`(하단 고정 버튼 위로), Seed의 `SnackbarAvoidOverlap`(감싼 하단 영역과 겹치지 않게 위치 조정). 두 문서 모두 Toast가 화면 아래 고정 요소를 가리지 않게 하고, 키보드를 따로 다루지는 않는다. 옷본은 키보드도 같은 하단 고정 요소로 본다(component-metrics 19절).
  - 앱: iOS는 키보드가 움직이기 시작할 때, Android는 다 올라온 뒤 위치를 바꾼다. 웹: `visualViewport`로 키보드가 가린 높이를 잰다(모바일 브라우저는 `position: fixed`의 아래 기준을 키보드 위로 옮기지 않는다).
- 모서리 `toast.radius`(`control-lg`, rounded 14. 원티드 12·Seed 8), 여백 `padding-x`·`padding-y`(16·12), 글자 `label-lg`(15 medium), 그림자 `elevation.3`. 바탕은 진한 면을 유지한다(원티드·오늘의집·Seed. 토스의 흰 Toast는 따르지 않음).

## 동작

- 아래에서 올라오며 나타나고(`motion.duration.normal`, `easing.enter`) 아래로 사라진다(`easing.exit`). 동작 줄이기면 투명도만.
- 보이는 시간: 행동이 없으면 `toast.duration`(4초), 행동이 있으면 `duration-action`(6초). 포인터를 올리거나 포커스가 있으면 멈춘다.
- **한 번에 하나**. 새 Toast가 오면 이전 것은 바로 사라진다.
- 아래로 밀어서 닫을 수 있다(앱).
- "실행 취소"가 있는 Toast는 그 시간 안에 행동을 미루거나 되돌릴 수 있어야 한다.

## 접근성

- 스크린리더에 바로 읽힌다(웹 `role="status"` 정중한 알림, 오류는 `role="alert"`). 포커스를 빼앗지 않는다.
- 행동 버튼이 있는 Toast는 사라지기 전에 키보드로 갈 수 있어야 한다(웹: `F6` 또는 랜드마크). 시간이 부족한 사용자를 위해, 행동이 중요한 경우 Toast만으로 끝내지 않는다(다른 곳에서도 실행 취소 가능).
- 시스템 설정의 '알림 시간 늘리기'(Android 접근성 시간)를 따른다.

## 쓰는 토큰

`toast.*`, 움직임 `motion.*`.

## API

Toast는 화면에 직접 두지 않고 함수로 띄운다.

```ts
toast.show({ message: '저장했어요', icon: 'success' })
toast.show({ message: '삭제했어요', action: { label: '실행 취소', onPress: undo } })
```

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `message` | string | (필수) | | 모두 |
| `icon` | `'success' \| 'error' \| 아이콘` | | | 모두 |
| `action` | `{ label, onPress }` | | | 모두 |
| `duration` | number(ms) | 4000 / 6000 | | 모두 |

앱 최상단에 `ToastProvider`를 한 번 둔다.

## 플랫폼별 구현

- **웹**: React Aria `UNSTABLE_ToastQueue` + `ToastRegion` + `Toast`. 아직 불안정(UNSTABLE) API라 옷본 안에서 한 겹 감싸, 바뀌어도 옷본 API는 그대로 둔다.
- **RN**: Provider + `AccessibilityInfo.announceForAccessibility`. 안전 영역은 `react-native-safe-area-context`.
- **Flutter**: `Overlay` + `SemanticsService.announce`. `ScaffoldMessenger`의 SnackBar는 쓰지 않는다.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 문구는 짧게, 해요체 과거형("저장했어요").
- 하지 말 것: Toast로 오류의 해결 방법을 길게 설명하기, 여러 Toast 쌓기, 성공할 때마다 Toast(결과가 화면에 보이면 띄우지 않는다).

## 남은 질문

- React Aria Toast가 안정 API가 되었는지 Phase 4 시작할 때 확인(2026-12 기준 `UNSTABLE_` 접두사).
