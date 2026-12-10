---
"@otbon/tokens": minor
"@otbon/cli": minor
---

Flutter용 Dart 출력을 바꿨다. 고정 상수 클래스(`otbon_tokens.dart`) 대신, `otbon_flutter` 패키지의 `OtbonTokens` 클래스로 만든 값(`otbon_theme.dart`의 `otbonThemes`)을 낸다. Flutter 프로젝트에서 `otbon init`을 하면 `lib/otbon_theme.dart`를 만든다.
