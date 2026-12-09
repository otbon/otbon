# Avatar

- 상태: 초안
- 묶음: 표시
- 토큰: `tokens/component/display.tokens.json` (`avatar.*`)

사람(또는 가게·계정)을 나타내는 둥근 이미지. 이미지가 없으면 이름 첫 글자, 그것도 없으면 기본 아이콘(`User`).

## 구조

```
 ◯   ← 원 안에 이미지 / 첫 글자 / 아이콘
  •  ← 상태 점·Badge (선택, 오른쪽 아래·위)
```

## 크기

| size | 지름 | 첫 글자 | 쓰는 곳 |
| --- | --- | --- | --- |
| `xs` | 24 | `label-sm` | 댓글 작성자, 겹친 목록 |
| `sm` | 32 | `label-sm` | 목록 |
| `md` | 40 | `label-md` | 기본, ListItem |
| `lg` | 56 | `title-sm` | 프로필 카드 |
| `xl` | 80 | `title-lg` | 프로필 화면 |

모양은 언제나 원(`avatar.radius`). 가게·브랜드 로고는 `shape="square"`로 `radius.card` 모서리.

## 상태와 동작

- 이미지를 불러오는 중에는 `avatar.color.bg` 바탕만 보이고, 실패하면 첫 글자 → 아이콘으로 바뀐다. 깜빡임 없이 바뀌도록 이미지는 불러온 뒤 `motion.duration.fast`로 나타난다.
- 이미지 가장자리가 바탕과 섞이지 않게 안쪽 1px 테두리 `avatar.color.border`.
- **겹친 묶음**(AvatarGroup): 최대 3~4개를 겹치고 나머지는 "+5". 겹칠 때마다 `avatar.color.ring`(바탕색) 테두리 2px로 구분.
- 누를 수 있으면(프로필로 이동) 부모 요소(ListItem, 버튼)가 누름을 맡는다. Avatar 혼자 버튼이 되면 IconButton 규칙(이름 필수)을 따른다.

## 접근성

- 이미지 대체 글은 사람 이름("김옷본 프로필 사진"). 바로 옆에 이름이 글자로 있으면 장식으로 숨긴다.
- 첫 글자는 읽지 않고 이름 전체를 읽는다.

## 쓰는 토큰

`avatar.size.*`, `avatar.radius`, `avatar.color.*`.

## props

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `src` | string | | | 모두 |
| `name` | string | | 첫 글자와 대체 글 | 모두 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | | 모두 |
| `shape` | `'circle' \| 'square'` | `'circle'` | | 모두 |
| `isDecorative` | boolean | `false` | 옆에 이름이 있을 때 | 모두 |

## 플랫폼별 구현

- **웹**: `img` + `onError`로 대체. **RN**: `expo-image`(캐시). **Flutter**: `Image.network` + `errorBuilder`(또는 `cached_network_image`).

## 해야 할 것 / 하지 말 것

- 해야 할 것: 첫 글자는 한 글자(한글 이름은 성 대신 이름 첫 글자도 가능, 서비스가 정한다).
- 하지 말 것: 첫 글자마다 무작위 색 배경(브랜드와 부딪친다). 바탕은 중립색 하나.
