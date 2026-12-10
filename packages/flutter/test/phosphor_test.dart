import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:otbon_flutter/otbon_flutter.dart';

import 'helpers.dart';

void main() {
  testWidgets('OtbonPhosphor: 일반·채움 아이콘을 IconTheme 크기로 그린다', (tester) async {
    await tester.pumpWidget(wrap(const IconTheme(
      data: IconThemeData(size: 24),
      child: Row(children: [OtbonPathIcon(OtbonPhosphor.heart), OtbonPathIcon(OtbonPhosphor.heartFill), OtbonPathIcon(OtbonPhosphor.magnifyingGlass)]),
    )));
    expect(find.byType(OtbonPathIcon), findsNWidgets(3));
    expect(tester.getSize(find.byType(OtbonPathIcon).first), const Size(24, 24));
    expect(OtbonPhosphor.magnifyingGlass, OtbonIcons.magnifyingGlass);
  });
}
