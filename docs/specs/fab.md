# FAB

- 상태: 초안
- 묶음: 행동
- 토큰: `tokens/component/button.tokens.json` (`fab.*`)

화면의 주된 행동 하나를 화면 위에 떠 있는 버튼으로(글쓰기, 추가, 지도에서 내 위치). 스크롤해도 제자리. 화면 아래 꽉 찬 다음·확인 버튼은 [Button](button.md) `isFullWidth`.

## 구조

```
                       ( + )      ← 아이콘만: 56 원
                 ( ✎ 글쓰기 )     ← extended: 아이콘 + 글자, 높이 48
```

- 화면 오른쪽 아래(기본), 끝에서 16. 기기 안전 영역과 아래 탭 바 위에 뜬다(웹 `--ob-fab-bottom-inset`, RN `bottomInset`, Flutter `bottomInset`).
- `placement="none"`이면 놓인 자리에 그대로(직접 배치).

## 변형

| variant | 언제 | 모습 |
| --- | --- | --- |
| `accent` | 기본 | 브랜드 색 면 + 흰 아이콘 |
| `neutral` | 화면에 브랜드 색이 이미 많을 때 | 떠 있는 흰 면 + 진한 아이콘(Seed layerFloating) |

## 크기

| | 크기 | 아이콘 | 글자 |
| --- | --- | --- | --- |
| 아이콘만 | 56 원 | 24 | |
| extended | 높이 48, 좌우 20, 사이 4 | 20 | `title-sm`(16 bold) |

Seed(56, 아이콘 24, extended 48·글자 16 bold)를 따랐다. 그림자 `elevation.3`.

## 상태

| 상태 | 모습 |
| --- | --- |
| pressed | 0.96배, accent는 `bg.accent-pressed` |
| focus | 바깥 2px 링 |
| disabled | `opacity.disabled` |

## 접근성

- 버튼. 이름은 `label`, 아이콘만이면 `accessibilityLabel`(필수, Flutter `accessibilityLabel`).

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 크기 | `fab.size`, `.icon`, `.extended-*`, `.label-type`, `.offset` |
| 색 | `fab.color.bg`, `.bg-pressed`, `.fg`, `.neutral-bg`, `.neutral-fg`, `.elevation` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `icon` | ReactNode | | | 모두 |
| `label` | string | | 있으면 extended | 모두 |
| `accessibilityLabel` | string | | 아이콘만일 때 필수. Flutter는 `accessibilityLabel` | 모두 |
| `onPress` | () => void | | | 모두 |
| `variant` | `'accent' \| 'neutral'` | `accent` | | 모두 |
| `placement` | `'bottom-end' \| 'bottom-center' \| 'none'` | `bottom-end` | | 모두 |
| `bottomInset` | number | 0 | 탭 바 높이 등 | RN·Flutter |
| `isDisabled` | boolean | false | | 모두 |

## 해야 할 것 / 하지 말 것

- 해야 할 것: 한 화면에 하나.
- 하지 말 것: 내용을 가리는 자리에 두지 않는다(목록 끝에 FAB 높이만큼 여백을 둔다).
