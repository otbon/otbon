import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:otbon_flutter/otbon_flutter.dart';

import 'helpers.dart';

void main() {
  test('시간 글자: 24시간 → 오전/오후', () {
    expect(otbonFormatTime('00:05'), '오전 12:05');
    expect(otbonFormatTime('12:00'), '오후 12:00');
    expect(otbonFormatTime('15:30'), '오후 3:30');
  });

  testWidgets('TimePicker: 시트에서 고르고 확인하면 바뀐다', (tester) async {
    String? value;
    await tester.pumpWidget(wrap(SizedBox(
      width: 360,
      child: OtbonTimePicker(label: '공개 시간', defaultValue: '09:00', minuteStep: 10, onChange: (v) => value = v),
    )));
    expect(find.text('오전 9:00'), findsOneWidget);
    await tester.tap(find.text('오전 9:00'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('오후'));
    await tester.pump();
    // 9시가 가운데라 3시는 위로 올려 봐야 보인다
    await tester.dragUntilVisible(find.text('3'), find.byType(ListView).at(1), const Offset(0, 44));
    await tester.pumpAndSettle();
    await tester.tap(find.text('3'));
    await tester.pump();
    await tester.tap(find.text('30'));
    await tester.pump();
    expect(value, isNull);
    await tester.tap(find.text('확인'));
    await tester.pumpAndSettle();
    expect(value, '15:30');
    expect(find.text('오후 3:30'), findsOneWidget);
  });

  testWidgets('TimeColumns: 범위 밖 칸은 누를 수 없다', (tester) async {
    String? value;
    await tester.pumpWidget(wrap(OtbonTimeColumns(value: '10:00', minValue: '09:00', maxValue: '18:00', minuteStep: 30, onChange: (v) => value = v)));
    await tester.tap(find.text('8'), warnIfMissed: false);
    expect(value, isNull);
    expect(find.text('30'), findsOneWidget);
    await tester.tap(find.text('30'));
    expect(value, '10:30');
  });
}
