import 'package:flutter/widgets.dart';

import '../foundation/icons.dart';
import '../foundation/pressable.dart';
import '../foundation/touch_target.dart';
import '../theme.dart';

enum OtbonPaginationVariant { pages, compact }

/// 1 … 4 5 6 … 20처럼 보일 번호를 고른다(웹·RN과 같은 규칙). null은 줄임표
List<int?> otbonPageItems(int page, int count, {int siblings = 1}) {
  final total = siblings * 2 + 5;
  if (count <= total) return [for (var i = 1; i <= count; i++) i];
  final left = (page - siblings).clamp(1, count);
  final right = (page + siblings).clamp(1, count);
  final side = siblings * 2 + 3;
  if (left <= 3) return [for (var i = 1; i <= side; i++) i, null, count];
  if (right >= count - 2) return [1, null, for (var i = count - side + 1; i <= count; i++) i];
  return [1, null, for (var i = left; i <= right; i++) i, null, count];
}

/// 목록을 쪽으로 나눠 넘긴다. 앱에서는 더 불러오기를 먼저 생각한다. docs/specs/pagination.md
class OtbonPagination extends StatefulWidget {
  const OtbonPagination({
    super.key,
    required this.pageCount,
    this.value,
    this.defaultValue = 1,
    this.onChange,
    this.variant = OtbonPaginationVariant.compact,
    this.siblingCount = 1,
    this.label = '페이지',
  });

  final int pageCount;

  /// 지금 쪽(1부터)
  final int? value;
  final int defaultValue;
  final ValueChanged<int>? onChange;

  /// 앱 기본은 compact("3 / 12")
  final OtbonPaginationVariant variant;
  final int siblingCount;
  final String label;

  @override
  State<OtbonPagination> createState() => _OtbonPaginationState();
}

class _OtbonPaginationState extends State<OtbonPagination> {
  late int _own = widget.defaultValue;

  int get _page => (widget.value ?? _own).clamp(1, widget.pageCount < 1 ? 1 : widget.pageCount);

  void _go(int n) {
    final next = n.clamp(1, widget.pageCount);
    if (next == _page) return;
    if (widget.value == null) setState(() => _own = next);
    widget.onChange?.call(next);
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final p = t.pagination;
    final page = _page;

    Widget item({required String label, bool current = false, bool disabled = false, required VoidCallback onTap, required Widget Function(Color fg) child}) =>
        Semantics(
          button: true,
          selected: current,
          enabled: !disabled,
          label: label,
          excludeSemantics: true,
          child: OtbonTouchTarget(
            minSize: Size.square(t.size.touchMin),
            child: OtbonPressable(
              onPress: disabled ? null : onTap,
              builder: (context, state) => OtbonFocusRing(
                visible: state.focusVisible,
                radius: p.radius,
                child: Container(
                  constraints: BoxConstraints(minWidth: p.item, minHeight: p.item),
                  padding: EdgeInsets.symmetric(horizontal: t.space.xs),
                  alignment: Alignment.center,
                  decoration: BoxDecoration(
                    color: current ? p.color.bgSelected : (disabled ? null : state.layer(context)),
                    borderRadius: BorderRadius.circular(p.radius),
                  ),
                  child: child(disabled ? p.color.fgDisabled : (current ? p.color.fgSelected : p.color.fg)),
                ),
              ),
            ),
          ),
        );

    final tabular = const [FontFeature.tabularFigures()];
    List<Widget> build(OtbonPaginationVariant variant, int siblings) => <Widget>[
      item(
        label: '이전 페이지',
        disabled: page <= 1,
        onTap: () => _go(page - 1),
        child: (fg) => OtbonPathIcon(OtbonIcons.caretLeft, size: p.icon, color: fg),
      ),
      if (variant == OtbonPaginationVariant.compact)
        Semantics(
          liveRegion: true,
          label: '${widget.pageCount}쪽 중 $page쪽',
          excludeSemantics: true,
          child: Container(
            constraints: BoxConstraints(minWidth: t.size.control.lg),
            padding: EdgeInsets.symmetric(horizontal: t.space.sm),
            alignment: Alignment.center,
            child: Text.rich(
              TextSpan(
                children: [
                  TextSpan(text: '$page', style: TextStyle(color: p.color.fgSelected, fontWeight: FontWeight.w600)),
                  TextSpan(text: ' / ${widget.pageCount}'),
                ],
              ),
              style: p.type.copyWith(color: p.color.fg, fontFeatures: tabular),
            ),
          ),
        )
      else
        for (final n in otbonPageItems(page, widget.pageCount, siblings: siblings))
          n == null
              ? ExcludeSemantics(
                  child: SizedBox(
                    width: t.space.lg,
                    child: Text('…', textAlign: TextAlign.center, style: p.type.copyWith(color: p.color.fg)),
                  ),
                )
              : item(
                  label: '$n페이지',
                  current: n == page,
                  onTap: () => _go(n),
                  child: (fg) => Text(
                    '$n',
                    style: p.type.copyWith(color: fg, fontWeight: n == page ? FontWeight.w600 : null, fontFeatures: tabular),
                  ),
                ),
      item(
        label: '다음 페이지',
        disabled: page >= widget.pageCount,
        onTap: () => _go(page + 1),
        child: (fg) => OtbonPathIcon(OtbonIcons.caretRight, size: p.icon, color: fg),
      ),
    ];
    // 번호형이 폭에 들지 않으면 옆 번호를 줄이고, 그래도 안 되면 "3 / 12"로(웹은 넓은 화면이 기본이라 그대로)
    double widthOf(int siblings) {
      final items = otbonPageItems(page, widget.pageCount, siblings: siblings);
      final gaps = items.where((n) => n == null).length;
      final count = items.length - gaps + 2;
      return count * p.item + gaps * t.space.lg + (items.length + 1) * p.gap;
    }

    return Semantics(
      container: true,
      label: widget.label,
      explicitChildNodes: true,
      child: LayoutBuilder(
        builder: (context, box) {
          var variant = widget.variant;
          var siblings = widget.siblingCount;
          if (variant == OtbonPaginationVariant.pages && box.hasBoundedWidth) {
            while (siblings > 0 && widthOf(siblings) > box.maxWidth) {
              siblings--;
            }
            if (widthOf(siblings) > box.maxWidth) variant = OtbonPaginationVariant.compact;
          }
          return Row(mainAxisSize: MainAxisSize.min, spacing: p.gap, children: build(variant, siblings));
        },
      ),
    );
  }
}
