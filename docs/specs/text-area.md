# TextArea

- 상태: 초안
- 묶음: 입력
- 토큰: `tokens/component/input.tokens.json`

여러 줄 글자 입력. 리뷰, 문의, 메모처럼 길이가 정해지지 않은 글을 받는다. 구조·상태·검증·접근성은 [TextField](text-field.md)와 같고, 여기에는 다른 점만 쓴다.

## 구조

TextField와 같다. 아이콘과 지우기 버튼은 없다. 글자 수 표시는 입력창 아래 오른쪽.

## 크기

- 크기 변형은 없다. 최소 높이 `input.textarea.min-height`(96px, 약 3줄), 위아래 여백 `input.textarea.padding-y`.
- **자동으로 늘어난다**: 글이 길어지면 `maxRows`(기본 8줄)까지 높이가 늘고, 그 뒤로는 안쪽에서 스크롤한다.
- 웹에서 사용자가 모서리를 끌어 크기를 바꾸는 기능(resize)은 끈다. 자동으로 늘어나므로 필요 없다.

## 동작

- `Enter`는 줄바꿈이다. 제출은 버튼으로 한다(채팅 입력처럼 `Enter`로 보내야 하면 2차 컴포넌트로 따로 만든다).
- 글자 수 제한이 있으면 항상 "120/500"을 보인다. 넘으면 숫자가 `fg.danger`가 되고, 넘은 글자를 지우지 않는다(사용자가 고르게 둔다). 제출할 때 오류.

## 접근성

- 역할: 여러 줄 글자 입력(`aria-multiline`).
- 글자 수 표시는 바뀔 때마다 읽지 않는다. 제한에 가까워지면(남은 20자) 한 번 알린다.

## 쓰는 토큰

TextField와 같다. 추가로 `input.textarea.min-height`, `input.textarea.padding-y`.

## props

TextField의 props에서 `type`, `iconStart`, `iconEnd`, `isClearable`, `size`가 빠지고 아래가 더해진다.

| 이름 | 타입 | 기본값 | 설명 | 플랫폼 |
| --- | --- | --- | --- | --- |
| `minRows` | number | `3` | | 모두 |
| `maxRows` | number | `8` | 그 뒤로 스크롤 | 모두 |

## 플랫폼별 구현

- **웹**: React Aria `TextField` + `TextArea`. 높이는 `field-sizing: content`(지원 브라우저) 또는 `scrollHeight`로 맞춘다.
- **React Native**: `TextInput multiline`, `onContentSizeChange`로 높이 조절.
- **Flutter**: `TextField(minLines:, maxLines:)`.

## 해야 할 것 / 하지 말 것

- 해야 할 것: 무엇을 쓰면 좋은지 도움말로 안내("사진 속 상품 상태를 알려 주세요").
- 하지 말 것: 한 줄이면 충분한 값에 TextArea 쓰기.
