import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';

import '../foundation/icons.dart';
import '../foundation/pressable.dart';
import '../theme.dart';

enum OtbonRatingSize { sm, md, lg }

/// 별점 고르기와 보여 주기. docs/specs/rating.md
class OtbonRating extends StatefulWidget {
  const OtbonRating({
    super.key,
    this.label = '별점',
    this.value,
    this.defaultValue,
    this.onChange,
    this.maxValue = 5,
    this.isReadOnly = false,
    this.isDisabled = false,
    this.size,
    this.isValueShown = false,
    this.count,
  });

  final String label;
  final double? value;
  final double? defaultValue;
  final ValueChanged<double>? onChange;

  /// 별 개수
  final int maxValue;

  /// 보여 주기만. 0.5 단위까지 반만 칠한다
  final bool isReadOnly;
  final bool isDisabled;

  /// 기본: 고르기 md, 보여 주기 sm
  final OtbonRatingSize? size;

  /// 읽기 전용에서 옆에 숫자("4.5")
  final bool isValueShown;

  /// 읽기 전용에서 숫자 옆 개수("(128)")
  final int? count;

  @override
  State<OtbonRating> createState() => _OtbonRatingState();
}

String _comma(int n) => n.toString().replaceAllMapped(RegExp(r'\B(?=(\d{3})+(?!\d))'), (_) => ',');

class _OtbonRatingState extends State<OtbonRating> {
  late double _own = widget.defaultValue ?? 0;
  bool _focusVisible = false;

  double get _current => (widget.value ?? _own).clamp(0, widget.maxValue).toDouble();

  void _set(double v) {
    final next = v.round().clamp(0, widget.maxValue).toDouble();
    if (next == _current) return;
    if (widget.value == null) setState(() => _own = next);
    widget.onChange?.call(next);
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final r = t.rating;
    final sizeKey = widget.size ?? (widget.isReadOnly ? OtbonRatingSize.sm : OtbonRatingSize.md);
    final sz = switch (sizeKey) {
      OtbonRatingSize.sm => r.size.sm,
      OtbonRatingSize.md => r.size.md,
      OtbonRatingSize.lg => r.size.lg,
    };
    final current = _current;
    final max = widget.maxValue;
    final rowWidth = max * sz.icon + (max - 1) * sz.gap;
    final fillColor = widget.isDisabled ? t.color.fg.disabled : r.color.fill;

    final stars = SizedBox(
      width: rowWidth,
      child: Row(
        spacing: sz.gap,
        children: [
          for (var i = 0; i < max; i++)
            () {
              final fill = (current - i).clamp(0.0, 1.0);
              final part = widget.isReadOnly ? (fill * 2).round() / 2 : fill.roundToDouble();
              return SizedBox.square(
                dimension: sz.icon,
                child: Stack(
                  children: [
                    OtbonPathIcon(OtbonIcons.star, size: sz.icon, color: r.color.empty),
                    if (part > 0)
                      ClipRect(
                        child: Align(
                          alignment: AlignmentDirectional.centerStart,
                          widthFactor: part,
                          child: OtbonPathIcon(OtbonIcons.star, size: sz.icon, color: fillColor),
                        ),
                      ),
                  ],
                ),
              );
            }(),
        ],
      ),
    );

    if (widget.isReadOnly) {
      final text = current == current.roundToDouble() ? current.toInt().toString() : current.toStringAsFixed(1);
      final n = widget.count == null ? null : _comma(widget.count!);
      return Semantics(
        container: true,
        image: true,
        label: '${widget.label} $max점 만점에 $text점${n != null ? ', $n개' : ''}',
        child: ExcludeSemantics(
          child: Row(
            mainAxisSize: MainAxisSize.min,
            spacing: sizeKey == OtbonRatingSize.sm ? t.space.v2xs : t.space.xs,
            children: [
              stars,
              if (widget.isValueShown)
                Text(
                  text,
                  style: r.valueType.copyWith(color: r.color.value, fontWeight: FontWeight.w600, fontFeatures: const [FontFeature.tabularFigures()]),
                ),
              if (n != null) Text('($n)', style: r.countType.copyWith(color: r.color.count)),
            ],
          ),
        ),
      );
    }

    final v = current.toInt();
    // 누른 자리의 별까지(별의 왼쪽 반을 눌러도 그 별)
    void fromX(double x) => _set(((x / rowWidth).clamp(0.0, 1.0) * max).ceilToDouble().clamp(1, max).toDouble());
    final disabled = widget.isDisabled;
    return Semantics(
      container: true,
      slider: true,
      label: widget.label,
      value: '$max점 만점 중 $v점',
      increasedValue: '$max점 만점 중 ${(v + 1).clamp(0, max)}점',
      decreasedValue: '$max점 만점 중 ${(v - 1).clamp(0, max)}점',
      enabled: !disabled,
      onIncrease: disabled ? null : () => _set(current + 1),
      onDecrease: disabled ? null : () => _set(current - 1),
      child: ExcludeSemantics(
        child: Focus(
          canRequestFocus: !disabled,
          onFocusChange: (f) => setState(() => _focusVisible = f && FocusManager.instance.highlightMode == FocusHighlightMode.traditional),
          onKeyEvent: (node, e) {
            if (disabled || (e is! KeyDownEvent && e is! KeyRepeatEvent)) return KeyEventResult.ignored;
            final k = e.logicalKey;
            if (k == LogicalKeyboardKey.arrowRight || k == LogicalKeyboardKey.arrowUp) {
              _set(current + 1);
            } else if (k == LogicalKeyboardKey.arrowLeft || k == LogicalKeyboardKey.arrowDown) {
              _set(current - 1);
            } else if (k == LogicalKeyboardKey.home) {
              _set(0);
            } else if (k == LogicalKeyboardKey.end) {
              _set(max.toDouble());
            } else {
              return KeyEventResult.ignored;
            }
            return KeyEventResult.handled;
          },
          child: GestureDetector(
            behavior: HitTestBehavior.opaque,
            onTapDown: disabled ? null : (d) => fromX(d.localPosition.dx),
            onHorizontalDragUpdate: disabled ? null : (d) => fromX(d.localPosition.dx),
            child: OtbonFocusRing(
              visible: _focusVisible,
              radius: t.radius.control,
              child: ConstrainedBox(
                constraints: BoxConstraints(minHeight: t.size.touchMin),
                child: Align(alignment: AlignmentDirectional.centerStart, widthFactor: 1, child: stars),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
