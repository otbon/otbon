import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:otbon_flutter/otbon_flutter.dart';

import 'helpers.dart';

void main() {
  testWidgets('Tooltip: 길게 누르면 보이고 1.5초 뒤 사라진다. 스크린리더는 읽지 않는다', (tester) async {
    var taps = 0;
    await tester.pumpWidget(
      wrap(
        OtbonTooltip(
          message: '찜하기',
          child: OtbonIconButton(icon: const OtbonPathIcon(OtbonIcons.check), semanticLabel: '찜하기', onPressed: () => taps++),
        ),
      ),
    );
    await tester.longPress(find.byType(OtbonIconButton));
    await tester.pump();
    expect(find.text('찜하기'), findsOneWidget);
    expect(taps, 0, reason: '길게 누르면 버튼은 눌리지 않는다');
    expect(tester.getBottomLeft(find.text('찜하기')).dy, lessThan(tester.getTopLeft(find.byType(OtbonIconButton)).dy));
    expect(find.bySemanticsLabel('찜하기'), findsOneWidget, reason: '버튼 이름 하나만');
    await tester.pump(const Duration(milliseconds: 1600));
    expect(find.text('찜하기'), findsNothing);

    await tester.tap(find.byType(OtbonIconButton));
    expect(taps, 1);
  });

  testWidgets('Menu: 고르면 닫히고 행동을 알린다', (tester) async {
    final actions = <String>[];
    await tester.pumpWidget(
      wrap(
        OtbonMenu(
          label: '더보기',
          items: const [
            OtbonMenuItem(id: 'edit', label: '수정'),
            OtbonMenuSection(
              id: 'danger',
              items: [
                OtbonMenuItem(id: 'delete', label: '삭제', isDanger: true),
                OtbonMenuItem(id: 'off', label: '숨기기', isDisabled: true),
              ],
            ),
          ],
          onAction: actions.add,
          builder: (context, open) => OtbonButton(label: '메뉴', onPressed: open),
        ),
      ),
    );
    await tester.tap(find.text('메뉴'));
    await tester.pumpAndSettle();
    expect(find.bySemanticsLabel('더보기'), findsWidgets);
    final t = otbonDefaultThemes.light;
    expect(tester.widget<Text>(find.text('삭제')).style!.color, t.menu.color.itemFgDanger);
    await tester.tap(find.text('숨기기'));
    await tester.pumpAndSettle();
    expect(actions, isEmpty);
    await tester.tap(find.text('삭제'));
    await tester.pumpAndSettle();
    expect(actions, ['delete']);
    expect(find.text('수정'), findsNothing);
  });

  testWidgets('Menu: 여러 개 고르기는 열린 채로', (tester) async {
    var sel = <String>{'a'};
    await tester.pumpWidget(
      wrap(
        StatefulBuilder(
          builder: (context, set) => OtbonMenu(
            label: '보기',
            title: '보기',
            selectionMode: OtbonMenuSelectionMode.multiple,
            selectedKeys: sel,
            onSelectionChange: (s) => set(() => sel = s),
            items: const [
              OtbonMenuItem(id: 'a', label: '사진'),
              OtbonMenuItem(id: 'b', label: '글'),
            ],
            builder: (context, open) => OtbonButton(label: '열기', onPressed: open),
          ),
        ),
      ),
    );
    await tester.tap(find.text('열기'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('글'));
    await tester.pumpAndSettle();
    expect(sel, {'a', 'b'});
    expect(find.text('사진'), findsOneWidget);
    expect(find.byType(OtbonPathIcon), findsNWidgets(2));
  });
}
