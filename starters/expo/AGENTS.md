# 이 프로젝트에서 화면을 만들 때

- 디자인 규칙은 `DESIGN.md`를 따른다. 색·글자·간격·모서리 값과 컴포넌트 쓰임새가 모두 거기 있다.
- 화면 요소는 `@otbon/react-native` 컴포넌트를 먼저 쓴다. 없는 것만 직접 만든다.
- 직접 만드는 스타일은 `useOtbon()`이 주는 토큰(`t.color…`, `t.space…`)과 `text()`만 쓴다. 색 hex, 숫자 크기를 직접 적지 않는다.
- 브랜드 값은 `otbon.config.json`에만 있다. `otbon/` 폴더와 `DESIGN.md`는 `npm run otbon:build`가 만드는 파일이라 직접 고치지 않는다.
