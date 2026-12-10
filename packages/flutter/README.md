# otbon_flutter

옷본(Otbon) 디자인 시스템의 Flutter 구현. 웹(`@otbon/react`)·React Native(`@otbon/react-native`)와 같은 스펙을 따르고, 브랜드 테마를 바꿔 끼운다. 결정 배경은 [ADR-0014](https://github.com/otbon/otbon/blob/main/docs/adr/0014-flutter-stack.md).

## 설치

새 프로젝트는 시작 템플릿으로 만든다. 브랜드 테마(`lib/otbon_theme.dart`)와 첫 화면까지 들어 있다.

```bash
npm create otbon-app my-app -- --template flutter
```

있는 프로젝트에는 git 의존성으로 넣는다(pub.dev에 올리기 전까지). `ref`는 배포 태그로 고정한다.

```yaml
dependencies:
  otbon_flutter:
    git:
      url: https://github.com/otbon/otbon.git
      path: packages/flutter
      ref: '@otbon/cli@0.2.0'
```

그리고 프로젝트 폴더에서 `npx @otbon/cli init`으로 브랜드 테마를 만든다.

## 쓰기

```dart
import 'package:otbon_flutter/otbon_flutter.dart';
import 'otbon_theme.dart'; // npx @otbon/cli init 이 만든 브랜드 테마 (없으면 기본 테마)

WidgetsApp( // MaterialApp·CupertinoApp도 같다
  color: otbonThemes.light.color.bg.accent,
  builder: (context, child) => OtbonTheme(themes: otbonThemes, child: OtbonToastHost(child: child!)),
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

## 컴포넌트

웹·RN과 같은 46개(1차 26개 + 2차 20개, 웹 전용 SideNav 빼고). 이름은 `Otbon` + 컴포넌트 이름이다.

| 묶음 | 위젯 |
| --- | --- |
| 행동 | `OtbonButton`, `OtbonIconButton`, `OtbonTextButton`, `OtbonSpinner`, `OtbonFab`, `OtbonSplitButton` |
| 입력 | `OtbonTextField`, `OtbonTextArea`, `OtbonSelect`, `OtbonCheckbox`(+`Group`), `OtbonRadioGroup`·`OtbonRadio`, `OtbonSwitch`, `OtbonSearchField`, `OtbonSegmentedControl`, `OtbonSlider`·`OtbonRangeSlider`, `OtbonOtpField`, `OtbonDatePicker`·`OtbonCalendar` |
| 표시 | `OtbonBadge`, `OtbonTagGroup`·`OtbonTag`, `OtbonAvatar`(+`Group`), `OtbonCard`, `OtbonListItem`, `OtbonDivider`, `OtbonRating`, `OtbonAccordion`, `OtbonCarousel`, `OtbonTimeline`, `OtbonTable`, `OtbonFileUpload` |
| 피드백 | `otbonToast`·`OtbonToastHost`, `showOtbonDialog`, `OtbonSkeleton`, `OtbonEmptyState`, `OtbonBanner`, `OtbonProgressBar` |
| 겹침 | `showOtbonBottomSheet`, `OtbonTooltip`, `OtbonMenu`·`showOtbonMenu`, `OtbonPopover`·`showOtbonPopover`, `showOtbonDrawer` |
| 탐색 | `OtbonTopBar`, `OtbonTabBar`, `OtbonTabs`·`OtbonTabPanel`, `OtbonStepper`, `OtbonPagination`, `OtbonBreadcrumb` |

props 이름은 웹·RN과 같다(`onPress`, `onChange`, `isDisabled`, `value`). 비활성은 `isDisabled`로만 정하고, `onPress`를 비워도 비활성이 되지 않는다(스펙 공통 규칙). Flutter 쪽 차이: 창·시트·메뉴는 함수(`show…`)로 연다. Toast는 앱 최상단에 `OtbonToastHost`를 한 번 둔다. 범위 Slider는 `OtbonRangeSlider`(값은 `(double, double)`). 모든 위젯을 [미리보기 앱](https://github.com/otbon/otbon/tree/main/apps/flutter_preview)에서 볼 수 있다.

## 기반

| 이름 | 하는 일 |
| --- | --- |
| `OtbonTheme`, `OtbonThemes`, `OtbonTokens` | 테마 연결, 토큰 |
| `OtbonPressable` | hover·pressed·키보드 포커스 상태, Enter·Space 누르기 |
| `OtbonFocusRing` | 키보드 포커스 표시 |
| `OtbonPathIcon`, `OtbonIcons` | 컴포넌트 안 아이콘(Phosphor 경로) |
| `OtbonTouchTarget` | 보이는 크기는 두고 누르는 영역만 44로 넓히기 |

## 개발

```bash
pnpm --filter @otbon/flutter-workspace build   # 토큰 → lib/src/tokens/*.g.dart
cd packages/flutter && flutter test && flutter analyze
```
