# my-app

[옷본](https://github.com/otbon/otbon) 디자인 시스템이 연결된 Flutter 앱.

```bash
npm install          # 브랜드 토큰을 만드는 옷본 CLI(처음 한 번)
flutter run          # 켜 둔 시뮬레이터·기기·브라우저에서 연다
```

## 파일

| 파일 | 하는 일 |
| --- | --- |
| `otbon.config.json` | 브랜드 값(브랜드 색, 회색 온도, 글꼴, 모서리, 밀도). 브랜드를 바꿀 때 고치는 곳 |
| `lib/otbon_theme.dart` | 위 값으로 만든 라이트·다크 토큰(`otbonThemes`). `npm run otbon:build`가 만든다 |
| `otbon/` | 같은 토큰의 다른 형식(CSS·JS 등). 웹 화면을 함께 만들 때 쓴다 |
| `DESIGN.md` | 이 브랜드의 디자인 설명서. 코딩 에이전트가 읽는다 |
| `AGENTS.md` | 코딩 에이전트에게 주는 짧은 규칙 |
| `lib/main.dart` | `OtbonTheme`에 브랜드 토큰을 넘긴다. 아래 `Home`은 첫 화면 예시라 지우고 시작해도 된다 |

## 브랜드 바꾸기

1. `otbon.config.json`의 값을 고친다.
2. `npm run otbon:build`
3. 실행 중이면 `R`(핫 리스타트)

대비 기준(글자 4.5:1)에 못 미치는 조합이 생기면 `otbon:build`가 알려 준다.

## 내 위젯에서 토큰 쓰기

```dart
final t = OtbonTheme.of(context);
Text('안녕하세요', style: t.type.bodyLg.copyWith(color: t.color.fg.base));
Container(
  padding: EdgeInsets.all(t.space.lg),
  decoration: BoxDecoration(color: t.color.bg.subtle, borderRadius: BorderRadius.circular(t.radius.card)),
);
```

## 알아 둘 것

- iCloud Drive로 동기화되는 폴더(예: '데스크탑 및 문서' 동기화를 켠 `~/Documents`) 안에서는 iOS 빌드가 서명 단계에서 멈춘다. 동기화하지 않는 폴더에 둔다.
- Xcode 27부터 Simulator 앱은 Device Hub로 바뀌었다. 시뮬레이터는 `xcrun simctl boot "iPhone 17"`로 켠다.
