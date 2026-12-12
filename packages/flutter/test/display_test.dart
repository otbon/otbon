import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:otbon_flutter/otbon_flutter.dart';

import 'helpers.dart';

void main() {
  final t = otbonDefaultThemes.light;

  testWidgets('Badge: 글자·숫자·점', (tester) async {
    await tester.pumpWidget(
      wrap(
        const Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            OtbonBadge('배송 중', tone: OtbonBadgeTone.success),
            OtbonBadge.count(120, accessibilityLabel: '읽지 않은 알림 120개'),
            OtbonBadge.count(0),
            OtbonBadge.dot(),
          ],
        ),
      ),
    );
    expect(find.text('배송 중'), findsOneWidget);
    expect(find.text('99+'), findsOneWidget);
    expect(find.bySemanticsLabel('읽지 않은 알림 120개'), findsOneWidget);
    expect(tester.getSize(find.byType(OtbonBadge).first).height, t.badge.height);

    // 넓은 자리에서도 글자만큼만 차지하고, 한 자리 숫자는 정원
    await tester.pumpWidget(wrap(const SizedBox(width: 300, child: Wrap(children: [OtbonBadge('품절'), OtbonBadge.count(3)]))));
    expect(tester.getSize(find.byType(OtbonBadge).first).width, lessThan(60));
    expect(tester.getSize(find.byType(OtbonBadge).last), Size(t.badge.height, t.badge.height));
  });

  testWidgets('Avatar: 이미지가 없으면 첫 글자, 이름 없으면 아이콘. 묶음은 +n', (tester) async {
    await tester.pumpWidget(
      wrap(
        const Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            OtbonAvatar(name: '김옷본'),
            OtbonAvatar(),
          ],
        ),
      ),
    );
    expect(find.text('김'), findsOneWidget);
    expect(find.bySemanticsLabel('김옷본 프로필 사진'), findsOneWidget);
    expect(find.byType(OtbonPathIcon), findsOneWidget);
    expect(tester.getSize(find.byType(OtbonAvatar).first).width, t.avatar.size.md);

    await tester.pumpWidget(
      wrap(
        OtbonAvatarGroup(
          accessibilityLabel: '참여자 6명',
          avatars: [for (final n in '가나다라마바'.split('')) OtbonAvatar(name: n)],
        ),
      ),
    );
    expect(find.text('+2'), findsOneWidget);
    expect(find.bySemanticsLabel('참여자 6명'), findsOneWidget);
    expect(find.text('마'), findsNothing);
  });

  testWidgets('Tag: 하나만 고르기와 삭제', (tester) async {
    Set<Object> sel = {'all'};
    await tester.pumpWidget(
      wrap(
        StatefulBuilder(
          builder: (context, set) => OtbonTagGroup(
            label: '정렬',
            selectionMode: OtbonTagSelectionMode.single,
            disallowEmptySelection: true,
            selectedKeys: sel,
            onSelectionChange: (s) => set(() => sel = s),
            children: const [
              OtbonTag(id: 'all', label: '전체'),
              OtbonTag(id: 'new', label: '최신순'),
            ],
          ),
        ),
      ),
    );
    await tester.tap(find.text('최신순'));
    await tester.pump();
    expect(sel, {'new'});
    await tester.tap(find.text('최신순'));
    await tester.pump();
    expect(sel, {'new'}, reason: '빈 선택을 막는다');

    final removed = <Object>[];
    await tester.pumpWidget(
      wrap(
        OtbonTagGroup(
          label: '키워드',
          isWrapping: true,
          onRemove: removed.add,
          children: const [OtbonTag(id: 1, label: '원피스')],
        ),
      ),
    );
    await tester.tap(find.bySemanticsLabel('원피스 삭제'));
    expect(removed, [1]);
  });

  testWidgets('ListItem: 누를 수 있는 줄, 꺾쇠는 링크', (tester) async {
    var n = 0;
    await tester.pumpWidget(
      wrap(OtbonListItem(title: '알림 설정', description: '푸시·이메일', endText: '켜짐', hasChevron: true, onPress: () => n++)),
    );
    expect(tester.getSize(find.byType(OtbonListItem)).height, greaterThanOrEqualTo(t.listItem.minHeight));
    await tester.tap(find.text('알림 설정'));
    expect(n, 1);
    expect(semanticsOf(tester, find.byType(OtbonListItem)).flagsCollection.isLink, isTrue);
  });

  testWidgets('Card: 누르면 onPress, 이름이 있으면 그 이름만', (tester) async {
    var n = 0;
    await tester.pumpWidget(
      wrap(
        SizedBox(
          width: 200,
          child: OtbonCard(
            variant: OtbonCardVariant.outline,
            accessibilityLabel: '린넨 셔츠, 39,000원',
            onPress: () => n++,
            children: const [
              OtbonCardBody(children: [OtbonCardTitle('린넨 셔츠'), OtbonCardMeta('39,000원')]),
            ],
          ),
        ),
      ),
    );
    await tester.tap(find.text('린넨 셔츠'));
    expect(n, 1);
    expect(find.bySemanticsLabel('린넨 셔츠, 39,000원'), findsOneWidget);
    expect(
      tester.getTopLeft(find.text('린넨 셔츠')).dx - tester.getTopLeft(find.byType(OtbonCard)).dx,
      t.card.padding + t.borderWidth.v1,
      reason: '테두리 안쪽부터 여백(RN과 같음)',
    );
  });

  testWidgets('Divider: 두께와 들여쓰기, 읽지 않는다', (tester) async {
    await tester.pumpWidget(
      wrap(
        const Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            OtbonDivider(),
            OtbonDivider(variant: OtbonDividerVariant.thick),
            OtbonDivider(inset: OtbonDividerInset.listIcon),
          ],
        ),
      ),
    );
    final boxes = tester.widgetList<SizedBox>(find.descendant(of: find.byType(OtbonDivider), matching: find.byType(SizedBox))).toList();
    expect(boxes[0].height, t.divider.width);
    expect(boxes[1].height, t.divider.thick);
    final inset = tester.getTopLeft(find.byType(ColoredBox).last).dx - tester.getTopLeft(find.byType(OtbonDivider).last).dx;
    expect(inset, t.listItem.paddingX + t.size.icon.lg + t.listItem.gap);
  });
}
