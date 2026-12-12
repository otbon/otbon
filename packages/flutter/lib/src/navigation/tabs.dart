import 'package:flutter/semantics.dart' show SemanticsRole;
import 'package:flutter/widgets.dart';

import '../foundation/pressable.dart';
import '../theme.dart';

/// [OtbonTabs]의 탭 하나
@immutable
class OtbonTabsItem {
  const OtbonTabsItem({required this.id, required this.label, this.count, this.isDisabled = false});

  final String id;
  final String label;

  /// 개수(천 단위 쉼표)
  final int? count;
  final bool isDisabled;
}

enum OtbonTabsVariant {
  /// 같은 너비로 나눔
  fixed,

  /// 글자 너비, 가로 스크롤
  scrollable,
}

enum OtbonTabsSize { md, sm }

/// 한 화면 안의 탭. 모든 탭을 굵게 두고 색으로 선택, 표시줄은 미끄러진다. docs/specs/tabs.md
///
/// 탭 내용은 [OtbonTabPanel] 또는 앱이 [selectedId]로 직접 바꾼다.
class OtbonTabs extends StatefulWidget {
  const OtbonTabs({
    super.key,
    required this.items,
    required this.selectedId,
    this.onChange,
    this.variant = OtbonTabsVariant.fixed,
    this.size = OtbonTabsSize.md,
    this.accessibilityLabel,
  });

  final List<OtbonTabsItem> items;
  final String selectedId;
  final ValueChanged<String>? onChange;
  final OtbonTabsVariant variant;
  final OtbonTabsSize size;
  final String? accessibilityLabel;

  @override
  State<OtbonTabs> createState() => _OtbonTabsState();
}

class _OtbonTabsState extends State<OtbonTabs> {
  final _rowKey = GlobalKey();
  final Map<String, GlobalKey> _keys = {};
  final _scroll = ScrollController();
  Rect? _indicator;

  GlobalKey _keyOf(String id) => _keys.putIfAbsent(id, GlobalKey.new);

  void _measure({bool reveal = false}) {
    final row = _rowKey.currentContext?.findRenderObject() as RenderBox?;
    final tab = _keyOf(widget.selectedId).currentContext?.findRenderObject() as RenderBox?;
    if (row == null || tab == null || !tab.hasSize) return;
    final inset = widget.variant == OtbonTabsVariant.fixed ? OtbonTheme.of(context).tabs.paddingX : 0.0;
    final topLeft = tab.localToGlobal(Offset.zero, ancestor: row);
    final r = Rect.fromLTWH(topLeft.dx + inset, 0, tab.size.width - inset * 2, 0);
    if (r != _indicator) setState(() => _indicator = r);
    // 고른 탭이 바뀌었을 때만, 탭 줄 안에서만 가운데로 스크롤한다.
    // Scrollable.ensureVisible은 바깥 화면 스크롤까지 움직여서(화면이 탭 쪽으로 끌려 내려감) 쓰지 않는다
    if (reveal && widget.variant == OtbonTabsVariant.scrollable && _scroll.hasClients) {
      final pos = _scroll.position;
      final target = (topLeft.dx + tab.size.width / 2 - pos.viewportDimension / 2).clamp(pos.minScrollExtent, pos.maxScrollExtent);
      final reduce = MediaQuery.maybeDisableAnimationsOf(context) ?? false;
      if (reduce) {
        _scroll.jumpTo(target);
      } else {
        _scroll.animateTo(
          target,
          duration: OtbonTheme.of(context).motion.duration.normal,
          curve: OtbonTheme.of(context).motion.easing.standard,
        );
      }
    }
  }

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) => mounted ? _measure(reveal: true) : null);
  }

  @override
  void didUpdateWidget(OtbonTabs old) {
    super.didUpdateWidget(old);
    final changed = old.selectedId != widget.selectedId;
    WidgetsBinding.instance.addPostFrameCallback((_) => mounted ? _measure(reveal: changed) : null);
  }

  @override
  void dispose() {
    _scroll.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final tb = t.tabs;
    final sm = widget.size == OtbonTabsSize.sm;
    final type = sm ? tb.typeSm : tb.type;
    final fixed = widget.variant == OtbonTabsVariant.fixed;
    final reduce = MediaQuery.maybeDisableAnimationsOf(context) ?? false;

    Widget tab(OtbonTabsItem it) {
      final on = it.id == widget.selectedId;
      final count = it.count;
      final countText = count?.toString().replaceAllMapped(RegExp(r'\B(?=(\d{3})+(?!\d))'), (_) => ',');
      final cell = Semantics(
        container: true,
        role: SemanticsRole.tab,
        selected: on,
        enabled: !it.isDisabled,
        label: countText == null ? it.label : '${it.label} $countText',
        child: OtbonPressable(
          key: _keyOf(it.id),
          excludeChildSemantics: true,
          onPress: it.isDisabled ? null : () => widget.onChange?.call(it.id),
          builder: (context, state) => Container(
            constraints: BoxConstraints(minHeight: sm ? tb.heightSm : tb.height),
            padding: EdgeInsets.symmetric(horizontal: tb.paddingX),
            foregroundDecoration: state.focusVisible
                ? BoxDecoration(
                    border: Border.all(width: t.focusRing.width, color: t.color.border.focus),
                  )
                : null,
            child: Row(
              mainAxisSize: fixed ? MainAxisSize.max : MainAxisSize.min,
              mainAxisAlignment: MainAxisAlignment.center,
              spacing: t.space.xs,
              children: [
                Flexible(
                  child: Opacity(
                    opacity: state.pressed ? t.opacity.v64 : 1,
                    child: Text(
                      it.label,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: type.copyWith(color: it.isDisabled ? t.color.fg.disabled : (on ? tb.color.fgSelected : tb.color.fg)),
                    ),
                  ),
                ),
                if (countText != null) Text(countText, style: type.copyWith(color: t.color.fg.tertiary)),
              ],
            ),
          ),
        ),
      );
      return fixed ? Expanded(child: cell) : cell;
    }

    final ind = _indicator;
    final row = Stack(
      key: _rowKey,
      children: [
        Padding(
          padding: EdgeInsets.symmetric(horizontal: fixed ? 0 : tb.listPaddingX),
          child: Row(mainAxisSize: fixed ? MainAxisSize.max : MainAxisSize.min, children: [for (final it in widget.items) tab(it)]),
        ),
        if (ind != null)
          AnimatedPositioned(
            duration: reduce ? Duration.zero : t.motion.duration.normal,
            curve: t.motion.easing.standard,
            left: ind.left,
            width: ind.width,
            bottom: 0,
            height: tb.indicator,
            child: IgnorePointer(child: ColoredBox(color: tb.color.indicator)),
          ),
      ],
    );
    // 탭 목록 역할은 탭들을 바로 감싸야 한다(스크롤 노드가 사이에 끼면 접근성 검사에서 오류)
    final list = Semantics(container: true, role: SemanticsRole.tabBar, explicitChildNodes: true, label: widget.accessibilityLabel, child: row);
    return DecoratedBox(
      decoration: BoxDecoration(
        border: Border(
          bottom: BorderSide(width: t.borderWidth.v1, color: tb.color.border),
        ),
      ),
      child: fixed ? list : SingleChildScrollView(controller: _scroll, scrollDirection: Axis.horizontal, child: list),
    );
  }
}

/// 고른 탭의 내용. [OtbonTabs]의 selectedId와 같을 때만 그린다
class OtbonTabPanel extends StatelessWidget {
  const OtbonTabPanel({super.key, required this.id, required this.selectedId, required this.child});

  final String id;
  final String selectedId;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    if (id != selectedId) return const SizedBox.shrink();
    return Semantics(container: true, role: SemanticsRole.tabPanel, explicitChildNodes: true, child: child);
  }
}
