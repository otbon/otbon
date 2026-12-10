import 'dart:ui' show CheckedState;
import 'package:flutter/semantics.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:otbon_flutter/otbon_flutter.dart';

import 'helpers.dart';

void main() {
  testWidgets('SearchField: 입력·검색·지우기·취소', (tester) async {
    final changes = <String>[];
    String? submitted;
    var cancelled = false;
    await tester.pumpWidget(
      wrap(
        SizedBox(
          width: 360,
          child: OtbonSearchField(onChange: changes.add, onSubmit: (v) => submitted = v, onCancel: () => cancelled = true),
        ),
      ),
    );
    expect(find.text('취소'), findsNothing);
    await tester.enterText(find.byType(EditableText), '옷본');
    await tester.pump();
    expect(changes.last, '옷본');
    expect(find.text('취소'), findsOneWidget);
    await tester.testTextInput.receiveAction(TextInputAction.search);
    expect(submitted, '옷본');
    await tester.tap(find.bySemanticsLabel('지우기'));
    await tester.pump();
    expect(changes.last, '');
    await tester.tap(find.text('취소'));
    expect(cancelled, isTrue);
  });

  testWidgets('SegmentedControl: 라디오 묶음, 고르면 손잡이가 옮겨 가고 비활성은 건너뛴다', (tester) async {
    final semantics = tester.ensureSemantics();
    final picked = <String>[];
    await tester.pumpWidget(
      wrap(
        SizedBox(
          width: 320,
          child: OtbonSegmentedControl(
            label: '기간',
            defaultValue: 'd',
            onChange: picked.add,
            items: const [
              OtbonSegmentedControlItem(id: 'd', label: '일'),
              OtbonSegmentedControlItem(id: 'w', label: '주'),
              OtbonSegmentedControlItem(id: 'm', label: '월', isDisabled: true),
            ],
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    final group = tester.getSemantics(find.bySemanticsLabel('기간'));
    expect(group.getSemanticsData().role, SemanticsRole.radioGroup);
    expect(tester.getSemantics(find.bySemanticsLabel('일')).flagsCollection.isChecked, CheckedState.isTrue);
    final thumbLeft = tester.getTopLeft(find.byType(AnimatedPositioned)).dx;
    await tester.tap(find.text('주'));
    await tester.pumpAndSettle();
    expect(picked, ['w']);
    expect(tester.getTopLeft(find.byType(AnimatedPositioned)).dx, greaterThan(thumbLeft));
    await tester.tap(find.text('월'));
    await tester.pumpAndSettle();
    expect(picked, ['w']);
    semantics.dispose();
  });

  testWidgets('Banner: 제목·설명·행동·닫기, isLive면 liveRegion', (tester) async {
    final semantics = tester.ensureSemantics();
    var closed = false;
    await tester.pumpWidget(
      wrap(
        OtbonBanner(
          tone: OtbonBannerTone.danger,
          title: '결제에 실패했어요',
          description: '카드를 확인해 주세요',
          action: OtbonTextButton(label: '다시 시도', size: OtbonTextButtonSize.sm, onPress: () {}),
          onClose: () => closed = true,
          isLive: true,
        ),
      ),
    );
    await tester.pump();
    expect(find.text('카드를 확인해 주세요'), findsOneWidget);
    expect(find.byWidgetPredicate((w) => w is Semantics && (w.properties.liveRegion ?? false)), findsOneWidget);
    await tester.tap(find.bySemanticsLabel('닫기'));
    expect(closed, isTrue);
    semantics.dispose();
  });

  testWidgets('ProgressBar: 값과 백분율, 끝을 모르면 값이 없다', (tester) async {
    final semantics = tester.ensureSemantics();
    await tester.pumpWidget(
      wrap(
        const SizedBox(
          width: 320,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              OtbonProgressBar(label: '업로드', value: 40),
              OtbonProgressBar(label: '불러오는 중'),
            ],
          ),
        ),
      ),
    );
    await tester.pump(const Duration(seconds: 1));
    expect(find.text('40%'), findsOneWidget);
    final bar = tester.getSemantics(find.bySemanticsLabel('업로드')).getSemanticsData();
    expect(bar.role, SemanticsRole.progressBar);
    expect(bar.value, '40%');
    expect(tester.getSemantics(find.bySemanticsLabel('불러오는 중')).getSemanticsData().value, isEmpty);
    semantics.dispose();
  });
}
