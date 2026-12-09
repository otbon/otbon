# my-app

[옷본](https://github.com/otbon/otbon) 디자인 시스템이 연결된 Next.js(App Router) 프로젝트.

```bash
npm install
npm run dev
```

## 파일

| 파일 | 하는 일 |
| --- | --- |
| `otbon.config.json` | 브랜드 값(브랜드 색, 회색 온도, 글꼴, 모서리, 밀도). 브랜드를 바꿀 때 고치는 곳 |
| `otbon/` | 위 값으로 만든 토큰. `npm run otbon:build`가 만든다 (`dev`·`build` 전에도 자동으로 다시 만든다) |
| `DESIGN.md` | 이 브랜드의 디자인 설명서. 코딩 에이전트가 읽는다 |
| `AGENTS.md` | 코딩 에이전트에게 주는 짧은 규칙 |
| `app/layout.tsx` | 글꼴, 브랜드 토큰, 컴포넌트 스타일을 불러온다 |
| `app/providers.tsx` | 토스트처럼 앱 전체를 감싸는 클라이언트 컴포넌트 |
| `app/page.tsx` | 첫 화면 예시. 지우고 시작해도 된다 |

## 브랜드 바꾸기

1. `otbon.config.json`의 값을 고친다.
2. `npm run otbon:build` (또는 `npm run dev`를 다시 켠다)

대비 기준(글자 4.5:1)에 못 미치는 조합이 생기면 `otbon:build`가 알려 준다.

## 라이트·다크

기기 설정을 따른다. 한쪽으로 고정하려면 `<html data-mode="light">` 또는 `data-mode="dark"`.

## 서버 컴포넌트에서

`@otbon/react` 컴포넌트는 모두 클라이언트 컴포넌트(`'use client'`)다. 서버 컴포넌트 안에 그대로 넣어 쓸 수 있고, `onPress` 같은 함수 props를 넘길 때만 그 부분을 클라이언트 컴포넌트로 나눈다.
