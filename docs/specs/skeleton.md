# Skeleton

- 상태: 초안
- 묶음: 피드백
- 토큰: `tokens/component/feedback.tokens.json` (`skeleton.*`)

내용을 불러오는 동안 그 **자리와 모양**을 미리 보여 주는 회색 덩어리. 목록·카드·프로필처럼 모양을 알고 있는 화면을 처음 불러올 때 쓴다.
모양을 모르거나 짧은 기다림(버튼 처리 중)은 [Spinner](spinner.md).

## 구조와 변형

| variant | 모양 | 대신하는 것 |
| --- | --- | --- |
| `text` | 글자 한 줄 높이의 막대. 여러 줄이면 마지막 줄은 60% 너비 | 제목, 본문 |
| `rect` | 사각형, 모서리 `skeleton.radius`(또는 대신하는 요소의 모서리) | 이미지, 카드, 버튼 |
| `circle` | 원 | Avatar |

Skeleton 컴포넌트는 덩어리 하나다. 화면별 Skeleton(예: 상품 카드 Skeleton)은 이 덩어리를 실제 레이아웃대로 배치해 만든다. 실제 화면과 **같은 크기·같은 간격**이어야 불러온 뒤 화면이 튀지 않는다.

## 동작

- 바탕 `skeleton.color.bg` 위로 밝은 띠(`highlight` = `bg.shimmer`, 라이트 흰색·다크 gray.700)가 왼쪽에서 오른쪽으로 `skeleton.duration`(1.5초)마다 지나간다. 동작 줄이기면 띠 없이 바탕만(또는 천천히 밝아졌다 어두워지기).
- 0.3초 안에 불러오면 보이지 않도록, Spinner와 같은 지연(`spinner.delay`)을 둔다.
- 불러오면 Skeleton이 실제 내용으로 바로 바뀐다(교차 페이드 `motion.duration.fast`).
- 무한 스크롤에서 더 불러올 때는 목록 끝에 Skeleton 항목 2~3개.

## 접근성

- 덩어리 하나하나는 스크린리더에서 숨긴다. 불러오는 영역 전체에 "불러오는 중"을 한 번 알린다(웹 `aria-busy="true"`).

## 쓰는 토큰

`skeleton.radius`, `.duration`, `skeleton.color.bg`, `.highlight`.

## props

| 이름 | 타입 | 기본값 | 플랫폼 |
| --- | --- | --- | --- |
| `variant` | `'text' \| 'rect' \| 'circle'` | `'text'` | 모두 |
| `width`, `height` | number \| string | text: 100%·글자 높이 | 모두 |
| `lines` | number | `1` | 모두(text) |
| `radius` | 토큰 이름 | | 모두 |

## 플랫폼별 구현

- **웹**: `div` + CSS 그라데이션 애니메이션(`prefers-reduced-motion`이면 끔). **RN**: Reanimated + `expo-linear-gradient`. **Flutter**: `ShaderMask` 또는 `AnimatedContainer`.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 실제 레이아웃과 같게. 처음 불러올 때만.
- 하지 말 것: 당겨서 새로고침할 때 이미 있는 내용을 Skeleton으로 바꾸기, 버튼·탭 같은 고정 UI까지 Skeleton으로.
