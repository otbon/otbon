import 'package:flutter/widgets.dart';
import 'package:otbon_flutter/otbon_flutter.dart';

/// 테스트용 앱: 옷본 테마 + 가운데 정렬
Widget wrap(Widget child, {OtbonThemeMode mode = OtbonThemeMode.light}) => WidgetsApp(
      color: const Color(0xFF000000),
      builder: (context, _) => OtbonTheme(mode: mode, child: Center(child: child)),
    );
