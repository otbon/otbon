import 'dart:ui' show Tristate;

import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:otbon_flutter/otbon_flutter.dart';

import 'helpers.dart';

void main() {
  testWidgets('Button: 크기·색은 토큰대로, 누르면 onPressed', (tester) async {
    var n = 0;
    await tester.pumpWidget(wrap(OtbonButton(label: '저장', onPressed: () => n++)));
    final t = otbonDefaultThemes.light;
    expect(tester.getSize(find.byType(AnimatedContainer)).height, t.button.size.md.height);
    final box = tester.widget<AnimatedContainer>(find.byType(AnimatedContainer)).decoration! as BoxDecoration;
    expect(box.color, t.button.primary.bg);
    await tester.tap(find.text('저장'));
    expect(n, 1);
    expect(
      tester.getSemantics(find.byType(OtbonButton)),
      matchesSemantics(
        label: '저장',
        isButton: true,
        hasEnabledState: true,
        isEnabled: true,
        hasTapAction: true,
        isFocusable: true,
        hasFocusAction: true,
      ),
    );
  });

  testWidgets('Button: onPressed 없으면 비활성, 처리 중이면 누를 수 없고 스피너', (tester) async {
    await tester.pumpWidget(wrap(const OtbonButton(label: '저장')));
    final t = otbonDefaultThemes.light;
    final box = tester.widget<AnimatedContainer>(find.byType(AnimatedContainer)).decoration! as BoxDecoration;
    expect(box.color, t.button.disabled.bg);
    expect(tester.getSemantics(find.byType(OtbonButton)).flagsCollection.isEnabled, Tristate.isFalse);

    var n = 0;
    await tester.pumpWidget(wrap(OtbonButton(label: '결제', isPending: true, onPressed: () => n++)));
    expect(find.byType(OtbonSpinner), findsOneWidget);
    await tester.tap(find.byType(OtbonButton));
    expect(n, 0);
  });

  testWidgets('작은 버튼도 누르는 영역은 44×44', (tester) async {
    var n = 0;
    await tester.pumpWidget(wrap(OtbonButton(label: '확인', size: OtbonButtonSize.sm, onPressed: () => n++)));
    final rect = tester.getRect(find.byType(AnimatedContainer));
    expect(rect.height, 32);
    await tester.tapAt(Offset(rect.center.dx, rect.top - 5)); // 보이는 상자 바로 위
    expect(n, 1);
  });

  testWidgets('IconButton: 토글 상태와 이름을 알린다', (tester) async {
    var on = false;
    await tester.pumpWidget(
      wrap(
        StatefulBuilder(
          builder: (context, set) => OtbonIconButton(
            icon: const OtbonPathIcon(OtbonIcons.heart),
            selectedIcon: const OtbonPathIcon(OtbonIcons.check),
            semanticLabel: '찜하기',
            isSelected: on,
            onPressed: () => set(() => on = !on),
          ),
        ),
      ),
    );
    expect(tester.getSemantics(find.byType(OtbonIconButton)).label, '찜하기');
    expect(tester.getSemantics(find.byType(OtbonIconButton)).flagsCollection.isToggled, Tristate.isFalse);
    await tester.tap(find.byType(OtbonIconButton));
    await tester.pump();
    expect(on, isTrue);
    expect(tester.getSemantics(find.byType(OtbonIconButton)).flagsCollection.isToggled, Tristate.isTrue);
  });

  testWidgets('TextButton: 링크 역할, 바깥 링크는 "새 창"', (tester) async {
    await tester.pumpWidget(wrap(OtbonTextButton(label: '이용약관', isLink: true, isExternal: true, onPressed: () {})));
    final s = tester.getSemantics(find.byType(OtbonTextButton));
    expect(s.label, '이용약관, 새 창');
    expect(s.flagsCollection.isLink, isTrue);
  });

  testWidgets('Spinner: 동작 줄이기면 돌지 않는다', (tester) async {
    await tester.pumpWidget(MediaQuery(data: const MediaQueryData(disableAnimations: true), child: wrap(const OtbonSpinner())));
    expect(tester.hasRunningAnimations, isFalse);
    await tester.pumpWidget(wrap(const OtbonSpinner()));
    expect(tester.hasRunningAnimations, isTrue);
  });
}
