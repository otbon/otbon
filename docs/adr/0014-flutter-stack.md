# ADR-0014: Flutter는 위젯 계층 위에 직접 그리고, 토큰은 타입이 있는 Dart 객체로 넘긴다

- 상태: 확정
- 날짜: 2026-12-10

## 상황

Phase 7은 세 번째 구현인 Flutter(`otbon_flutter`)다. 웹(@otbon/react)·React Native(@otbon/react-native)와 같은 스펙(`docs/specs`)을 따라야 하고, 브랜드 테마(`otbon init`)도 그대로 받아야 한다.

지금까지 토큰 빌드가 내던 Dart 파일(`dist/dart/otbon_tokens.dart`)은 고정된 상수 클래스(`OtbonSpace.lg`, `OtbonType.bodyLg` 등)였다. 이 구조에는 세 가지 문제가 있다.

- 브랜드마다 다른 값(모서리, 밀도, 글꼴)을 앱이 돌아가는 중에 바꿀 수 없다.
- 컴포넌트 토큰(버튼 높이·여백 등)이 없다.
- 고객 프로젝트가 만든 파일과 패키지가 같은 이름의 클래스를 각자 정의하면 서로 부딪친다.

## 결정

1. **패키지**: `packages/flutter`(Dart 패키지 이름 `otbon_flutter`).
   - 처음에는 git 의존성으로 썼고, 0.3.0부터 pub.dev에 올린다(ADR-0006 고친 것).
   - (0.3.0 전까지) 태그는 Changesets가 npm 배포 때 만드는 `@otbon/cli@<버전>`을 썼고, 시작 템플릿이 이 태그로 고정했다. 지금은 시작 템플릿도 pub.dev 버전을 받는다.
   - 최소 버전은 Dart 3.8 / Flutter 3.32이다. 검사는 지금 안정판(3.50)으로 한다.
2. **토큰은 타입이 있는 객체로 넘긴다**
   - 토큰 빌드가 Dart 파일 두 개를 만든다.
     - `otbon_tokens.g.dart`: 토큰 트리 모양의 클래스들(`OtbonTokens` → `.color.bg.accent`, `.button.size.md.height` …). 모양은 모든 브랜드가 같으므로 패키지에 한 번만 들어간다.
     - `otbon_theme.dart`: 그 클래스로 만든 값(`OtbonThemes(light: …, dark: …)`). 패키지에는 기본 테마가, 고객 프로젝트에는 `otbon init`이 만든 브랜드 테마가 들어간다.
   - 쓰는 법은 RN의 `useOtbon().t`와 같다: `OtbonTheme.of(context).button.size.md.height`.
   - 토큰 경로는 RN과 같은 이름(camelCase)을 쓴다. Dart 예약어와 겹치는 이름만 바꾼다: `default`는 `base`, `switch`는 `toggle`.
   - 값의 타입:

     | 토큰 | Dart 타입 |
     | --- | --- |
     | 색 | `Color` |
     | 크기 | `double` |
     | 시간 | `Duration` |
     | 곡선 | `Cubic` |
     | 그림자 | `List<BoxShadow>` |
     | 글자 묶음 | `TextStyle` |
3. **테마 연결**: 앱 최상단에 `OtbonTheme(themes:, mode:, child:)`를 하나 둔다. RN의 `OtbonProvider`와 같은 역할이다.
   - 밝기는 기본이 기기 설정이고, `light`나 `dark`로 고정할 수 있다.
   - `MaterialApp`·`CupertinoApp`·`WidgetsApp` 어느 것 안에서도 동작한다.
4. **컴포넌트는 위젯 계층(`package:flutter/widgets.dart`) 위에 직접 그린다**
   - Flutter 3.47부터 Material·Cupertino는 SDK 밖 패키지(`material_ui`, `cupertino_ui`)로 옮겨 가는 중이고, SDK 안 `material.dart`·`cupertino.dart`는 '더 쓰지 말 것'으로 표시됐다. 옷본은 둘 중 어느 것에도 기대지 않는다.
   - Material·Cupertino 위젯의 모양을 고쳐 쓰지 않는다. 기본 모양과 상태 색이 스펙과 달라서, 고친 부분보다 남는 차이가 더 많다.
   - 플랫폼 동작은 Flutter 것을 그대로 쓴다: 글자 선택 핸들, 복사·붙여넣기 메뉴, 스크롤 물리, 키보드.
   - 글자 선택 손잡이와 복사·붙여넣기 메뉴처럼 Material·Cupertino가 그려 주던 조각은 위젯 계층 API(`TextSelectionControls`, `SystemContextMenu`)로 직접 만든다. 의존성이 늘지 않는다.
5. **상태 그리기**: `OtbonPressable` 하나로 통일한다.
   - hover, pressed, 키보드 포커스(`focusVisible`)를 알려 준다. RN의 `Press`, 웹 React Aria의 data 속성과 같은 역할이다.
   - 상태 색은 스펙의 규칙대로 반투명 층(`color.state.*`)을 겹쳐 그린다.
   - 포커스 표시는 키보드로 왔을 때만 둔다(`FocusHighlightMode.traditional`).
6. **접근성**: `Semantics`로 역할, 이름, 상태(선택·사용 불가·펼침)를 붙인다.
   - 터치 영역은 `size.touch-min`(44) 이상을 보장한다.
   - 기기의 '동작 줄이기'(`MediaQuery.disableAnimations`)가 켜져 있으면 움직임 대신 투명도만 바꾼다.
7. **글꼴**: Pretendard 정적 글꼴 4개(400·500·600·700, OFL)를 패키지에 넣는다.
   - 앱은 아무것도 하지 않아도 된다.
   - 브랜드 글꼴을 쓰는 테마는 앱이 그 글꼴을 넣는다. 한글은 패키지의 Pretendard로 이어진다(`fontFamilyFallback`).
8. **아이콘**: 컴포넌트 안의 아이콘(닫기, 펼치기, 체크 등)은 RN처럼 Phosphor 경로(SVG path)를 그대로 옮겨 그린다. 경로 해석기를 패키지 안에 둬서 아이콘 패키지 의존성을 두지 않는다. 앱이 넘기는 아이콘은 어떤 위젯이든 받는다(`Widget icon`). 크기와 색은 `IconTheme`로 내려준다.
9. **글자 줄 높이**: `TextStyle.height`(배수)에 `leadingDistribution: TextLeadingDistribution.even`을 함께 준다. 줄 높이가 늘어난 만큼을 위아래로 똑같이 나눠, 입력칸 안 글자가 아래로 처지지 않게 한다(RN에서 고친 문제와 같은 문제다).
10. **고객 프로젝트**: `otbon init`이 `pubspec.yaml`을 보면 Flutter 프로젝트로 판단한다.
    - 기본 출력 위치를 `lib/otbon/`으로 바꾼다. Dart는 `lib/` 밖의 파일을 패키지 경로로 가져올 수 없기 때문이다.
    - `otbon_theme.dart`를 앱에 넘기는 법을 안내한다.
11. **검사**
    - 위젯 테스트(`flutter test`): 역할, 상태, 동작을 본다.
    - `flutter analyze`(`flutter_lints`): 코드 규칙을 본다.
    - 미리보기 앱(`apps/flutter_preview`): 웹으로 빌드해서 라이트·다크·브랜드 테마를 화면으로 확인한다. 실제 iOS 기기 확인은 미리보기 앱을 Mac에서 실행해 한다.
    - 미리보기 앱 테스트는 앱 전체를 iPhone 크기로 그리고 스크롤한다. 시뮬레이터처럼 접근성 정보를 켠 채로 돌아서, 접근성 역할 검사(탭 목록 아래는 탭만 등)에 걸리는 실수를 잡는다.

## 검토한 대안

- **Material 3 위젯 위에 ThemeExtension만 입히기**
  - 빠르다. 하지만 Material의 상태 표시(물결 번짐), 높이, 크기 규칙이 남아 웹·RN과 모양이 갈린다.
  - 스펙의 상태 규칙(반투명 층, 키보드 포커스에만 링)을 지키려면 결국 대부분을 다시 그려야 한다.
- **고정 상수 클래스(지금의 Dart 출력) 유지**
  - 쓰기는 간단하다. 하지만 테마를 바꿀 수 없고, 브랜드 파일과 패키지가 같은 클래스 이름으로 부딪친다.
- **`phosphor_flutter` 의존성**
  - 아이콘 전체를 쓸 수 있다. 하지만 마지막 배포가 2024년이고, 컴포넌트 안에서 쓰는 아이콘은 일곱 개뿐이다.
  - 앱이 Phosphor를 쓰고 싶으면 앱이 직접 넣으면 된다.

## 결과

- 브랜드를 바꾸면 `otbon_theme.dart` 한 파일만 바뀐다. 컴포넌트 코드는 그대로다(웹·RN과 같은 원리).
- 기존 고정 상수 Dart 출력(`otbon_tokens.dart`)은 없앤다. 0.x라 바꿀 수 있고, 아직 쓰는 곳이 없다.
- Android 기기 확인은 다른 플랫폼과 함께 Phase 9에 한다.

## 고친 것 (2026-12-13)

- 0.3.0부터 pub.dev에 올리고 있다. 시작 템플릿(`--template flutter`)도 git 태그 대신 pub.dev 버전을 받는다.
- Android 기기 확인은 Phase 9에서 마쳤다(달력 시트 높이, 이미지 테두리, 뒤로 가기 등을 고쳤다).
