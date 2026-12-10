---
"@otbon/cli": minor
---

링크와 아이콘을 채웠어요.

- 웹 Button·IconButton에 `href`가 생겼어요. 주면 같은 모양의 링크(`<a>`)가 돼요. `isExternal`이면 새 창으로 열고 스크린리더에 알려요.
- 웹 Card에 `isExternal`이 생겼어요. `onPress`를 함께 주면 열면서 클릭을 셀 수 있어요.
- `RouterProvider`를 `@otbon/react`에서 내보내요. Next 템플릿은 처음부터 라우터와 연결돼 있어요.
- Flutter에 Phosphor 아이콘 전체(일반·채움)를 `OtbonPhosphor`로 넣었어요. 웹·RN은 Phosphor 패키지를 쓰는 법을 문서에 적었어요.
