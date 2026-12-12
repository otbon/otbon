import 'package:flutter/widgets.dart';

import '../theme.dart';

enum OtbonDividerVariant {
  /// 1px 선
  line,

  /// 8px 띠(앱의 큰 구역 사이)
  thick,
}

enum OtbonDividerInset { none, sm, md, lg, listIcon, listAvatar }

/// 구분선. 스크린리더에서는 숨긴다. docs/specs/divider.md
class OtbonDivider extends StatelessWidget {
  const OtbonDivider({
    super.key,
    this.variant = OtbonDividerVariant.line,
    this.orientation = Axis.horizontal,
    this.inset = OtbonDividerInset.none,
  });

  final OtbonDividerVariant variant;
  final Axis orientation;

  /// 시작 쪽을 비운다. listIcon·listAvatar는 ListItem 시작 요소 뒤부터
  final OtbonDividerInset inset;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final thick = variant == OtbonDividerVariant.thick;
    final size = thick ? t.divider.thick : t.divider.width;
    final li = t.listItem;
    final start = switch (inset) {
      OtbonDividerInset.none => 0.0,
      OtbonDividerInset.sm => t.space.sm,
      OtbonDividerInset.md => t.space.md,
      OtbonDividerInset.lg => t.space.lg,
      OtbonDividerInset.listIcon => li.paddingX + t.size.icon.lg + li.gap,
      OtbonDividerInset.listAvatar => li.paddingX + t.avatar.size.md + li.gap,
    };
    final color = thick ? t.divider.color.thick : t.divider.color.base;
    return ExcludeSemantics(
      child: orientation == Axis.vertical
          ? SizedBox(
              width: size,
              child: ColoredBox(color: color),
            )
          : Padding(
              padding: EdgeInsetsDirectional.only(start: start),
              child: SizedBox(
                height: size,
                width: double.infinity,
                child: ColoredBox(color: color),
              ),
            ),
    );
  }
}
