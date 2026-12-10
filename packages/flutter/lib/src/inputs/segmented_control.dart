import 'package:flutter/semantics.dart' show SemanticsRole;
import 'package:flutter/widgets.dart';

import '../foundation/pressable.dart';
import '../theme.dart';

enum OtbonSegmentedControlSize { sm, md, lg }

class OtbonSegmentedControlItem {
  const OtbonSegmentedControlItem({required this.id, required this.label, this.icon, this.isDisabled = false});
  final String id;
  final String label;
  final Widget? icon;
  final bool isDisabled;
}

/// 2~5개 중 하나를 바로 고르는 버튼 묶음. 흰 손잡이가 미끄러진다. docs/specs/segmented-control.md
class OtbonSegmentedControl extends StatefulWidget {
  const OtbonSegmentedControl({
    super.key,
    required this.label,
    required this.items,
    this.value,
    this.defaultValue,
    this.onChange,
    this.size = OtbonSegmentedControlSize.md,
    this.isFitContent = false,
    this.isDisabled = false,
  });

  final String label;
  final List<OtbonSegmentedControlItem> items;
  final String? value;
  final String? defaultValue;
  final ValueChanged<String>? onChange;
  final OtbonSegmentedControlSize size;

  /// 글자 폭만큼만. 기본은 가로를 꽉 채우고 칸을 나눈다
  final bool isFitContent;
  final bool isDisabled;

  @override
  State<OtbonSegmentedControl> createState() => _OtbonSegmentedControlState();
}

class _OtbonSegmentedControlState extends State<OtbonSegmentedControl> {
  late String _own = widget.defaultValue ?? widget.items.where((i) => !i.isDisabled).firstOrNull?.id ?? '';
  final _keys = <String, GlobalKey>{};
  final _stackKey = GlobalKey();
  Rect? _thumb;

  String get _value => widget.value ?? _own;

  void _select(String id) {
    if (id == _value) return;
    if (widget.value == null) setState(() => _own = id);
    widget.onChange?.call(id);
  }

  void _measure() {
    final box = _keys[_value]?.currentContext?.findRenderObject() as RenderBox?;
    final stack = _stackKey.currentContext?.findRenderObject() as RenderBox?;
    if (box == null || stack == null || !box.hasSize) return;
    final r = box.localToGlobal(Offset.zero, ancestor: stack) & box.size;
    if (r != _thumb) setState(() => _thumb = r);
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final sc = t.segmentedControl;
    final sz = switch (widget.size) {
      OtbonSegmentedControlSize.sm => sc.size.sm,
      OtbonSegmentedControlSize.md => sc.size.md,
      OtbonSegmentedControlSize.lg => sc.size.lg,
    };
    final pad = sc.padding;
    final inner = (sz.radius - pad).clamp(0.0, double.infinity);
    final reduce = MediaQuery.maybeDisableAnimationsOf(context) ?? false;
    final first = _thumb == null;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (mounted) _measure();
    });

    Widget item(OtbonSegmentedControlItem it) {
      final on = it.id == _value;
      final disabled = widget.isDisabled || it.isDisabled;
      final fg = disabled ? t.color.fg.disabled : (on ? sc.color.fgSelected : sc.color.fg);
      final key = _keys.putIfAbsent(it.id, GlobalKey.new);
      return Semantics(
        key: ValueKey(it.id),
        container: true,
        checked: on,
        inMutuallyExclusiveGroup: true,
        enabled: !disabled,
        label: it.label,
        child: OtbonPressable(
          excludeChildSemantics: true,
          onPress: disabled ? null : () => _select(it.id),
          builder: (context, state) => OtbonFocusRing(
            visible: state.focusVisible,
            radius: inner,
            child: Container(
              key: key,
              alignment: Alignment.center,
              padding: EdgeInsets.symmetric(horizontal: t.space.md),
              child: Opacity(
                opacity: state.pressed && !on ? 0.64 : 1,
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  spacing: t.space.xs,
                  children: [
                    if (it.icon != null) IconTheme.merge(data: IconThemeData(size: t.size.icon.sm, color: fg), child: it.icon!),
                    Flexible(
                      child: Text(
                        it.label,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: sz.type.copyWith(color: fg, fontWeight: on ? FontWeight.w600 : FontWeight.w500),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      );
    }

    final row = Row(
      mainAxisSize: widget.isFitContent ? MainAxisSize.min : MainAxisSize.max,
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        for (final it in widget.items) widget.isFitContent ? item(it) : Expanded(child: item(it)),
      ],
    );

    final control = Semantics(
      container: true,
      role: SemanticsRole.radioGroup,
      explicitChildNodes: true,
      label: widget.label,
      child: Container(
        height: sz.height,
        padding: EdgeInsets.all(pad),
        decoration: BoxDecoration(color: sc.color.track, borderRadius: BorderRadius.circular(sz.radius)),
        child: Stack(
          key: _stackKey,
          children: [
            if (_thumb != null)
              AnimatedPositioned(
                duration: first || reduce ? Duration.zero : t.motion.duration.normal,
                curve: t.motion.easing.standard,
                left: _thumb!.left,
                top: 0,
                bottom: 0,
                width: _thumb!.width,
                child: DecoratedBox(
                  decoration: BoxDecoration(
                    color: sc.color.thumb,
                    borderRadius: BorderRadius.circular(inner),
                    boxShadow: widget.isDisabled ? null : sc.elevation,
                  ),
                ),
              ),
            widget.isFitContent ? row : Positioned.fill(child: row),
          ],
        ),
      ),
    );
    return widget.isFitContent ? Align(alignment: AlignmentDirectional.centerStart, widthFactor: 1, child: control) : control;
  }
}
