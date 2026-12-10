# 옷본 Flutter 미리보기

`otbon_flutter` 위젯 26개를 한 화면에서 본다. 웹 Storybook의 '모음', RN 미리보기 앱(`apps/native`)과 같은 내용이다.
예시 테마 4개(기본·금융·커머스·라이프스타일)와 라이트·다크를 위쪽에서 바꾼다.

```sh
pnpm --filter @otbon/flutter-preview build   # 예시 테마를 lib/themes/*.g.dart로 만든다
cd apps/flutter_preview
flutter run -d chrome                         # 웹
open -a Simulator && flutter run -d ios       # iOS 시뮬레이터
```

웹은 주소로 고를 수 있다: `?theme=finance&mode=dark&open=sheet` (`open`: sheet·dialog·menu·toast를 열어 둔 채로).
