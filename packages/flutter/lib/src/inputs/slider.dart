import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';

import '../foundation/pressable.dart';
import '../theme.dart';

class OtbonSliderMark {
  const OtbonSliderMark({required this.value, required this.label});
  final double value;
  final String label;
}

String _plain(double v) => v == v.roundToDouble() ? v.toInt().toString() : v.toString();

/// 막대를 끌어 숫자 하나를 고른다. 범위는 [OtbonRangeSlider]. docs/specs/slider.md
class OtbonSlider extends StatefulWidget {
  const OtbonSlider({
    super.key,
    required this.label,
    this.isLabelHidden = false,
    this.value,
    this.defaultValue,
    this.onChange,
    this.onChangeEnd,
    this.minValue = 0,
    this.maxValue = 100,
    this.step = 1,
    this.formatValue = _plain,
    this.isValueHidden = false,
    this.marks = const [],
    this.isDisabled = false,
  });

  final String label;
  final bool isLabelHidden;
  final double? value;
  final double? defaultValue;
  final ValueChanged<double>? onChange;

  /// 손을 뗐을 때(서버 요청은 여기서)
  final ValueChanged<double>? onChangeEnd;
  final double minValue;
  final double maxValue;
  final double step;

  /// 값 글자. 오른쪽 위와 스크린리더가 같은 글자를 쓴다
  final String Function(double value) formatValue;
  final bool isValueHidden;
  final List<OtbonSliderMark> marks;
  final bool isDisabled;

  @override
  State<OtbonSlider> createState() => _OtbonSliderState();
}

class _OtbonSliderState extends State<OtbonSlider> {
  late double _own = widget.defaultValue ?? widget.minValue;

  @override
  Widget build(BuildContext context) {
    final v = widget.value ?? _own;
    return _SliderCore(
      label: widget.label,
      isLabelHidden: widget.isLabelHidden,
      values: [v],
      thumbLabels: [widget.label],
      onChange: (vs) {
        if (widget.value == null) setState(() => _own = vs[0]);
        widget.onChange?.call(vs[0]);
      },
      onChangeEnd: (vs) => widget.onChangeEnd?.call(vs[0]),
      minValue: widget.minValue,
      maxValue: widget.maxValue,
      step: widget.step,
      formatValue: widget.formatValue,
      isValueHidden: widget.isValueHidden,
      marks: widget.marks,
      isDisabled: widget.isDisabled,
    );
  }
}

/// 막대를 끌어 범위를 고른다(가격대). 웹·RN의 value={[최소, 최대]}. docs/specs/slider.md
class OtbonRangeSlider extends StatefulWidget {
  const OtbonRangeSlider({
    super.key,
    required this.label,
    this.isLabelHidden = false,
    this.value,
    this.defaultValue,
    this.onChange,
    this.onChangeEnd,
    this.minValue = 0,
    this.maxValue = 100,
    this.step = 1,
    this.formatValue = _plain,
    this.isValueHidden = false,
    this.marks = const [],
    this.thumbLabels = const ('최소', '최대'),
    this.isDisabled = false,
  });

  final String label;
  final bool isLabelHidden;
  /// (최소, 최대)
  final (double, double)? value;
  final (double, double)? defaultValue;
  final ValueChanged<(double, double)>? onChange;
  final ValueChanged<(double, double)>? onChangeEnd;
  final double minValue;
  final double maxValue;
  final double step;
  final String Function(double value) formatValue;
  final bool isValueHidden;
  final List<OtbonSliderMark> marks;
  final (String, String) thumbLabels;
  final bool isDisabled;

  @override
  State<OtbonRangeSlider> createState() => _OtbonRangeSliderState();
}

class _OtbonRangeSliderState extends State<OtbonRangeSlider> {
  late (double, double) _own = widget.defaultValue ?? (widget.minValue, widget.maxValue);

  @override
  Widget build(BuildContext context) {
    final v = widget.value ?? _own;
    return _SliderCore(
      label: widget.label,
      isLabelHidden: widget.isLabelHidden,
      values: [v.$1, v.$2],
      thumbLabels: ['${widget.label} ${widget.thumbLabels.$1}', '${widget.label} ${widget.thumbLabels.$2}'],
      onChange: (vs) {
        final r = (vs[0], vs[1]);
        if (widget.value == null) setState(() => _own = r);
        widget.onChange?.call(r);
      },
      onChangeEnd: (vs) => widget.onChangeEnd?.call((vs[0], vs[1])),
      minValue: widget.minValue,
      maxValue: widget.maxValue,
      step: widget.step,
      formatValue: widget.formatValue,
      isValueHidden: widget.isValueHidden,
      marks: widget.marks,
      isDisabled: widget.isDisabled,
    );
  }
}

class _SliderCore extends StatefulWidget {
  const _SliderCore({
    required this.label,
    required this.isLabelHidden,
    required this.values,
    required this.thumbLabels,
    required this.onChange,
    required this.onChangeEnd,
    required this.minValue,
    required this.maxValue,
    required this.step,
    required this.formatValue,
    required this.isValueHidden,
    required this.marks,
    required this.isDisabled,
  });

  final String label;
  final bool isLabelHidden;
  final List<double> values;
  final List<String> thumbLabels;
  final ValueChanged<List<double>> onChange;
  final ValueChanged<List<double>> onChangeEnd;
  final double minValue;
  final double maxValue;
  final double step;
  final String Function(double value) formatValue;
  final bool isValueHidden;
  final List<OtbonSliderMark> marks;
  final bool isDisabled;

  @override
  State<_SliderCore> createState() => _SliderCoreState();
}

class _SliderCoreState extends State<_SliderCore> {
  int _active = 0;
  bool _dragging = false;

  /// 부모가 다시 그리기 전에도 놓을 때(onChangeEnd) 마지막 값을 알도록
  late List<double> _latest = widget.values;
  late final List<FocusNode> _focus = [FocusNode(), FocusNode()];
  final _focusVisible = [false, false];

  @override
  void dispose() {
    for (final f in _focus) {
      f.dispose();
    }
    super.dispose();
  }

  double get _span => (widget.maxValue - widget.minValue) == 0 ? 1 : widget.maxValue - widget.minValue;

  double _snap(double v) {
    final s = ((v - widget.minValue) / widget.step).round() * widget.step + widget.minValue;
    return s.clamp(widget.minValue, widget.maxValue).toDouble();
  }

  @override
  void didUpdateWidget(_SliderCore old) {
    super.didUpdateWidget(old);
    _latest = widget.values;
  }

  void _set(int i, double v) {
    final next = [..._latest];
    final range = next.length > 1;
    final lo = range && i == 1 ? next[0] : widget.minValue;
    final hi = range && i == 0 ? next[1] : widget.maxValue;
    next[i] = _snap(v).clamp(lo, hi).toDouble();
    if (next[i] != _latest[i]) {
      _latest = next;
      widget.onChange(next);
    }
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final s = t.slider;
    final values = widget.values;
    final range = values.length > 1;
    final disabled = widget.isDisabled;
    final showHead = !widget.isLabelHidden || !widget.isValueHidden;

    return LayoutBuilder(
      builder: (context, box) {
        final width = box.maxWidth;
        final usable = (width - s.thumb).clamp(1.0, double.infinity);
        double xOf(double v) => (v - widget.minValue) / _span * usable;
        double valueAt(double x) => widget.minValue + (x - s.thumb / 2) / usable * _span;
        int nearest(double v) => !range ? 0 : ((v - values[0]).abs() <= (v - values[1]).abs() ? 0 : 1);

        void start(double x) {
          final v = valueAt(x);
          _active = nearest(v);
          setState(() => _dragging = true);
          _set(_active, v);
        }

        void end() {
          if (_dragging) setState(() => _dragging = false);
          widget.onChangeEnd(_latest);
        }

        final fillLeft = range ? xOf(values[0]) + s.thumb / 2 : 0.0;
        final fillRight = xOf(values[range ? 1 : 0]) + s.thumb / 2;

        Widget thumb(int i) {
          final v = values[i];
          final text = widget.formatValue(v);
          return Positioned(
            left: xOf(v),
            top: (s.height - s.thumb) / 2,
            child: Semantics(
              slider: true,
              label: widget.thumbLabels[i],
              value: text,
              increasedValue: widget.formatValue(_snap(v + widget.step)),
              decreasedValue: widget.formatValue(_snap(v - widget.step)),
              enabled: !disabled,
              onIncrease: disabled ? null : () => _set(i, v + widget.step),
              onDecrease: disabled ? null : () => _set(i, v - widget.step),
              child: Focus(
                focusNode: _focus[i],
                canRequestFocus: !disabled,
                onFocusChange: (f) => setState(() => _focusVisible[i] = f && FocusManager.instance.highlightMode == FocusHighlightMode.traditional),
                onKeyEvent: (node, e) {
                  if (e is! KeyDownEvent && e is! KeyRepeatEvent) return KeyEventResult.ignored;
                  final k = e.logicalKey;
                  final big = (_span / 10).clamp(widget.step, double.infinity);
                  double? next;
                  if (k == LogicalKeyboardKey.arrowRight || k == LogicalKeyboardKey.arrowUp) next = v + widget.step;
                  if (k == LogicalKeyboardKey.arrowLeft || k == LogicalKeyboardKey.arrowDown) next = v - widget.step;
                  if (k == LogicalKeyboardKey.pageUp) next = v + big;
                  if (k == LogicalKeyboardKey.pageDown) next = v - big;
                  if (k == LogicalKeyboardKey.home) next = widget.minValue;
                  if (k == LogicalKeyboardKey.end) next = widget.maxValue;
                  if (next == null) return KeyEventResult.ignored;
                  _set(i, next);
                  widget.onChangeEnd(_latest);
                  return KeyEventResult.handled;
                },
                child: ExcludeSemantics(
                  child: OtbonFocusRing(
                    visible: _focusVisible[i],
                    radius: s.thumb,
                    child: AnimatedScale(
                      scale: _dragging && _active == i ? 1.1 : 1,
                      duration: (MediaQuery.maybeDisableAnimationsOf(context) ?? false) ? Duration.zero : t.motion.duration.fast,
                      child: Container(
                        width: s.thumb,
                        height: s.thumb,
                        decoration: BoxDecoration(
                          shape: BoxShape.circle,
                          color: s.color.thumb,
                          border: Border.all(color: s.color.thumbBorder),
                          boxShadow: disabled ? null : s.thumbElevation,
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          );
        }

        final radius = BorderRadius.circular(s.trackHeight);
        final track = GestureDetector(
          behavior: HitTestBehavior.opaque,
          onHorizontalDragStart: disabled ? null : (d) => start(d.localPosition.dx),
          onHorizontalDragUpdate: disabled ? null : (d) => _set(_active, valueAt(d.localPosition.dx)),
          onHorizontalDragEnd: disabled ? null : (_) => end(),
          onTapDown: disabled ? null : (d) => start(d.localPosition.dx),
          onTapUp: disabled ? null : (_) => end(),
          child: SizedBox(
            height: s.height,
            child: Stack(
              clipBehavior: Clip.none,
              children: [
                Positioned(
                  left: 0,
                  right: 0,
                  top: (s.height - s.trackHeight) / 2,
                  height: s.trackHeight,
                  child: DecoratedBox(decoration: BoxDecoration(color: s.color.track, borderRadius: radius)),
                ),
                Positioned(
                  left: fillLeft,
                  width: (fillRight - fillLeft).clamp(0.0, double.infinity),
                  top: (s.height - s.trackHeight) / 2,
                  height: s.trackHeight,
                  child: DecoratedBox(
                    decoration: BoxDecoration(color: disabled ? s.color.fillDisabled : s.color.fill, borderRadius: radius),
                  ),
                ),
                for (var i = 0; i < values.length; i++) thumb(i),
              ],
            ),
          ),
        );

        return Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            if (showHead)
              // 이름과 값은 손잡이가 읽는다. 위 글자는 보이기만
              ExcludeSemantics(
                child: Row(
                  spacing: t.space.sm,
                  children: [
                    if (!widget.isLabelHidden)
                      Expanded(child: Text(widget.label, style: s.labelType.copyWith(color: s.color.label)))
                    else
                      const Spacer(),
                    if (!widget.isValueHidden)
                      ExcludeSemantics(
                        child: Text(
                          values.map(widget.formatValue).join(' ~ '),
                          style: s.labelType.copyWith(color: t.color.fg.base, fontFeatures: const [FontFeature.tabularFigures()]),
                        ),
                      ),
                  ],
                ),
              ),
            track,
            if (widget.marks.isNotEmpty)
              ExcludeSemantics(
                child: SizedBox(
                  height: s.markType.fontSize! * (s.markType.height ?? 1),
                  child: Stack(
                    clipBehavior: Clip.none,
                    children: [
                      for (final m in widget.marks)
                        if (m.value <= widget.minValue)
                          Positioned(left: 0, child: _markText(m, s.markType.copyWith(color: disabled ? t.color.fg.disabled : s.color.mark)))
                        else if (m.value >= widget.maxValue)
                          Positioned(right: 0, child: _markText(m, s.markType.copyWith(color: disabled ? t.color.fg.disabled : s.color.mark)))
                        else
                          Positioned(
                            left: xOf(m.value) + s.thumb / 2 - 60,
                            width: 120,
                            child: _markText(m, s.markType.copyWith(color: disabled ? t.color.fg.disabled : s.color.mark), center: true),
                          ),
                    ],
                  ),
                ),
              ),
          ],
        );
      },
    );
  }

  Widget _markText(OtbonSliderMark m, TextStyle style, {bool center = false}) =>
      Text(m.label, maxLines: 1, textAlign: center ? TextAlign.center : null, style: style);
}
