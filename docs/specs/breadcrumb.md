# Breadcrumb

- 상태: 초안
- 묶음: 탐색
- 토큰: `tokens/component/navigation.tokens.json` (`breadcrumb.*`)

지금 쪽이 어느 분류 아래에 있는지 보이고 위 단계로 바로 간다(가구 › 침대 › 침대 프레임). 웹 화면 위쪽. 앱은 [TopBar](top-bar.md) 뒤로 가기가 먼저라 드물게 쓴다.

## 구조

```
가구  ›  침대  ›  침대 프레임
링크     링크     지금 쪽(링크 아님, 진하게)
```

- 마지막 항목이 지금 쪽. 나머지는 링크(`href`) 또는 앱 안 이동(`onPress`).
- 사이 › 는 꾸밈(스크린리더가 읽지 않는다). 줄이 넘치면 다음 줄로 넘어간다.

## 크기

| 글자 | 사이 | › |
| --- | --- | --- |
| `body-sm`(14) | 4 | 12 |

오늘의집(15/18, 사이 5, ›10)을 따르되 본문보다 한 단계 작게. 앱에서는 링크 위아래로 누르는 자리를 44까지 넓힌다.

## 색

링크 `fg.secondary`, 지금 쪽 `fg.default` medium, › `border.strong`. 링크는 hover에 밑줄.

## 접근성

- `nav` 이름 `label`(기본 '현재 위치') 안의 목록. 지금 쪽 `aria-current="page"`.

## 쓰는 토큰

| 부분 | 토큰 |
| --- | --- |
| 글자 | `breadcrumb.type`, `.color.link`, `.color.current` |
| 사이 | `breadcrumb.gap`, `.separator`, `.color.separator` |

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `items` | `{ label, href?, onPress? }[]` | | 마지막이 지금 쪽. Flutter는 `OtbonBreadcrumbItem`(href 없음) | 모두 |
| `label` | string | '현재 위치' | | 모두 |

## 해야 할 것 / 하지 말 것

- 해야 할 것: 분류(위치)를 보인다.
- 하지 말 것: 지나온 화면 기록으로 쓰지 않는다(그건 뒤로 가기).
