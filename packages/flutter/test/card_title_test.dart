import 'package:flutter/widgets.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:otbon_flutter/otbon_flutter.dart';

import 'helpers.dart';

void main() {
  testWidgets('Card 글자: plain 14·regular, isStrong semibold, 상자 카드 16, 메타 13 (웹과 같다)', (tester) async {
    await tester.pumpWidget(wrap(const Column(children: [
      OtbonCard(children: [OtbonCardBody(children: [OtbonCardTitle('상품'), OtbonCardMeta('메타')])]),
      OtbonCard(children: [OtbonCardBody(children: [OtbonCardTitle('게시물', isStrong: true)])]),
      OtbonCard(variant: OtbonCardVariant.outline, children: [OtbonCardBody(children: [OtbonCardTitle('상자')])]),
    ])));
    TextStyle s(String t) => tester.widget<Text>(find.text(t)).style!;
    expect(s('상품').fontSize, 14);
    expect(s('게시물').fontSize, 14);
    expect(s('게시물').fontWeight, FontWeight.w600);
    expect(s('상품').fontWeight, isNot(FontWeight.w600));
    expect(s('상자').fontSize, 16);
    expect(s('메타').fontSize, 13);
  });
}
