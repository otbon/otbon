import 'package:flutter/widgets.dart';

import 'tokens/default_theme.g.dart';
import 'tokens/otbon_tokens.g.dart';

/// 밝기 고르기. 기본은 기기 설정을 따른다.
enum OtbonThemeMode { system, light, dark }

/// 한 브랜드의 라이트·다크 토큰 두 벌. `otbon init`이 만든 `otbon_theme.dart`의 `otbonThemes`가 이 타입이다.
@immutable
class OtbonThemes {
  const OtbonThemes({required this.light, required this.dark});

  final OtbonTokens light;
  final OtbonTokens dark;

  OtbonTokens of(Brightness brightness) => brightness == Brightness.dark ? dark : light;
}

/// 앱 최상단에 하나 둔다. 밝기에 맞는 토큰을 아래 위젯에 내려준다(웹의 tokens.css, RN의 OtbonProvider와 같은 역할).
///
/// ```dart
/// WidgetsApp(  // MaterialApp·CupertinoApp도 같다
///   color: otbonThemes.light.color.bg.accent,
///   builder: (context, child) => OtbonTheme(themes: otbonThemes, child: child!),
///   ...
/// )
/// ```
class OtbonTheme extends StatelessWidget {
  const OtbonTheme({super.key, this.themes = otbonDefaultThemes, this.mode = OtbonThemeMode.system, required this.child});

  /// 브랜드 테마. 없으면 옷본 기본 테마
  final OtbonThemes themes;
  final OtbonThemeMode mode;
  final Widget child;

  /// 지금 밝기의 토큰. 위쪽에 [OtbonTheme]이 없으면 오류를 낸다.
  static OtbonTokens of(BuildContext context) {
    final scope = context.dependOnInheritedWidgetOfExactType<_OtbonScope>();
    assert(scope != null, '[otbon] 앱 최상단에 OtbonTheme이 필요합니다. 예: WidgetsApp(builder: (context, child) => OtbonTheme(child: child!))');
    return scope!.tokens;
  }

  /// 지금 밝기
  static Brightness brightnessOf(BuildContext context) {
    return context.dependOnInheritedWidgetOfExactType<_OtbonScope>()?.brightness ?? Brightness.light;
  }

  @override
  Widget build(BuildContext context) {
    final brightness = switch (mode) {
      OtbonThemeMode.light => Brightness.light,
      OtbonThemeMode.dark => Brightness.dark,
      OtbonThemeMode.system => MediaQuery.maybePlatformBrightnessOf(context) ?? Brightness.light,
    };
    final t = themes.of(brightness);
    return _OtbonScope(
      tokens: t,
      brightness: brightness,
      child: DefaultTextStyle.merge(
        style: t.type.bodyMd.copyWith(color: t.color.fg.base),
        child: IconTheme.merge(
          data: IconThemeData(color: t.color.fg.base, size: t.size.icon.md),
          child: child,
        ),
      ),
    );
  }
}

/// Navigator 위에 뜨는 면(BottomSheet·Menu·Tooltip)이 [InheritedTheme.capture]로 테마를 그대로 가져가게 한다.
class _OtbonScope extends InheritedTheme {
  const _OtbonScope({required this.tokens, required this.brightness, required super.child});

  final OtbonTokens tokens;
  final Brightness brightness;

  @override
  Widget wrap(BuildContext context, Widget child) => _OtbonScope(
    tokens: tokens,
    brightness: brightness,
    child: DefaultTextStyle.merge(
      style: tokens.type.bodyMd.copyWith(color: tokens.color.fg.base),
      child: IconTheme.merge(
        data: IconThemeData(color: tokens.color.fg.base, size: tokens.size.icon.md),
        child: child,
      ),
    ),
  );

  @override
  bool updateShouldNotify(_OtbonScope old) => old.tokens != tokens || old.brightness != brightness;
}
