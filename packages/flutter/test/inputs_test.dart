import 'dart:ui' show CheckedState, Tristate;

import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:otbon_flutter/otbon_flutter.dart';

import 'helpers.dart';

void main() {
  final t = otbonDefaultThemes.light;

  BoxDecoration boxOf(WidgetTester tester, Finder within) =>
      tester.widget<AnimatedContainer>(find.descendant(of: within, matching: find.byType(AnimatedContainer)).first).decoration!
          as BoxDecoration;

  testWidgets('TextField: 입력·지우기·필수 표시·오류', (tester) async {
    final values = <String>[];
    await tester.pumpWidget(
      wrap(OtbonTextField(label: '이메일', isRequired: true, isClearable: true, placeholder: '이름@회사.com', onChanged: values.add)),
    );
    expect(find.text('이메일 *', findRichText: true), findsOneWidget);
    expect(find.text('이름@회사.com'), findsOneWidget);
    expect(tester.getSize(find.byType(AnimatedContainer)).height, t.input.size.lg.height);

    await tester.enterText(find.byType(EditableText), 'a@b.c');
    await tester.pump();
    expect(values.last, 'a@b.c');
    expect(find.text('이름@회사.com'), findsNothing);
    expect(boxOf(tester, find.byType(OtbonTextField)).border!.top.color, t.input.base.borderFocus);

    await tester.tap(find.bySemanticsLabel('지우기'));
    await tester.pump();
    expect(values.last, '');
    expect(find.bySemanticsLabel(RegExp('이메일, 필수')), findsOneWidget);

    await tester.pumpWidget(wrap(const OtbonTextField(label: '이메일', errorMessage: '형식을 확인해 주세요')));
    expect(find.text('형식을 확인해 주세요'), findsOneWidget);
    expect(boxOf(tester, find.byType(OtbonTextField)).border!.top.color, t.input.base.borderError);
  });

  testWidgets('TextField: 비밀번호 보기 전환', (tester) async {
    await tester.pumpWidget(wrap(const OtbonTextField(label: '비밀번호', type: OtbonTextFieldType.password)));
    expect(tester.widget<EditableText>(find.byType(EditableText)).obscureText, isTrue);
    await tester.tap(find.bySemanticsLabel('비밀번호 보기'));
    await tester.pump();
    expect(tester.widget<EditableText>(find.byType(EditableText)).obscureText, isFalse);
  });

  testWidgets('TextField: 글자를 길게 누르면 선택과 복사 메뉴', (tester) async {
    await tester.pumpWidget(wrap(const OtbonTextField(label: '메모', initialValue: '옷본 디자인 시스템')));
    final box = tester.getRect(find.byType(EditableText));
    await tester.longPressAt(Offset(box.left + 12, box.center.dy));
    await tester.pumpAndSettle();
    final editable = tester.widget<EditableText>(find.byType(EditableText));
    expect(editable.controller.selection.isCollapsed, isFalse);
    expect(find.text('복사'), findsOneWidget);
  }, variant: TargetPlatformVariant.only(TargetPlatform.android));

  testWidgets('TextArea: 글자 수를 넘으면 오류 색', (tester) async {
    await tester.pumpWidget(wrap(const OtbonTextArea(label: '소개', maxLength: 5, initialValue: '여섯 글자요')));
    expect(find.text('6/5'), findsOneWidget);
    expect(boxOf(tester, find.byType(OtbonTextArea)).border!.top.color, t.input.base.borderError);
    expect(tester.getSize(find.byType(AnimatedContainer)).height, greaterThanOrEqualTo(t.input.textarea.minHeight));
  });

  testWidgets('Checkbox: 누르면 바뀌고, 묶음은 목록으로', (tester) async {
    var on = false;
    await tester.pumpWidget(
      wrap(
        StatefulBuilder(
          builder: (context, set) => OtbonCheckbox(label: '약관 동의', isSelected: on, onChanged: (v) => set(() => on = v)),
        ),
      ),
    );
    final node = find.byType(OtbonCheckbox);
    expect(semanticsOf(tester, node).flagsCollection.isChecked, CheckedState.isFalse);
    await tester.tap(find.text('약관 동의'));
    await tester.pump();
    expect(on, isTrue);
    expect(semanticsOf(tester, node).flagsCollection.isChecked, CheckedState.isTrue);
    expect(tester.getSize(node).height, greaterThanOrEqualTo(44));

    var picked = <String>['a'];
    await tester.pumpWidget(
      wrap(
        StatefulBuilder(
          builder: (context, set) => OtbonCheckboxGroup<String>(
            label: '관심사',
            value: picked,
            onChanged: (v) => set(() => picked = v),
            children: const [
              OtbonCheckbox(label: '가', value: 'a'),
              OtbonCheckbox(label: '나', value: 'b'),
            ],
          ),
        ),
      ),
    );
    await tester.tap(find.text('나'));
    await tester.pump();
    expect(picked, ['a', 'b']);
    await tester.tap(find.text('가'));
    await tester.pump();
    expect(picked, ['b']);
  });

  testWidgets('Checkbox: 일부 선택은 mixed', (tester) async {
    await tester.pumpWidget(wrap(OtbonCheckbox(label: '전체', isIndeterminate: true, onChanged: (_) {})));
    expect(semanticsOf(tester, find.byType(OtbonCheckbox)).flagsCollection.isChecked, CheckedState.mixed);
  });

  testWidgets('Radio: 하나만 고른다', (tester) async {
    String? v;
    await tester.pumpWidget(
      wrap(
        StatefulBuilder(
          builder: (context, set) => OtbonRadioGroup<String>(
            label: '배송',
            value: v,
            onChanged: (x) => set(() => v = x),
            children: const [
              OtbonRadio(value: 'fast', label: '빠른 배송'),
              OtbonRadio(value: 'normal', label: '일반 배송'),
            ],
          ),
        ),
      ),
    );
    await tester.tap(find.text('일반 배송'));
    await tester.pump();
    expect(v, 'normal');
    final s = semanticsOf(tester, find.byType(OtbonRadio<String>).last);
    expect(s.flagsCollection.isChecked, CheckedState.isTrue);
    expect(s.flagsCollection.isInMutuallyExclusiveGroup, isTrue);
  });

  testWidgets('Switch: 켜고 끄기, 반영 중이면 막는다', (tester) async {
    var on = false;
    await tester.pumpWidget(
      wrap(
        StatefulBuilder(
          builder: (context, set) => OtbonSwitch(label: '알림', isSelected: on, onChanged: (v) => set(() => on = v)),
        ),
      ),
    );
    await tester.tap(find.text('알림'));
    await tester.pumpAndSettle();
    expect(on, isTrue);
    expect(semanticsOf(tester, find.byType(OtbonSwitch)).flagsCollection.isToggled, Tristate.isTrue);

    var n = 0;
    await tester.pumpWidget(wrap(OtbonSwitch(label: '알림', isSelected: true, isPending: true, onChanged: (_) => n++)));
    await tester.tap(find.text('알림'));
    await tester.pump();
    expect(n, 0);
  });

  testWidgets('Select: 시트에서 고르고, 바깥을 누르면 그대로', (tester) async {
    String? v;
    const options = [
      OtbonSelectOption(value: 'seoul', label: '서울'),
      OtbonSelectSection(
        title: '경기',
        options: [
          OtbonSelectOption(value: 'suwon', label: '수원'),
          OtbonSelectOption(value: 'yongin', label: '용인', isDisabled: true),
        ],
      ),
    ];
    await tester.pumpWidget(
      wrap(
        StatefulBuilder(
          builder: (context, set) =>
              OtbonSelect<String>(label: '지역', options: options, value: v, allowEmpty: true, onChanged: (x) => set(() => v = x)),
        ),
      ),
    );
    expect(find.text('선택'), findsOneWidget);
    await tester.tap(find.byType(OtbonSelect<String>));
    await tester.pumpAndSettle();
    expect(find.text('지역'), findsNWidgets(2)); // 라벨 + 시트 제목
    await tester.tap(find.text('용인'));
    await tester.pumpAndSettle();
    expect(find.text('수원'), findsOneWidget, reason: '비활성 항목은 닫히지 않는다');
    await tester.tap(find.text('수원'));
    await tester.pumpAndSettle();
    expect(v, 'suwon');
    expect(find.text('수원'), findsOneWidget);

    await tester.tap(find.byType(OtbonSelect<String>));
    await tester.pumpAndSettle();
    await tester.tapAt(const Offset(10, 10));
    await tester.pumpAndSettle();
    expect(v, 'suwon');

    await tester.tap(find.byType(OtbonSelect<String>));
    await tester.pumpAndSettle();
    await tester.tap(find.text('선택 안 함'));
    await tester.pumpAndSettle();
    expect(v, isNull);
  });
}
