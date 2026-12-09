# DESIGN.md와 AI 도구

AI 코딩 도구로 화면을 만들면, 도구는 프로젝트의 디자인 규칙을 모른 채 그럴듯한 색과 크기를 지어낸다. 옷본은 브랜드마다 **DESIGN.md** 한 장을 만들어 이 문제를 줄인다.

## DESIGN.md

`otbon init`과 `otbon build`가 프로젝트 루트에 만든다. 내용은 그 프로젝트의 브랜드 값으로 채워진다.

- 형식: [google-labs-code/design.md](https://github.com/google-labs-code/design.md). 맨 위 YAML에 값이 있고, 아래 본문에 쓰는 법이 있다.
- 값: 색 50개, 글자 스타일 17개, 모서리, 간격, 움직임, 컴포넌트 28개의 주요 값. 본문은 값을 `{colors.bg-accent}`처럼 이름으로 가리킨다.
- 본문 순서: 개요 → 색 → 글자 → 배치 → 높이 → 모양 → 움직임 → 말투와 문구 → 컴포넌트 → 해야 할 것과 하지 말 것.
- 직접 고치지 않는다. 브랜드를 바꾸면 `npm run otbon:build`로 다시 만든다.

옷본 저장소의 기본 테마 DESIGN.md는 `@otbon/tokens/design.md`로도 받을 수 있다.

## AGENTS.md

시작 템플릿에는 AI 도구에게 주는 짧은 규칙 파일이 들어 있다.

```md
- 디자인 규칙은 DESIGN.md를 따른다.
- 화면 요소는 @otbon/react 컴포넌트를 먼저 쓴다. 없는 것만 직접 만든다.
- 직접 만드는 스타일은 CSS 변수(var(--ob-…))만 쓴다. 색 hex, px 값을 직접 적지 않는다.
- otbon/ 폴더와 DESIGN.md는 만들어진 파일이라 직접 고치지 않는다.
```

React Native 템플릿에서는 CSS 변수 대신 `useOtbon()`의 토큰을 쓰라고 적혀 있다.

## 쓰는 법

- 대부분의 AI 코딩 도구는 프로젝트 루트의 `AGENTS.md`를 저절로 읽는다. 읽지 않는 도구라면 요청할 때 "DESIGN.md와 AGENTS.md를 따라라"라고 덧붙인다.
- 화면을 요청할 때는 무엇을 만들지만 말한다. 색·크기를 문장으로 정하지 않는다. 값은 DESIGN.md에 있다.
- 결과에 hex 색이나 px 값이 보이면 토큰으로 바꿔 달라고 한다. 웹은 스타일 검사 규칙(`@otbon/lint-config`)이 값 직접 입력을 막는다.
