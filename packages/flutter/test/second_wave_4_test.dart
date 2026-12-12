import 'dart:ui' show Tristate;

import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:otbon_flutter/otbon_flutter.dart';

import 'helpers.dart';

Widget _slide(String s) => ColoredBox(color: const Color(0xFF3B6FD8), child: Center(child: Text(s)));

void main() {
  testWidgets('Carousel: 밀면 다음 장, 점으로 옮기고, 지금 장만 읽는다', (tester) async {
    final semantics = tester.ensureSemantics();
    final changes = <int>[];
    await tester.pumpWidget(
      wrap(SizedBox(width: 320, child: OtbonCarousel(label: '기획전', onChange: changes.add, children: [_slide('첫째'), _slide('둘째'), _slide('셋째')]))),
    );
    expect(find.bySemanticsLabel('첫째'), findsOneWidget);
    await tester.drag(find.byType(PageView), const Offset(-200, 0));
    await tester.pumpAndSettle();
    expect(changes.last, 1);
    await tester.tap(find.bySemanticsLabel('3번째 슬라이드'));
    await tester.pumpAndSettle();
    expect(changes.last, 2);
    expect(tester.getSemantics(find.bySemanticsLabel('3번째 슬라이드')).flagsCollection.isSelected, Tristate.isTrue);
    semantics.dispose();
  });

  testWidgets('Carousel: counter는 "1/3"', (tester) async {
    await tester.pumpWidget(
      wrap(SizedBox(width: 320, child: OtbonCarousel(label: '배너', indicator: OtbonCarouselIndicator.counter, children: [_slide('a'), _slide('b'), _slide('c')]))),
    );
    expect(find.text('1/3'), findsOneWidget);
  });

  testWidgets('Timeline: 항목마다 한 덩어리로 읽고 최근을 알린다', (tester) async {
    final semantics = tester.ensureSemantics();
    await tester.pumpWidget(
      wrap(
        const SizedBox(
          width: 320,
          child: OtbonTimeline(
            label: '배송 조회',
            items: [
              OtbonTimelineItem(id: '2', title: '배송 중', time: '오전 9:02'),
              OtbonTimelineItem(id: '1', title: '주문 접수', time: '오후 2:14'),
            ],
          ),
        ),
      ),
    );
    expect(find.bySemanticsLabel('배송 중, 최근, 오전 9:02'), findsOneWidget);
    expect(find.bySemanticsLabel('주문 접수, 오후 2:14'), findsOneWidget);
    semantics.dispose();
  });

  testWidgets('Drawer: 옆에서 열리고 닫기·바깥으로 닫힌다', (tester) async {
    await tester.pumpWidget(
      wrap(
        Builder(
          builder: (context) => OtbonButton(
            label: '메뉴',
            onPress: () => showOtbonDrawer<void>(context: context, title: '전체 메뉴', builder: (_) => const Text('주문 내역')),
          ),
        ),
      ),
    );
    await tester.tap(find.text('메뉴'));
    await tester.pumpAndSettle();
    expect(find.text('주문 내역'), findsOneWidget);
    expect(tester.getTopLeft(find.text('전체 메뉴')).dx, lessThan(100));
    await tester.tap(find.bySemanticsLabel('닫기').last);
    await tester.pumpAndSettle();
    expect(find.text('주문 내역'), findsNothing);
  });

  testWidgets('Fab: 아이콘만이면 accessibilityLabel, 글자면 글자', (tester) async {
    var pressed = 0;
    await tester.pumpWidget(
      wrap(
        Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            OtbonFab(icon: const OtbonPathIcon(OtbonIcons.heart), accessibilityLabel: '추가', placement: OtbonFabPlacement.none, onPress: () => pressed++),
            const OtbonFab(icon: OtbonPathIcon(OtbonIcons.heart), label: '글쓰기', placement: OtbonFabPlacement.none),
          ],
        ),
      ),
    );
    await tester.tap(find.bySemanticsLabel('추가'));
    expect(pressed, 1);
    expect(find.text('글쓰기'), findsOneWidget);
  });

  testWidgets('SplitButton: 기본 행동과 ▾ 메뉴', (tester) async {
    var pressed = false;
    String? action;
    await tester.pumpWidget(
      wrap(
        OtbonSplitButton(
          label: '저장',
          onPress: () => pressed = true,
          onAction: (id) => action = id,
          items: const [OtbonMenuItem(id: 'draft', label: '임시 저장')],
        ),
      ),
    );
    await tester.tap(find.text('저장'));
    expect(pressed, isTrue);
    await tester.tap(find.bySemanticsLabel('다른 행동'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('임시 저장'));
    await tester.pumpAndSettle();
    expect(action, 'draft');
  });
}
