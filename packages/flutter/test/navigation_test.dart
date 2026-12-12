import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:otbon_flutter/otbon_flutter.dart';

import 'helpers.dart';

void main() {
  final t = otbonDefaultThemes.light;

  testWidgets('TopBar: 제목은 가운데, 뒤로 가기, 안전 영역 포함', (tester) async {
    var back = 0;
    await tester.pumpWidget(
      MediaQuery(
        data: const MediaQueryData(size: Size(390, 844), padding: EdgeInsets.only(top: 47)),
        child: wrap(OtbonTopBar(title: '설정', start: OtbonTopBarStart.back, onBack: () => back++)),
      ),
    );
    final bar = find.byType(OtbonTopBar);
    expect(tester.getSize(bar).height, t.topBar.height + 47);
    expect(tester.getCenter(find.text('설정')).dx, closeTo(tester.getCenter(bar).dx, 0.5));
    await tester.tap(find.bySemanticsLabel('뒤로 가기'));
    expect(back, 1);
  });

  testWidgets('TopBar: 큰 제목은 막대 아래', (tester) async {
    await tester.pumpWidget(wrap(const OtbonTopBar(title: '홈', variant: OtbonTopBarVariant.large, withSafeArea: false)));
    expect(tester.getTopLeft(find.text('홈')).dy - tester.getTopLeft(find.byType(OtbonTopBar)).dy, greaterThanOrEqualTo(t.topBar.height));
  });

  testWidgets('TabBar: 다른 탭은 onChange, 같은 탭은 onReselect, 새 소식 수를 읽는다', (tester) async {
    final changed = <String>[];
    final reselected = <String>[];
    await tester.pumpWidget(
      wrap(
        OtbonTabBar(
          selectedId: 'home',
          onChange: changed.add,
          onReselect: reselected.add,
          items: const [
            OtbonTabBarItem(id: 'home', label: '홈', icon: OtbonPathIcon(OtbonIcons.check)),
            OtbonTabBarItem(id: 'chat', label: '채팅', icon: OtbonPathIcon(OtbonIcons.check), badge: 3),
          ],
        ),
      ),
    );
    expect(tester.getSize(find.byType(OtbonTabBar)).height, t.tabBar.height);
    await tester.tap(find.text('채팅'));
    await tester.tap(find.text('홈'));
    expect(changed, ['chat']);
    expect(reselected, ['home']);
    expect(find.bySemanticsLabel('채팅, 새 소식 3개'), findsOneWidget);
    expect(find.text('3'), findsOneWidget);
  });

  testWidgets('Tabs: 표시줄이 고른 탭 아래로 미끄러진다', (tester) async {
    var sel = 'a';
    await tester.pumpWidget(
      wrap(
        SizedBox(
          width: 360,
          child: StatefulBuilder(
            builder: (context, set) => Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                OtbonTabs(
                  selectedId: sel,
                  onChange: (v) => set(() => sel = v),
                  items: const [
                    OtbonTabsItem(id: 'a', label: '상품'),
                    OtbonTabsItem(id: 'b', label: '리뷰', count: 1234),
                    OtbonTabsItem(id: 'c', label: '문의', isDisabled: true),
                  ],
                ),
                OtbonTabPanel(id: 'a', selectedId: sel, child: const Text('상품 내용')),
                OtbonTabPanel(id: 'b', selectedId: sel, child: const Text('리뷰 내용')),
              ],
            ),
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.text('1,234'), findsOneWidget);
    final indicator = find.byType(AnimatedPositioned);
    double left() => tester.getTopLeft(indicator).dx;
    final first = left();
    expect(first - tester.getTopLeft(find.byType(OtbonTabs)).dx, t.tabs.paddingX);

    await tester.tap(find.text('문의'));
    await tester.pumpAndSettle();
    expect(sel, 'a');
    await tester.tap(find.text('리뷰'));
    await tester.pumpAndSettle();
    expect(sel, 'b');
    expect(find.text('리뷰 내용'), findsOneWidget);
    expect(left(), closeTo(first + 120, 0.5));
    expect(find.bySemanticsLabel('리뷰 1,234'), findsOneWidget);

    // 가로 스크롤 탭도 접근성 검사(탭 목록 아래는 탭만)를 통과한다
    await tester.pumpWidget(
      wrap(
        SizedBox(
          width: 200,
          child: OtbonTabs(
            variant: OtbonTabsVariant.scrollable,
            selectedId: 'a',
            accessibilityLabel: '카테고리',
            items: [
              for (final l in ['a', 'b', 'c', 'd', 'e']) OtbonTabsItem(id: l, label: '탭 $l'),
            ],
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
  });

  testWidgets('Tabs: 화면을 위로 올려도 가로 탭 쪽으로 끌려 내려가지 않는다', (tester) async {
    final page = ScrollController();
    var rebuild = 0;
    await tester.pumpWidget(
      wrap(
        SizedBox(
          width: 300,
          height: 400,
          child: StatefulBuilder(
            builder: (context, set) => NotificationListener<ScrollUpdateNotification>(
              // 미리보기 앱처럼 스크롤할 때마다 화면을 다시 그린다
              onNotification: (_) {
                set(() => rebuild++);
                return false;
              },
              child: SingleChildScrollView(
                controller: page,
                child: Column(
                  children: [
                    const SizedBox(height: 900),
                    OtbonTabs(
                      variant: OtbonTabsVariant.scrollable,
                      selectedId: 'e',
                      items: [
                        for (final l in ['a', 'b', 'c', 'd', 'e']) OtbonTabsItem(id: l, label: '긴 탭 이름 $l'),
                      ],
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
    await tester.pumpAndSettle();
    page.jumpTo(0);
    await tester.pumpAndSettle();
    expect(page.offset, 0);
    expect(rebuild, greaterThan(0));
  });
}
