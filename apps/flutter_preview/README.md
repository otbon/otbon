# 옷본 Flutter 미리보기

`otbon_flutter` 위젯 26개를 한 화면에서 본다. 웹 Storybook의 '모음', RN 미리보기 앱(`apps/native`)과 같은 내용이다.
예시 테마 4개(기본·금융·커머스·라이프스타일)와 라이트·다크를 위쪽에서 바꾼다.

```sh
cd apps/flutter_preview
flutter run -d chrome                         # 웹
open -a Simulator && flutter run -d ios       # iOS 시뮬레이터
```

예시 테마(`lib/themes/*.g.dart`)는 저장소에 들어 있어 바로 실행된다. 토큰을 바꿨을 때만 다시 만든다.

```sh
pnpm install                                  # 이 앱을 처음 받았을 때 한 번(작업 공간 연결)
pnpm --filter @otbon/flutter-preview build
```

웹은 주소로 고를 수 있다: `?theme=finance&mode=dark&open=sheet` (`open`: sheet·dialog·menu·toast를 열어 둔 채로).

iOS 빌드가 `resource fork, Finder information, or similar detritus not allowed`로 멈추면 저장소가 iCloud Drive로 동기화되는 폴더(예: '데스크탑 및 문서' 동기화를 켠 `~/Documents`) 안에 있어서다. `flutter clean && xattr -cr .`로 안 되면 동기화하지 않는 폴더에 저장소를 복제해 거기서 실행한다.

Xcode 27부터는 Simulator 앱이 Device Hub(`Xcode.app/Contents/Applications/DeviceHub.app`)로 바뀌었다. 시뮬레이터는 `xcrun simctl boot "iPhone 17"`로 켠다.
