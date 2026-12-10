import 'package:flutter/rendering.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:otbon_flutter/otbon_flutter.dart';

/// 테스트용 앱: Navigator 위에 옷본 테마, 화면 가운데 최대 360 너비(넓힌 터치 영역이 부모 안에 들도록 안쪽에도 Center)
Widget wrap(Widget child, {OtbonThemeMode mode = OtbonThemeMode.light}) => WidgetsApp(
  color: const Color(0xFF000000),
  pageRouteBuilder: <T>(settings, builder) => PageRouteBuilder<T>(settings: settings, pageBuilder: (context, _, _) => builder(context)),
  home: Center(
    child: ConstrainedBox(
      constraints: const BoxConstraints(maxWidth: 360),
      child: Center(child: child),
    ),
  ),
  builder: (context, navigator) => OtbonTheme(mode: mode, child: navigator!),
);

/// 컴포넌트가 스크린리더에 내놓는 노드(바깥의 넓힌 터치 영역 아래 첫 Semantics)
SemanticsNode semanticsOf(WidgetTester tester, Finder component) =>
    tester.getSemantics(find.descendant(of: component, matching: find.byType(Semantics)).first);
