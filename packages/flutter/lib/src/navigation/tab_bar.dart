import 'package:flutter/semantics.dart' show SemanticsRole;
import 'package:flutter/widgets.dart';

import '../display/badge.dart';
import '../foundation/pressable.dart';
import '../theme.dart';

/// [OtbonTabBar]의 탭 하나
@immutable
class OtbonTabBarItem {
  const OtbonTabBarItem({required this.id, required this.label, required this.icon, this.selectedIcon, this.badge});

  final String id;
  final String label;
  final Widget icon;

  /// 고른 탭의 아이콘(보통 채운 아이콘)
  final Widget? selectedIcon;

  /// 새 소식 수
  final int? badge;
}

/// 앱 맨 아래 주 메뉴. 기기 아래쪽 안전 영역(홈 표시줄)을 포함한다. docs/specs/tab-bar.md
class OtbonTabBar extends StatelessWidget {
  const OtbonTabBar({super.key, required this.items, required this.selectedId, this.onChanged, this.onReselect});

  final List<OtbonTabBarItem> items;
  final String selectedId;
  final ValueChanged<String>? onChanged;

  /// 고른 탭을 다시 누르면(맨 위로 스크롤 등)
  final ValueChanged<String>? onReselect;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final tb = t.tabBar;
    final bottom = MediaQuery.paddingOf(context).bottom;
    return Semantics(
      container: true,
      role: SemanticsRole.tabBar,
      explicitChildNodes: true,
      child: Container(
        height: tb.height + bottom,
        padding: EdgeInsets.only(bottom: bottom),
        decoration: BoxDecoration(
          color: tb.color.bg,
          border: Border(
            top: BorderSide(width: t.borderWidth.v1, color: tb.color.border),
          ),
        ),
        child: Row(
          children: [
            for (final (i, it) in items.indexed)
              Expanded(
                child: Builder(
                  builder: (context) {
                    final on = it.id == selectedId;
                    final fg = on ? tb.color.fgSelected : tb.color.fg;
                    return Semantics(
                      container: true,
                      role: SemanticsRole.tab,
                      selected: on,
                      label: (it.badge ?? 0) > 0 ? '${it.label}, 새 소식 ${it.badge}개' : it.label,
                      hint: '${items.length}개 중 ${i + 1}번째',
                      child: OtbonPressable(
                        excludeChildSemantics: true,
                        onPressed: () => on ? onReselect?.call(it.id) : onChanged?.call(it.id),
                        builder: (context, state) => DecoratedBox(
                          decoration: BoxDecoration(
                            borderRadius: BorderRadius.circular(t.radius.control),
                            border: state.focusVisible ? Border.all(width: t.focusRing.width, color: t.color.border.focus) : null,
                          ),
                          child: Opacity(
                            opacity: state.pressed ? t.opacity.v64 : 1,
                            child: Column(
                              mainAxisAlignment: MainAxisAlignment.center,
                              spacing: tb.gap,
                              children: [
                                Stack(
                                  clipBehavior: Clip.none,
                                  children: [
                                    IconTheme.merge(
                                      data: IconThemeData(size: tb.icon, color: fg),
                                      child: on ? (it.selectedIcon ?? it.icon) : it.icon,
                                    ),
                                    if ((it.badge ?? 0) > 0)
                                      Positioned(
                                        top: -t.space.xs,
                                        left: tb.icon - t.space.sm,
                                        child: OtbonBadge.count(it.badge!, isOutlined: true),
                                      ),
                                  ],
                                ),
                                Text(
                                  it.label,
                                  maxLines: 1,
                                  overflow: TextOverflow.ellipsis,
                                  style: tb.labelType.copyWith(fontWeight: on ? t.fontWeight.semibold : null, color: fg),
                                ),
                              ],
                            ),
                          ),
                        ),
                      ),
                    );
                  },
                ),
              ),
          ],
        ),
      ),
    );
  }
}
