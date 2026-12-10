# 이 프로젝트에서 화면을 만들 때

- 디자인 규칙은 `DESIGN.md`를 따른다. 색·글자·간격·모서리 값과 컴포넌트 쓰임새가 모두 거기 있다.
- 화면 요소는 `otbon_flutter` 위젯(`OtbonButton`, `OtbonTextField` …)을 먼저 쓴다. 없는 것만 직접 만든다.
- Material·Cupertino 위젯을 섞지 않는다. 옷본 위젯은 `package:flutter/widgets.dart`만으로 만들어져 있다.
- 직접 만드는 위젯은 `OtbonTheme.of(context)`가 주는 토큰(`t.color…`, `t.space…`, `t.type…`)만 쓴다. `Color(0x…)`, 숫자 크기를 직접 적지 않는다.
- 브랜드 값은 `otbon.config.json`에만 있다. `otbon/`, `lib/otbon_theme.dart`, `DESIGN.md`는 `npm run otbon:build`가 만드는 파일이라 직접 고치지 않는다.
