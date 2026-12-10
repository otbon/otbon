import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:otbon_flutter/otbon_flutter.dart';

import 'helpers.dart';

void main() {
  testWidgets('Slider: 누른 자리로, 값 글자를 스크린리더가 읽고 늘리기·줄이기가 된다', (tester) async {
    final semantics = tester.ensureSemantics();
    final changes = <double>[];
    final ends = <double>[];
    await tester.pumpWidget(
      wrap(
        SizedBox(
          width: 224,
          child: OtbonSlider(label: '음량', formatValue: (v) => '${v.toInt()}%', onChange: changes.add, onChangeEnd: ends.add),
        ),
      ),
    );
    // 움직이는 길이 = 224 - 24 = 200. 가운데(12 + 100)
    final track = find.byType(GestureDetector).first;
    final left = tester.getTopLeft(track);
    await tester.tapAt(left + Offset(112, tester.getSize(track).height / 2));
    await tester.pump();
    expect(changes.last, 50);
    expect(ends.last, 50);
    final node = tester.getSemantics(find.bySemanticsLabel('음량').last);
    expect(node.value, '50%');
    expect(node.increasedValue, '51%');
    tester.semantics.increase(find.semantics.byLabel('음량'));
    await tester.pump();
    expect(changes.last, 51);
    semantics.dispose();
  });

  testWidgets('RangeSlider: 가까운 손잡이를 옮기고, 키보드로도 움직인다', (tester) async {
    final semantics = tester.ensureSemantics();
    (double, double)? last;
    await tester.pumpWidget(
      wrap(
        SizedBox(width: 224, child: OtbonRangeSlider(label: '가격', defaultValue: (20, 80), onChange: (v) => last = v)),
      ),
    );
    final track = find.byType(GestureDetector).first;
    await tester.tapAt(tester.getTopLeft(track) + Offset(12 + 170, tester.getSize(track).height / 2));
    await tester.pump();
    expect(last, (20.0, 85.0));
    expect(find.bySemanticsLabel('가격 최소'), findsOneWidget);
    semantics.dispose();
  });

  testWidgets('OtpField: 숫자만 받고, 다 채우면 onComplete', (tester) async {
    String? done;
    final changes = <String>[];
    await tester.pumpWidget(wrap(OtbonOtpField(label: '인증번호', length: 4, onChange: changes.add, onComplete: (v) => done = v)));
    await tester.enterText(find.byType(EditableText), '12a3');
    await tester.pump();
    expect(changes.last, '123');
    expect(find.text('3'), findsOneWidget);
    expect(done, isNull);
    await tester.enterText(find.byType(EditableText), '482 913');
    await tester.pump();
    expect(done, '4829');
    final editable = tester.widget<EditableText>(find.byType(EditableText));
    expect(editable.autofillHints, contains(AutofillHints.oneTimeCode));
  });

  testWidgets('Stepper: 단계마다 이름에 상태를 붙인다', (tester) async {
    final semantics = tester.ensureSemantics();
    await tester.pumpWidget(
      wrap(
        const SizedBox(
          width: 320,
          child: OtbonStepper(
            currentIndex: 1,
            steps: [OtbonStepperStep(label: '약관 동의'), OtbonStepperStep(label: '본인 인증'), OtbonStepperStep(label: '정보 입력')],
          ),
        ),
      ),
    );
    expect(find.bySemanticsLabel('1단계 약관 동의, 완료'), findsOneWidget);
    expect(find.bySemanticsLabel('2단계 본인 인증, 현재 단계'), findsOneWidget);
    expect(find.bySemanticsLabel('3단계 정보 입력'), findsOneWidget);
    semantics.dispose();
  });

  testWidgets('Rating: 누른 별까지, 늘리기, 읽기 전용은 한 이름', (tester) async {
    final semantics = tester.ensureSemantics();
    final changes = <double>[];
    await tester.pumpWidget(
      wrap(
        Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            OtbonRating(defaultValue: 3, onChange: changes.add),
            const OtbonRating(isReadOnly: true, value: 4.5, isValueShown: true, count: 1280),
          ],
        ),
      ),
    );
    final node = tester.getSemantics(find.bySemanticsLabel('별점'));
    expect(node.value, '5점 만점 중 3점');
    // md: 별 24, 사이 4. 둘째 별 왼쪽 끝 근처(30)도 2점
    final stars = find.byType(GestureDetector).first;
    await tester.tapAt(tester.getTopLeft(stars) + Offset(30, tester.getSize(stars).height / 2));
    await tester.pump();
    expect(changes.last, 2);
    tester.semantics.increase(find.semantics.byLabel('별점'));
    await tester.pump();
    expect(changes.last, 3);
    expect(find.bySemanticsLabel('별점 5점 만점에 4.5점, 1,280개'), findsOneWidget);
    expect(find.text('(1,280)'), findsOneWidget);
    semantics.dispose();
  });
}
