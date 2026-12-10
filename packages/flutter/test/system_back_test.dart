import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:otbon_flutter/otbon_flutter.dart';

import 'helpers.dart';

// Android 뒤로 가기(시스템 back)로 시트·서랍·대화상자가 닫히는지 본다
void main() {
  Future<BuildContext> open(WidgetTester tester) async {
    late BuildContext ctx;
    await tester.pumpWidget(wrap(Builder(builder: (c) {
      ctx = c;
      return const SizedBox();
    })));
    return ctx;
  }

  Future<void> back(WidgetTester tester) async {
    await tester.binding.handlePopRoute();
    await tester.pumpAndSettle();
  }

  testWidgets('시트: 뒤로 가기로 닫히고, isDismissable false면 남는다', (tester) async {
    final ctx = await open(tester);
    showOtbonBottomSheet<void>(context: ctx, title: '필터', builder: (_) => const Text('내용'));
    await tester.pumpAndSettle();
    await back(tester);
    expect(find.text('내용'), findsNothing);

    showOtbonBottomSheet<void>(context: ctx, title: '작성 중', isDismissable: false, builder: (_) => const Text('입력'));
    await tester.pumpAndSettle();
    await back(tester);
    expect(find.text('입력'), findsOneWidget);
  });

  testWidgets('서랍: 뒤로 가기로 닫힌다', (tester) async {
    final ctx = await open(tester);
    showOtbonDrawer<void>(context: ctx, title: '메뉴', builder: (_) => const Text('항목'));
    await tester.pumpAndSettle();
    await back(tester);
    expect(find.text('항목'), findsNothing);
  });

  testWidgets('대화상자: 뒤로 가기는 위험형도 취소로 닫는다', (tester) async {
    final ctx = await open(tester);
    bool? result;
    showOtbonDialog(context: ctx, title: '저장할까요?').then((v) => result = v);
    await tester.pumpAndSettle();
    await back(tester);
    expect(find.text('저장할까요?'), findsNothing);
    expect(result, false);

    bool? deleted;
    showOtbonDialog(context: ctx, title: '삭제할까요?', variant: OtbonDialogVariant.danger).then((v) => deleted = v);
    await tester.pumpAndSettle();
    await back(tester);
    expect(find.text('삭제할까요?'), findsNothing);
    expect(deleted, false);
  });
}
