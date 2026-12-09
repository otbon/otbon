# 옷본 쓰기

옷본은 옷을 재단할 때 대는 종이 본이다. 본 하나로 원단만 바꿔 여러 벌을 만들듯, 하나의 뼈대(토큰·컴포넌트 스펙)에 브랜드 값 다섯 개만 바꿔 서로 다른 서비스를 만든다.

## 구조

옷본은 세 층으로 되어 있다.

1. **옷본 저장소**: 색·크기 값의 원본(`tokens/`)과 컴포넌트 코드, 스펙, 결정 기록이 있는 곳.
2. **npm 패키지**: 저장소에서 필요한 부분만 묶어 올린 것. 고객 프로젝트는 저장소 전체가 아니라 패키지만 받는다.
3. **고객 프로젝트**: 외주 앱이나 내 서비스. 패키지를 설치하고, 그 프로젝트의 브랜드 값으로 토큰을 만든다.

| 패키지 | 들어 있는 것 | 고객 프로젝트에서 |
| --- | --- | --- |
| `@otbon/react` | 웹 컴포넌트 27개 | 화면에 가져다 쓴다 |
| `@otbon/react-native` | 앱 컴포넌트 26개 | 화면에 가져다 쓴다 |
| `@otbon/tokens` | 색·글자·간격·모서리 값. 웹 CSS 변수, React Native 객체, Flutter Dart, DESIGN.md | 직접 쓰기보다 `@otbon/cli`가 쓴다 |
| `@otbon/cli` | `otbon` 명령 | 프로젝트 전용 토큰을 만든다 |
| `create-otbon-app` | 시작 템플릿 | 새 프로젝트를 만든다 |

### 컴포넌트는 색을 모르고 이름만 안다

`@otbon/react`의 Button 코드에는 `#3088ff` 같은 색이 없다. "브랜드 배경색(`--ob-color-bg-accent`)을 써라"라는 **이름**만 있다. 그 이름에 어떤 색을 넣을지는 토큰 파일이 정한다.

그래서 토큰 파일만 바꿔 끼우면 같은 Button이 A사에서는 초록, B사에서는 주황이 된다. 컴포넌트 코드는 그대로다. `otbon init`이 하는 일이 바로 그 **바꿔 끼울 토큰 파일**을 고객 프로젝트 안에 만드는 것이다. 위 메뉴의 팔레트 단추로 이 사이트의 테마를 바꿔 보면 같은 원리를 볼 수 있다.

## 새 프로젝트

```bash
npm create otbon-app
```

폴더 이름, 템플릿, 브랜드 값을 차례로 묻고 바로 실행할 수 있는 프로젝트를 만든다.

| 템플릿 | 쓰는 곳 |
| --- | --- |
| `vite-react` | 웹 앱(SPA), React + Vite |
| `next` | 웹 사이트, Next.js App Router |
| `expo` | iOS·Android 앱, Expo(React Native) |

템플릿에는 옷본 연결, 브랜드 토큰, 글꼴(Pretendard), 라이트·다크, 첫 화면 예시가 들어 있다.

## 이미 있는 프로젝트

```bash
npm i @otbon/react          # 앱이면 @otbon/react-native
npm i -D @otbon/cli
npx otbon init              # 브랜드 색·회색 온도·모서리·밀도를 묻는다
```

프로젝트에 이런 파일이 생긴다.

```
otbon.config.json   브랜드 값. 사람이 고치는 곳은 여기뿐
otbon/dist/         이 브랜드로 만든 토큰 (CSS, React Native, Dart)
DESIGN.md           이 브랜드의 디자인 설명서 (AI 코딩 도구가 읽는다)
```

`otbon/`과 `DESIGN.md`는 프로젝트 저장소에 커밋한다. CI나 팀원 컴퓨터에서 명령을 다시 돌리지 않아도 앱이 빌드된다([ADR-0012](../../../docs/adr/0012-client-project-setup.md)).

## 불러오기

### 웹

앱 진입점에서 이 프로젝트의 토큰과 컴포넌트 스타일을 불러온다.

```tsx
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import './otbon/dist/css/tokens.css';   // 이 프로젝트의 브랜드
import '@otbon/react/styles.css';       // 컴포넌트 스타일
import { Button } from '@otbon/react';

<Button onPress={save}>저장</Button>
```

- 라이트·다크는 기기 설정을 따른다. 한쪽으로 고정하려면 `<html data-mode="dark">`.
- 컴포넌트는 모두 클라이언트 컴포넌트(`'use client'`)라 Next.js 서버 컴포넌트에서도 그대로 불러 쓴다.

### React Native

```tsx
import { OtbonProvider, Button } from '@otbon/react-native';
import themes from './otbon/dist/native';

<OtbonProvider themes={themes}>
  <Button onPress={save}>저장</Button>
</OtbonProvider>
```

- 글꼴은 `expo-font`로 Pretendard 네 굵기(`Pretendard-Regular`·`Medium`·`SemiBold`·`Bold`)를 넣는다.
- 내 컴포넌트에서는 `useOtbon()`이 주는 `t`(토큰)와 `text()`(글자 스타일)를 쓴다.

## 브랜드 바꾸기

1. `otbon.config.json`의 값을 고친다.
2. `npm run otbon:build`

대비 기준(글자 4.5:1)에 못 미치는 조합이 생기면 알려 준다. 값마다 무엇이 바뀌는지는 [브랜드 테마](theme.md)에 있다.

## 지금 상태

- 패키지는 아직 npm에 올리기 전(버전 0.0.0)이다. 지금은 옷본 저장소 안에서 시작 템플릿을 실행해 볼 수 있다: `pnpm starter:vite`, `pnpm starter:next`, `pnpm starter:expo`.
- Flutter 패키지는 Phase 7, Android 기기 확인은 Phase 9에 한다.
