# Switch

- 상태: 초안
- 묶음: 입력
- 토큰: `tokens/component/selection.tokens.json` (`switch.*`)

**누르는 즉시 적용되는** 켜기·끄기(알림, 다크 모드, 위치 사용). 저장 버튼을 눌러야 적용되는 폼 안의 선택은 [Checkbox](checkbox.md).

## 구조

```
알림 받기                    (●━━)   ← 라벨(왼쪽) + 스위치(오른쪽 끝)
새 댓글과 좋아요를 알려 드려요          ← description (선택)
```

- 설정 화면에서는 [ListItem](list-item.md)의 끝 자리에 넣는다. 줄 전체를 눌러도 바뀐다.
- 라벨은 왼쪽, 스위치는 오른쪽 끝. 앱 설정 화면의 관례를 따른다.
- 한 줄은 ListItem과 같은 크기다: 위아래 `list-item.padding-y`(12), 최소 높이 `list-item.min-height`(56). 설명이 있으면 [라벨 / 설명] 묶음 옆에 스위치를 두고 묶음 **가운데**에 맞춘다(Seed list·iOS 설정, component-metrics 12절). 설명 글자는 ListItem 설명과 같다.

## 크기

| size | 트랙 | 손잡이 | 쓰는 곳 |
| --- | --- | --- | --- |
| `md` | 40×24 | 20 | 기본, 웹·폼 |
| `lg` | 52×32 | 26 | 모바일 설정 목록(Seed large·Montage medium과 같은 52×32) |

토큰 `switch.size.{size}.track-width`, `.track-height`, `.thumb`. 완전히 둥글다.
누르는 영역은 최소 44×44, 라벨까지 포함.

## 상태

| 상태 | 트랙 | 손잡이 |
| --- | --- | --- |
| 꺼짐 | `switch.color.track-off` | `thumb-off`, 왼쪽 |
| 켜짐 | `track-on` (`bg.accent-strong`, Checkbox와 같은 이유) | `thumb-on`, 오른쪽 |
| hover | 트랙 위 `color.state.hover` (포인터 기기만) | |
| pressed | 트랙 위 `color.state.pressed` | |
| focus | 트랙 바깥 2px 링, 트랙 모양(`radius.full`)을 따른다 | |
| disabled | `track-disabled` | `thumb-disabled` |
| 처리 중 | 손잡이가 이미 움직인 상태에서 손잡이 안에 작은 Spinner | |

- 켜짐·꺼짐을 위치로도 구분한다(색만으로 구분하지 않는다).

## 동작

- 누르면 손잡이가 `motion.duration.normal`, `motion.easing.standard`로 움직인다. 손잡이를 끌어서도 바꿀 수 있다(앱).
- **서버에 저장하는 설정**: 바로 손잡이를 옮기고(낙관적 업데이트) `isPending`을 켠다. 실패하면 원래대로 돌리고 Toast로 알린다.
- 키보드(웹): `Space`.

## 접근성

- 역할: 스위치. "켜짐 / 꺼짐"으로 읽힌다(웹 `role="switch"`, RN `accessibilityRole="switch"`, Flutter `Semantics(toggled:)`).
- 라벨이 이름이 된다. 라벨은 상태와 관계없이 같다("알림 받기"이지 "알림 켜짐/꺼짐"이 아니다).

## 쓰는 토큰

`switch.track-width`, `.track-height`, `.thumb`, `switch.color.*`, 포커스 링 `focus-ring.*`, 움직임 `motion.duration.normal`.

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `children` / `label` | 글자 | (필수) | | 모두 |
| `description` | string | | | 모두 |
| `isSelected`, `defaultSelected`, `onChange` | boolean | | | 모두 |
| `isDisabled`, `isPending` | boolean | `false` | | 모두 |
| `size` | `'md' \| 'lg'` | `'md'` | | 모두 |

## 플랫폼별 구현

- **웹**: React Aria `Switch`.
- **React Native**: OS 기본 `Switch`를 쓰지 않고 직접 그린다(iOS·Android 모양이 다르고 크기·색 조절이 제한적이다). 움직임은 Reanimated.
- **Flutter**: `Switch`를 쓰지 않고 직접 그린다. `Semantics(toggled:)`.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 바뀐 결과가 바로 보이거나, 바로 저장되는 곳에만.
- 하지 말 것: 폼 제출이 필요한 곳, 여러 개 중 고르기, 라벨에 "켜기/끄기" 넣기.
