import 'dart:async';

import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:otbon_flutter/otbon_flutter.dart';

import 'helpers.dart';

/// 버튼을 눌러 창을 여는 화면
Widget opener(void Function(BuildContext context) open) => Builder(
  builder: (context) => OtbonButton(label: '열기', onPressed: () => open(context)),
);

void main() {
  final t = otbonDefaultThemes.light;

  testWidgets('Dialog: 확인은 true, 취소는 false', (tester) async {
    bool? result;
    await tester.pumpWidget(
      wrap(opener((c) async => result = await showOtbonDialog(context: c, title: '삭제할까요?', description: '되돌릴 수 없어요'))),
    );
    await tester.tap(find.text('열기'));
    await tester.pumpAndSettle();
    expect(find.text('삭제할까요?'), findsOneWidget);
    expect(find.bySemanticsLabel('삭제할까요?'), findsWidgets);
    await tester.tap(find.text('확인'));
    await tester.pumpAndSettle();
    expect(result, isTrue);

    await tester.tap(find.text('열기'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('취소'));
    await tester.pumpAndSettle();
    expect(result, isFalse);
  });

  testWidgets('Dialog: 처리 중에는 닫히지 않고, 위험 창은 뒤를 눌러도 그대로', (tester) async {
    final done = Completer<void>();
    bool? result;
    await tester.pumpWidget(
      wrap(
        opener(
          (c) async => result = await showOtbonDialog(
            context: c,
            variant: OtbonDialogVariant.danger,
            title: '탈퇴할까요?',
            confirmLabel: '탈퇴',
            onConfirm: () => done.future,
          ),
        ),
      ),
    );
    await tester.tap(find.text('열기'));
    await tester.pumpAndSettle();
    await tester.tapAt(const Offset(5, 5));
    await tester.pumpAndSettle();
    expect(find.text('탈퇴할까요?'), findsOneWidget);

    await tester.tap(find.text('탈퇴'));
    await tester.pump();
    expect(find.byType(OtbonSpinner), findsOneWidget);
    await tester.tap(find.text('취소'));
    await tester.pump();
    expect(find.text('탈퇴할까요?'), findsOneWidget);

    done.complete();
    await tester.pumpAndSettle();
    expect(result, isTrue);
    expect(find.text('탈퇴할까요?'), findsNothing);
  });

  testWidgets('Toast: 뜨고, 시간이 지나면 사라지고, 키보드 위로 올라간다', (tester) async {
    final c = OtbonToastController();
    Widget app({double keyboard = 0}) => MediaQuery(
      data: MediaQueryData(
        size: const Size(400, 800),
        viewInsets: EdgeInsets.only(bottom: keyboard),
      ),
      child: Directionality(
        textDirection: TextDirection.ltr,
        child: OtbonTheme(
          mode: OtbonThemeMode.light,
          child: OtbonToastHost(controller: c, child: const SizedBox.expand()),
        ),
      ),
    );
    await tester.pumpWidget(app());
    c.show(const OtbonToastData(message: '저장했어요', icon: OtbonToastIcon.success));
    await tester.pumpAndSettle();
    expect(find.text('저장했어요'), findsOneWidget);
    final low = tester.getBottomLeft(find.text('저장했어요')).dy;

    await tester.pumpWidget(app(keyboard: 300));
    expect(tester.getBottomLeft(find.text('저장했어요')).dy, lessThan(low - 250));

    await tester.pump(t.toast.duration);
    await tester.pumpAndSettle();
    expect(find.text('저장했어요'), findsNothing);
  });

  testWidgets('Toast: 행동을 누르면 실행하고 닫힌다', (tester) async {
    final c = OtbonToastController();
    var undo = 0;
    await tester.pumpWidget(wrap(OtbonToastHost(controller: c, child: const SizedBox(width: 360, height: 600))));
    c.show(OtbonToastData(message: '삭제했어요', actionLabel: '되돌리기', onAction: () => undo++));
    await tester.pumpAndSettle();
    await tester.tap(find.text('되돌리기'));
    await tester.pumpAndSettle();
    expect(undo, 1);
    expect(find.text('삭제했어요'), findsNothing);
  });

  testWidgets('Skeleton: 줄 수와 마지막 줄 60%, 동작 줄이기면 멈춤', (tester) async {
    await tester.pumpWidget(wrap(const SizedBox(width: 300, child: OtbonSkeleton(lines: 3))));
    expect(tester.hasRunningAnimations, isTrue);
    final bars = find.descendant(of: find.byType(OtbonSkeleton), matching: find.byType(Container));
    expect(bars, findsNWidgets(3));
    expect(tester.getSize(bars.last).width, closeTo(180, 0.5));

    await tester.pumpWidget(
      MediaQuery(
        data: const MediaQueryData(disableAnimations: true),
        child: wrap(const OtbonSkeleton(variant: OtbonSkeletonVariant.circle, width: 40)),
      ),
    );
    expect(tester.hasRunningAnimations, isFalse);
    expect(tester.getSize(find.byType(Container).last), const Size(40, 40));
  });

  testWidgets('EmptyState: 제목은 머리글', (tester) async {
    await tester.pumpWidget(
      wrap(
        OtbonEmptyState(
          title: '찜한 상품이 없어요',
          description: '마음에 드는 상품을 찜해 보세요',
          action: OtbonButton(label: '둘러보기', onPressed: () {}),
        ),
      ),
    );
    expect(find.text('찜한 상품이 없어요'), findsOneWidget);
    expect(find.text('둘러보기'), findsOneWidget);
    expect(
      tester.getSize(find.descendant(of: find.byType(OtbonEmptyState), matching: find.byType(ConstrainedBox)).first).width,
      lessThanOrEqualTo(t.emptyState.maxWidth),
    );
  });
}
