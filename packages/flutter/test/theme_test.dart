import 'package:flutter/widgets.dart';
import 'package:flutter/services.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:otbon_flutter/otbon_flutter.dart';
import 'package:otbon_flutter/src/foundation/svg_path.dart';

import 'fixtures/client_theme.g.dart' as client;

void main() {
  testWidgets('OtbonTheme: 기기 밝기를 따르고, mode로 고정할 수 있다', (tester) async {
    late OtbonTokens seen;
    Widget app(OtbonThemeMode mode) => MediaQuery(
      data: const MediaQueryData(platformBrightness: Brightness.dark),
      child: OtbonTheme(
        mode: mode,
        child: Builder(
          builder: (context) {
            seen = OtbonTheme.of(context);
            return const SizedBox();
          },
        ),
      ),
    );
    await tester.pumpWidget(app(OtbonThemeMode.system));
    expect(seen, same(otbonDefaultThemes.dark));
    await tester.pumpWidget(app(OtbonThemeMode.light));
    expect(seen, same(otbonDefaultThemes.light));
  });

  test('기본 테마 값: 브랜드 색과 글자 스타일', () {
    final t = otbonDefaultThemes.light;
    expect(t.color.bg.accent, const Color(0xFF3088FF));
    expect(t.button.size.md.height, 40);
    expect(t.type.bodyLg.fontSize, 16);
    expect(t.type.bodyLg.fontFamily, 'packages/otbon_flutter/Pretendard');
    expect(t.type.bodyLg.leadingDistribution, TextLeadingDistribution.even);
  });

  test('고객 프로젝트 형태의 테마 파일(otbon init이 만드는 것)이 같은 값을 만든다', () {
    expect(client.otbonThemes.light.color.bg.accent, otbonDefaultThemes.light.color.bg.accent);
    expect(client.otbonThemes.dark.button.size.xl.height, otbonDefaultThemes.dark.button.size.xl.height);
  });

  test('SVG 경로 해석: 상대 좌표·호·닫기', () {
    final p = parseSvgPath('M10,10h20v20a10,10,0,0,1-20,0Z');
    final b = p.getBounds();
    expect(b.left, closeTo(10, 0.01));
    expect(b.top, closeTo(10, 0.01));
    expect(b.right, closeTo(30, 0.01));
    expect(b.bottom, closeTo(40, 0.5));
  });

  testWidgets('OtbonPressable: Enter로 누르고, 키보드 포커스만 표시한다', (tester) async {
    var pressed = 0;
    OtbonPressState? state;
    final focus = FocusNode();
    await tester.pumpWidget(
      WidgetsApp(
        color: const Color(0xFF000000),
        builder: (context, _) => OtbonTheme(
          child: OtbonPressable(
            focusNode: focus,
            onPressed: () => pressed++,
            builder: (context, s) {
              state = s;
              return const SizedBox(key: Key('target'), width: 40, height: 40);
            },
          ),
        ),
      ),
    );
    await tester.tap(find.byKey(const Key('target')));
    await tester.pump();
    expect(pressed, 1);
    expect(state!.focusVisible, isFalse);

    FocusManager.instance.highlightStrategy = FocusHighlightStrategy.alwaysTraditional;
    focus.requestFocus();
    await tester.pump();
    await tester.pump(); // 포커스 표시는 다음 프레임에 반영된다
    expect(state!.focusVisible, isTrue);
    await tester.sendKeyEvent(LogicalKeyboardKey.enter);
    await tester.pump();
    expect(pressed, 2);
    FocusManager.instance.highlightStrategy = FocusHighlightStrategy.automatic;
  });
}
