import 'package:flutter/widgets.dart';

import '../foundation/icons.dart';
import '../foundation/pressable.dart';
import '../foundation/touch_target.dart';
import '../theme.dart';

class OtbonBreadcrumbItem {
  const OtbonBreadcrumbItem({required this.label, this.onPress});
  final String label;

  /// 앱 안 이동. 마지막(지금 화면)은 비운다
  final VoidCallback? onPress;
}

/// 지금 화면이 어디 아래에 있는지. 앱에서는 드물다(TopBar 뒤로 가기가 먼저). docs/specs/breadcrumb.md
class OtbonBreadcrumb extends StatelessWidget {
  const OtbonBreadcrumb({super.key, required this.items, this.label = '현재 위치'});

  /// 맨 위부터 지금 화면까지. 마지막이 지금 화면
  final List<OtbonBreadcrumbItem> items;
  final String label;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final b = t.breadcrumb;
    final children = <Widget>[];
    for (var i = 0; i < items.length; i++) {
      final item = items[i];
      final current = i == items.length - 1;
      if (current) {
        children.add(
          Semantics(
            label: '${item.label}, 현재 위치',
            excludeSemantics: true,
            child: Text(item.label, style: b.type.copyWith(color: b.color.current, fontWeight: FontWeight.w500)),
          ),
        );
      } else {
        children.add(
          Semantics(
            link: true,
            label: item.label,
            excludeSemantics: true,
            child: OtbonTouchTarget(
              minSize: Size(0, t.size.touchMin),
              child: OtbonPressable(
                onPress: item.onPress,
                builder: (context, state) => OtbonFocusRing(
                  visible: state.focusVisible,
                  radius: t.radius.v4,
                  child: Opacity(
                    opacity: state.pressed ? 0.64 : 1,
                    child: Text(item.label, style: b.type.copyWith(color: b.color.link)),
                  ),
                ),
              ),
            ),
          ),
        );
        children.add(ExcludeSemantics(child: OtbonPathIcon(OtbonIcons.caretRight, size: b.separator, color: b.color.separator)));
      }
    }
    return Semantics(
      container: true,
      label: label,
      explicitChildNodes: true,
      child: Wrap(spacing: b.gap, crossAxisAlignment: WrapCrossAlignment.center, children: children),
    );
  }
}
