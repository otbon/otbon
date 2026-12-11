import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:otbon_flutter/otbon_flutter.dart';

import 'helpers.dart';

void main() {
  testWidgets('QuantityPicker: −/+로 바뀌고 끝에서는 막힌다', (tester) async {
    int? value;
    await tester.pumpWidget(wrap(OtbonQuantityPicker(label: '아메리카노 수량', defaultValue: 1, maxValue: 2, onChange: (v) => value = v)));
    await tester.tap(find.bySemanticsLabel('늘리기 아메리카노 수량'));
    await tester.pump();
    expect(value, 2);
    expect(find.text('2'), findsOneWidget);
    await tester.tap(find.bySemanticsLabel('늘리기 아메리카노 수량'), warnIfMissed: false);
    await tester.pump();
    expect(value, 2);
    await tester.tap(find.bySemanticsLabel('줄이기 아메리카노 수량'));
    await tester.pump();
    await tester.tap(find.bySemanticsLabel('줄이기 아메리카노 수량'));
    await tester.pump();
    expect(value, 0);
  });

  testWidgets('QuantityPicker: 크기별 높이는 컨트롤 크기(32/40/48)', (tester) async {
    await tester.pumpWidget(wrap(const Column(children: [
      OtbonQuantityPicker(label: 'a', isLabelHidden: true, size: OtbonQuantityPickerSize.sm),
      OtbonQuantityPicker(label: 'b', isLabelHidden: true),
      OtbonQuantityPicker(label: 'c', isLabelHidden: true, size: OtbonQuantityPickerSize.lg),
    ])));
    final heights = tester.widgetList<OtbonQuantityPicker>(find.byType(OtbonQuantityPicker)).map((w) => tester.getSize(find.byWidget(w)).height).toList();
    expect(heights, [32, 40, 48]);
  });
}
