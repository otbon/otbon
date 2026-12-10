# otbon_flutter

옷본(Otbon) 디자인 시스템의 Flutter 구현. 웹(`@otbon/react`)·React Native(`@otbon/react-native`)와 같은 스펙을 따르고, 브랜드 테마를 바꿔 끼운다. 결정 배경은 [ADR-0014](https://github.com/otbon/otbon/blob/main/docs/adr/0014-flutter-stack.md).

> 진행 중(Phase 7). 지금은 테마·토큰·상태 처리 기반만 있다. 컴포넌트는 차례로 더한다.

## 설치

pub.dev에 올리기 전까지는 git 의존성으로 쓴다.

```yaml
dependencies:
  otbon_flutter:
    git:
      url: https://github.com/otbon/otbon.git
      path: packages/flutter
```

## 쓰기

```dart
import 'package:otbon_flutter/otbon_flutter.dart';
import 'otbon_theme.dart'; // npx @otbon/cli init 이 만든 브랜드 테마 (없으면 기본 테마)

WidgetsApp( // MaterialApp·CupertinoApp도 같다
  color: otbonThemes.light.color.bg.accent,
  builder: (context, child) => OtbonTheme(themes: otbonThemes, child: child!),
  // ...
);

// 위젯 안에서
final t = OtbonTheme.of(context);
Text('안녕하세요', style: t.type.bodyLg.copyWith(color: t.color.fg.base));
```

- 토큰 이름은 RN과 같다(`t.color.bg.accent`, `t.button.size.md.height`). Dart 예약어와 겹치는 `default`는 `base`, `switch`는 `toggle`로 부른다.
- 밝기는 기기 설정을 따른다. `OtbonTheme(mode: OtbonThemeMode.dark)`로 고정할 수 있다.
- 글꼴 Pretendard(400·500·600·700)가 패키지에 들어 있다. 따로 넣지 않아도 된다(SIL OFL 1.1, `fonts/OFL.txt`).
- 컴포넌트는 Material·Cupertino 없이 위젯 계층(`package:flutter/widgets.dart`) 위에 그린다. MaterialApp 안에서도 그대로 쓴다.

## 기반

| 이름 | 하는 일 |
| --- | --- |
| `OtbonTheme`, `OtbonThemes`, `OtbonTokens` | 테마 연결, 토큰 |
| `OtbonPressable` | hover·pressed·키보드 포커스 상태, Enter·Space 누르기 |
| `OtbonFocusRing` | 키보드 포커스 표시 |
| `OtbonPathIcon` | 컴포넌트 안 아이콘(Phosphor 경로) |

## 개발

```bash
pnpm --filter @otbon/flutter-workspace build   # 토큰 → lib/src/tokens/*.g.dart
cd packages/flutter && flutter test && flutter analyze
```
