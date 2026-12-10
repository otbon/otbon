import 'dart:ui' show CheckedState, Tristate;

import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:otbon_flutter/otbon_flutter.dart';

import 'helpers.dart';

typedef _Order = ({String id, String name, int price});
const List<_Order> _rows = [(id: 'a', name: '이불', price: 39000), (id: 'b', name: '베개', price: 12000)];

void main() {
  testWidgets('Table: 정렬 머리, 모두 고르기(일부면 mixed)', (tester) async {
    final semantics = tester.ensureSemantics();
    OtbonTableSort? sorted;
    Set<String>? picked;
    await tester.pumpWidget(
      wrap(
        SizedBox(
          width: 360,
          child: OtbonTable<_Order>(
            label: '주문',
            rows: _rows,
            rowId: (r) => r.id,
            columns: [
              OtbonTableColumn(key: 'name', label: '상품', cell: (r) => r.name),
              OtbonTableColumn(key: 'price', label: '금액', cell: (r) => '${r.price}원', align: OtbonTableAlign.end, isSortable: true),
            ],
            sort: const OtbonTableSort('price', OtbonSortDirection.ascending),
            onSortChange: (s) => sorted = s,
            selectionMode: OtbonTableSelectionMode.multiple,
            selectedKeys: const {'a'},
            onSelectionChange: (k) => picked = k,
          ),
        ),
      ),
    );
    await tester.tap(find.bySemanticsLabel('금액, 오름차순'));
    expect(sorted?.direction, OtbonSortDirection.descending);
    expect(tester.getSemantics(find.bySemanticsLabel('모두 고르기')).flagsCollection.isChecked, CheckedState.mixed);
    await tester.tap(find.bySemanticsLabel('모두 고르기'));
    expect(picked, {'a', 'b'});
    expect(find.text('39000원'), findsOneWidget);
    semantics.dispose();
  });

  testWidgets('Calendar: 고를 수 없는 날은 막히고, 다음 달로 넘긴다', (tester) async {
    final semantics = tester.ensureSemantics();
    String? picked;
    await tester.pumpWidget(
      wrap(
        OtbonCalendar(
          value: '2026-12-10',
          today: DateTime(2026, 12, 10),
          isDateUnavailable: (d) => d == '2026-12-25',
          onSelect: (d) => picked = d,
        ),
      ),
    );
    expect(find.text('2026년 12월'), findsOneWidget);
    expect(find.bySemanticsLabel('12월 10일, 오늘'), findsOneWidget);
    await tester.tap(find.bySemanticsLabel('12월 24일'));
    expect(picked, '2026-12-24');
    expect(tester.getSemantics(find.bySemanticsLabel('12월 25일, 고를 수 없음')).flagsCollection.isEnabled, Tristate.isFalse);
    await tester.tap(find.bySemanticsLabel('다음 달'));
    await tester.pump();
    expect(find.text('2027년 1월'), findsOneWidget);
    semantics.dispose();
  });

  testWidgets('DatePicker: 누르면 시트 달력, 고르면 값이 바뀐다', (tester) async {
    String? value;
    await tester.pumpWidget(
      wrap(
        SizedBox(
          width: 360,
          child: OtbonDatePicker(label: '방문 날짜', defaultValue: '2026-12-10', onChange: (v) => value = v),
        ),
      ),
    );
    expect(find.text('2026년 12월 10일'), findsOneWidget);
    await tester.tap(find.text('2026년 12월 10일'));
    await tester.pumpAndSettle();
    // 달력은 내용 높이만큼만 차지한다(시트가 최대 높이로 늘어나지 않는다)
    final cal = tester.getSize(find.byType(OtbonCalendar));
    expect(cal.height, lessThan(tester.view.physicalSize.height / tester.view.devicePixelRatio * 0.6));
    await tester.tap(find.bySemanticsLabel(RegExp(r'^12월 24일')));
    await tester.pumpAndSettle();
    expect(value, '2026-12-24');
    expect(find.text('2026년 12월 24일'), findsOneWidget);
  });

  test('파일 크기 글자', () {
    expect(otbonFormatBytes(900), '900B');
    expect(otbonFormatBytes(2048), '2KB');
    expect(otbonFormatBytes(1258291), '1.2MB');
  });

  testWidgets('FileUpload: 개수, 추가, 지우기, 파일 줄', (tester) async {
    var added = 0;
    String? removed;
    await tester.pumpWidget(
      wrap(
        SizedBox(
          width: 360,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              OtbonFileUpload(
                label: '사진',
                maxCount: 2,
                items: const [OtbonFileUploadItem(id: '1', name: 'a.jpg')],
                onAdd: () => added++,
                onRemove: (id) => removed = id,
              ),
              const OtbonFileUpload(
                label: '서류',
                variant: OtbonFileUploadVariant.file,
                items: [
                  OtbonFileUploadItem(id: '1', name: '계약서.pdf', size: 204800),
                  OtbonFileUploadItem(id: '2', name: '통장.jpg', status: OtbonFileUploadStatus.error, errorMessage: '10MB보다 커요'),
                ],
              ),
            ],
          ),
        ),
      ),
    );
    await tester.tap(find.bySemanticsLabel('사진 추가, 2장 중 1장'));
    expect(added, 1);
    await tester.tap(find.bySemanticsLabel('a.jpg 지우기'));
    expect(removed, '1');
    expect(find.text('200KB'), findsOneWidget);
    expect(find.text('10MB보다 커요'), findsOneWidget);
  });
}
