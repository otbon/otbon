import 'dart:ui' show Tristate;

import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:otbon_flutter/otbon_flutter.dart';

import 'helpers.dart';

const _faq = [
  OtbonAccordionItem(id: 'a', title: '배송', content: '2~3일 걸려요'),
  OtbonAccordionItem(id: 'b', title: '교환', content: '7일 안에 돼요'),
  OtbonAccordionItem(id: 'c', title: '해외', content: '준비 중', isDisabled: true),
];

void main() {
  testWidgets('Accordion: 펼침 상태를 알리고 기본은 하나만, 접힌 내용은 읽지 않는다', (tester) async {
    final semantics = tester.ensureSemantics();
    final changes = <List<String>>[];
    await tester.pumpWidget(wrap(SizedBox(width: 360, child: OtbonAccordion(items: _faq, onExpandedChange: changes.add))));
    expect(tester.getSemantics(find.bySemanticsLabel('배송')).flagsCollection.isExpanded, Tristate.isFalse);
    expect(find.bySemanticsLabel('2~3일 걸려요'), findsNothing);
    await tester.tap(find.text('배송'));
    await tester.pumpAndSettle();
    expect(changes.last, ['a']);
    expect(tester.getSemantics(find.bySemanticsLabel('배송')).flagsCollection.isExpanded, Tristate.isTrue);
    expect(find.bySemanticsLabel('2~3일 걸려요'), findsOneWidget);
    await tester.tap(find.text('교환'));
    await tester.pumpAndSettle();
    expect(changes.last, ['b']);
    await tester.tap(find.text('해외'));
    await tester.pumpAndSettle();
    expect(changes, hasLength(2));
    semantics.dispose();
  });

  test('Pagination: 보일 번호(웹과 같은 규칙)', () {
    expect(otbonPageItems(1, 5), [1, 2, 3, 4, 5]);
    expect(otbonPageItems(1, 20), [1, 2, 3, 4, 5, null, 20]);
    expect(otbonPageItems(10, 20), [1, null, 9, 10, 11, null, 20]);
    expect(otbonPageItems(20, 20), [1, null, 16, 17, 18, 19, 20]);
  });

  testWidgets('Pagination: compact는 "3 / 12", 번호형은 지금 쪽이 선택됨', (tester) async {
    final semantics = tester.ensureSemantics();
    final changes = <int>[];
    await tester.pumpWidget(
      wrap(
        Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            OtbonPagination(pageCount: 12, defaultValue: 3, onChange: changes.add),
            const OtbonPagination(pageCount: 20, defaultValue: 10, variant: OtbonPaginationVariant.pages),
          ],
        ),
      ),
    );
    expect(find.bySemanticsLabel('12쪽 중 3쪽'), findsOneWidget);
    await tester.tap(find.bySemanticsLabel('다음 페이지').first);
    await tester.pump();
    expect(changes.last, 4);
    expect(tester.getSemantics(find.bySemanticsLabel('10페이지')).flagsCollection.isSelected, Tristate.isTrue);
    expect(find.bySemanticsLabel('15페이지'), findsNothing);
    semantics.dispose();
  });

  testWidgets('Pagination: 좁으면 옆 번호를 줄이고, 더 좁으면 "10 / 20"', (tester) async {
    final semantics = tester.ensureSemantics();
    Widget at(double w) => wrap(
      SizedBox(width: w, child: const OtbonPagination(pageCount: 20, defaultValue: 10, variant: OtbonPaginationVariant.pages)),
    );
    // 40 칸, 사이 4, 줄임표 16: 옆 번호 1개면 344, 0개면 264
    await tester.pumpWidget(at(300));
    expect(find.bySemanticsLabel('9페이지'), findsNothing);
    expect(find.bySemanticsLabel('10페이지'), findsOneWidget);
    await tester.pumpWidget(at(240));
    expect(find.bySemanticsLabel('20쪽 중 10쪽'), findsOneWidget);
    semantics.dispose();
  });

  testWidgets('Breadcrumb: 링크와 지금 화면', (tester) async {
    final semantics = tester.ensureSemantics();
    var pressed = false;
    await tester.pumpWidget(
      wrap(OtbonBreadcrumb(items: [OtbonBreadcrumbItem(label: '가구', onPress: () => pressed = true), const OtbonBreadcrumbItem(label: '침대')])),
    );
    expect(tester.getSemantics(find.bySemanticsLabel('가구')).flagsCollection.isLink, isTrue);
    expect(find.bySemanticsLabel('침대, 현재 위치'), findsOneWidget);
    await tester.tap(find.text('가구'));
    expect(pressed, isTrue);
    semantics.dispose();
  });

  testWidgets('Popover: 버튼 옆에 열리고 닫기·Esc로 닫힌다', (tester) async {
    await tester.pumpWidget(
      wrap(
        OtbonPopover(
          title: '송금 수수료',
          description: '10번까지 무료예요',
          hasCloseButton: true,
          builder: (context, open) => OtbonButton(label: '수수료 안내', onPress: open),
        ),
      ),
    );
    await tester.tap(find.text('수수료 안내'));
    await tester.pumpAndSettle();
    expect(find.text('10번까지 무료예요'), findsOneWidget);
    final button = tester.getRect(find.text('수수료 안내'));
    final card = tester.getRect(find.text('송금 수수료'));
    expect(card.top, greaterThan(button.bottom));
    await tester.tap(find.bySemanticsLabel('닫기').last);
    await tester.pumpAndSettle();
    expect(find.text('10번까지 무료예요'), findsNothing);
    await tester.tap(find.text('수수료 안내'));
    await tester.pumpAndSettle();
    await tester.sendKeyEvent(LogicalKeyboardKey.escape);
    await tester.pumpAndSettle();
    expect(find.text('10번까지 무료예요'), findsNothing);
  });
}
