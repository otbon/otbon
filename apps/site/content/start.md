# 옷본 쓰기

옷본은 옷을 지을 때 대는 종이 본이에요. 본 하나로 원단만 바꿔 여러 벌을 짓듯, 하나의 뼈대(토큰과 컴포넌트)에 브랜드 값 다섯 개만 바꿔 서로 다른 서비스를 만들어요.

## 구조

옷본은 세 층으로 되어 있어요.

1. **옷본 저장소**: 색·크기 값의 원본과 컴포넌트 코드, 스펙이 있는 곳이에요.
2. **패키지**: 저장소에서 필요한 부분만 묶어 npm(웹·React Native)과 pub.dev(Flutter)에 올린 것이에요. 내 프로젝트는 저장소 전체가 아니라 패키지만 받아요.
3. **내 프로젝트**: 외주 앱이나 내 서비스예요. 패키지를 설치하고, 그 프로젝트의 브랜드 값으로 토큰을 만들어요.

| 패키지 | 들어 있는 것 | 내 프로젝트에서 |
| --- | --- | --- |
| `@otbon/react` | 웹 컴포넌트 47개 | 화면에 가져다 써요 |
| `@otbon/react-native` | 앱 컴포넌트 46개 | 화면에 가져다 써요 |
| `otbon_flutter`(pub.dev) | Flutter 위젯 46개 | 화면에 가져다 써요 |
| `@otbon/tokens` | 색·글자·간격·모서리 값. 웹 CSS 변수, React Native 객체, Flutter Dart, DESIGN.md | 직접 쓰기보다 `@otbon/cli`가 써요 |
| `@otbon/cli` | `otbon` 명령 | 프로젝트 전용 토큰을 만들어요 |
| `create-otbon-app` | 시작 템플릿 | 새 프로젝트를 만들어요 |

### 컴포넌트는 색을 모르고 이름만 알아요

`@otbon/react`의 Button 코드에는 `#3088ff` 같은 색이 없어요. "브랜드 배경색(`--ob-color-bg-accent`)을 써라"라는 **이름**만 있어요. 그 이름에 어떤 색을 넣을지는 토큰 파일이 정해요.

그래서 토큰 파일만 바꿔 끼우면 같은 Button이 A사에서는 초록, B사에서는 주황이 돼요. 컴포넌트 코드는 그대로예요. `otbon init`이 하는 일이 바로 이 **바꿔 끼울 토큰 파일**을 내 프로젝트 안에 만드는 거예요. 위쪽 팔레트 단추로 이 사이트의 테마를 바꿔 보면 같은 원리를 볼 수 있어요.

## 새 프로젝트

```bash
npm create otbon-app
```

폴더 이름, 템플릿, 브랜드 값을 차례로 묻고, 바로 실행할 수 있는 프로젝트를 만들어요.

| 템플릿 | 쓰는 곳 |
| --- | --- |
| `vite-react` | 웹 앱(SPA), React + Vite |
| `next` | 웹 사이트, Next.js App Router |
| `expo` | iOS·Android 앱, Expo(React Native) |
| `flutter` | iOS·Android 앱, Flutter |

템플릿에는 옷본 연결, 브랜드 토큰, 글꼴(Pretendard), 라이트·다크, 첫 화면 예시가 들어 있어요.

## 이미 있는 프로젝트

```bash
npm i @otbon/react          # React Native 앱이면 @otbon/react-native
npm i -D @otbon/cli
npx otbon init              # 브랜드 색·회색 온도·모서리·밀도를 물어봐요
```

프로젝트에 이런 파일이 생겨요.

```
otbon.config.json   브랜드 값. 사람이 고치는 곳은 여기뿐이에요
otbon/dist/         이 브랜드로 만든 토큰 (CSS, React Native, Dart)
DESIGN.md           이 브랜드의 디자인 설명서 (AI 코딩 도구가 읽어요)
```

Flutter 앱이면 `flutter pub add otbon_flutter`로 위젯을 받고, 같은 폴더에서 `npx @otbon/cli init`을 하면 `lib/otbon_theme.dart`가 함께 생겨요(Node.js가 필요해요).

`otbon/`과 `DESIGN.md`는 프로젝트 저장소에 함께 커밋하세요. CI나 팀원 컴퓨터에서 명령을 다시 돌리지 않아도 앱이 빌드돼요.

## 불러오기

### 웹

앱 진입점에서 이 프로젝트의 토큰과 컴포넌트 스타일을 불러와요.

```tsx
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css';
import './otbon/dist/css/tokens.css';   // 이 프로젝트의 브랜드
import '@otbon/react/styles.css';       // 컴포넌트 스타일
import { Button } from '@otbon/react';

<Button onPress={save}>저장</Button>
```

- 라이트·다크는 기기 설정을 따라요. 한쪽으로 고정하려면 `<html data-mode="dark">`처럼 적어요.
- 컴포넌트는 모두 클라이언트 컴포넌트(`'use client'`)라서, Next.js 서버 컴포넌트에서도 그대로 불러 쓸 수 있어요.

### React Native

```tsx
import { OtbonProvider, Button } from '@otbon/react-native';
import themes from './otbon/dist/native';

<OtbonProvider themes={themes}>
  <Button onPress={save}>저장</Button>
</OtbonProvider>
```

- 글꼴은 `expo-font`로 Pretendard 네 굵기(`Pretendard-Regular`·`Medium`·`SemiBold`·`Bold`)를 넣어요.
- 직접 만드는 컴포넌트에서는 `useOtbon()`이 주는 `t`(토큰)와 `text()`(글자 스타일)를 써요.

### Flutter

```dart
import 'package:otbon_flutter/otbon_flutter.dart';
import 'otbon_theme.dart'; // otbon init 이 만든 이 프로젝트의 브랜드

WidgetsApp(
  color: otbonThemes.light.color.bg.accent,
  builder: (context, child) => OtbonTheme(themes: otbonThemes, child: OtbonToastHost(child: child!)),
  // ...
);

OtbonButton(label: '저장', onPress: save);
```

- 위젯 이름은 `Otbon` + 컴포넌트 이름이에요(`OtbonButton`, `OtbonTextField`). props 이름은 웹·React Native와 같아요.
- Material·Cupertino 위젯을 감싸지 않아서 `MaterialApp`·`CupertinoApp`·`WidgetsApp` 어디에나 넣을 수 있어요.

## 브랜드 바꾸기

1. `otbon.config.json`의 값을 고쳐요.
2. `npm run otbon:build`를 실행해요.

글자가 바탕과 잘 구분되지 않는 조합(대비 4.5:1 미만)이 생기면 알려 줘요. 값마다 무엇이 바뀌는지는 [브랜드 테마](theme.md)에 있어요.

## 지금 상태

- 지금은 0.x 버전이에요. 1.0 전까지는 0.2 → 0.3처럼 가운데 숫자가 바뀔 때 쓰는 법이 바뀔 수 있어요. 바뀐 점은 패키지마다 `CHANGELOG.md`에 적어요. npm 패키지와 `otbon_flutter`는 같은 버전 번호를 써요.
- `@otbon/cli`와 `create-otbon-app`은 Node.js 22 이상에서 돌아가요.
- iOS(기기·시뮬레이터)에서 확인했어요. Android 확인은 1.0 전에 해요.
