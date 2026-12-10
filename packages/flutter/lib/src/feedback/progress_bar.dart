import 'package:flutter/semantics.dart' show SemanticsRole;
import 'package:flutter/widgets.dart';

import '../theme.dart';

enum OtbonProgressBarSize { sm, md, lg }

/// 얼마나 진행됐는지 보이는 막대. docs/specs/progress-bar.md
class OtbonProgressBar extends StatefulWidget {
  const OtbonProgressBar({
    super.key,
    required this.label,
    this.isLabelHidden = false,
    this.value,
    this.minValue = 0,
    this.maxValue = 100,
    this.valueLabel,
    this.isValueHidden = false,
    this.isIndeterminate = false,
    this.size = OtbonProgressBarSize.md,
  });

  final String label;
  final bool isLabelHidden;

  /// minValue~maxValue. 없으면 끝을 모르는 진행
  final double? value;
  final double minValue;
  final double maxValue;

  /// 오른쪽 값 글자. 기본은 "40%"
  final String? valueLabel;
  final bool isValueHidden;
  final bool isIndeterminate;
  final OtbonProgressBarSize size;

  @override
  State<OtbonProgressBar> createState() => _OtbonProgressBarState();
}

class _OtbonProgressBarState extends State<OtbonProgressBar> with SingleTickerProviderStateMixin {
  late final AnimationController _loop = AnimationController(vsync: this, duration: const Duration(milliseconds: 1200));

  bool get _indeterminate => widget.isIndeterminate || widget.value == null;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    _sync();
  }

  @override
  void didUpdateWidget(OtbonProgressBar old) {
    super.didUpdateWidget(old);
    _sync();
  }

  void _sync() {
    final reduce = MediaQuery.maybeDisableAnimationsOf(context) ?? false;
    if (_indeterminate && !reduce) {
      if (!_loop.isAnimating) _loop.repeat();
    } else {
      _loop.stop();
    }
  }

  @override
  void dispose() {
    _loop.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final p = t.progressBar;
    final h = switch (widget.size) {
      OtbonProgressBarSize.sm => p.size.sm,
      OtbonProgressBarSize.md => p.size.md,
      OtbonProgressBarSize.lg => p.size.lg,
    };
    final reduce = MediaQuery.maybeDisableAnimationsOf(context) ?? false;
    final ind = _indeterminate;
    final span = (widget.maxValue - widget.minValue) == 0 ? 1 : widget.maxValue - widget.minValue;
    final ratio = ind ? 0.0 : ((widget.value! - widget.minValue) / span).clamp(0.0, 1.0);
    final valueText = widget.valueLabel ?? '${(ratio * 100).round()}%';
    final radius = BorderRadius.circular(h);

    final track = ClipRRect(
      borderRadius: radius,
      child: Container(
        height: h,
        color: p.color.track,
        child: ind
            ? (reduce
                  ? Opacity(opacity: 0.4, child: ColoredBox(color: p.color.fill))
                  : AnimatedBuilder(
                      animation: _loop,
                      builder: (context, _) {
                        final v = t.motion.easing.standard.transform(_loop.value);
                        return FractionallySizedBox(
                          widthFactor: 0.4,
                          // 40% 막대가 왼쪽 밖(-40%)에서 오른쪽 밖(100%)까지. left = (x+1)/2 × 60%
                          alignment: Alignment(-7 / 3 + v * 14 / 3, 0),
                          child: DecoratedBox(decoration: BoxDecoration(color: p.color.fill, borderRadius: radius)),
                        );
                      },
                    ))
            : Align(
                alignment: AlignmentDirectional.centerStart,
                child: TweenAnimationBuilder<double>(
                  tween: Tween(end: ratio),
                  duration: reduce ? Duration.zero : p.duration,
                  curve: t.motion.easing.standard,
                  builder: (context, r, _) => FractionallySizedBox(
                    widthFactor: r,
                    heightFactor: 1,
                    child: DecoratedBox(decoration: BoxDecoration(color: p.color.fill, borderRadius: radius)),
                  ),
                ),
              ),
      ),
    );

    final showValue = !widget.isValueHidden && !ind;
    // progressBar 역할은 값이 숫자나 %여야 한다. 직접 준 값 글자는 이름 뒤에 붙인다
    return Semantics(
      container: true,
      role: ind ? null : SemanticsRole.progressBar,
      label: widget.valueLabel == null || ind ? widget.label : '${widget.label}, ${widget.valueLabel}',
      value: ind ? null : '${(ratio * 100).round()}%',
      minValue: ind ? null : '0',
      maxValue: ind ? null : '100',
      child: ExcludeSemantics(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          spacing: t.space.xs,
          children: [
            if (!widget.isLabelHidden || showValue)
              Row(
                spacing: t.space.sm,
                children: [
                  if (!widget.isLabelHidden)
                    Expanded(child: Text(widget.label, style: p.labelType.copyWith(color: p.color.label)))
                  else
                    const Spacer(),
                  if (showValue)
                    Text(
                      valueText,
                      style: p.labelType.copyWith(color: p.color.label, fontFeatures: const [FontFeature.tabularFigures()]),
                    ),
                ],
              ),
            track,
          ],
        ),
      ),
    );
  }
}
