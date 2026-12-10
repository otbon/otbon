import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:otbon_flutter_preview/main.dart';

void main() {
  for (final size in [const Size(0, 0), const Size(411, 914)]) {
    testWidgets('첫 프레임 크기 $size에서도 오류 없이 그린다(Android는 폭 0으로 시작하기도 함)', (tester) async {
      tester.view.physicalSize = size * 2.625;
      tester.view.devicePixelRatio = 2.625;
      tester.view.padding = const FakeViewPadding(top: 142, bottom: 63);
      addTearDown(tester.view.reset);
      await tester.pumpWidget(const PreviewApp());
      await tester.pump(const Duration(seconds: 1));
      tester.view.physicalSize = const Size(1080, 2424);
      await tester.pump(const Duration(seconds: 1));
    });
  }
}
