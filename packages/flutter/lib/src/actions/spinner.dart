import 'dart:math' as math;

import 'package:flutter/widgets.dart';

import '../theme.dart';

enum OtbonSpinnerSize { sm, md, lg }

/// 돌아가는 원. docs/specs/spinner.md
class OtbonSpinner extends StatefulWidget {
  const OtbonSpinner({super.key, this.size = OtbonSpinnerSize.md, this.color, this.accessibilityLabel = '불러오는 중'});

  final OtbonSpinnerSize size;

  /// 기본은 `spinner.color`. 주면 그 색과 옅은 같은 색 바탕
  final Color? color;

  /// 읽어 줄 말. 버튼 안처럼 장식이면 null
  final String? accessibilityLabel;

  @override
  State<OtbonSpinner> createState() => _OtbonSpinnerState();
}

class _OtbonSpinnerState extends State<OtbonSpinner> with SingleTickerProviderStateMixin {
  late final AnimationController _spin = AnimationController(vsync: this);

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final t = OtbonTheme.of(context);
    _spin.duration = t.spinner.duration;
    // 동작 줄이기가 켜져 있으면 돌리지 않는다
    if (MediaQuery.maybeDisableAnimationsOf(context) ?? false) {
      _spin.stop();
    } else if (!_spin.isAnimating) {
      _spin.repeat();
    }
  }

  @override
  void dispose() {
    _spin.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final px = switch (widget.size) {
      OtbonSpinnerSize.sm => t.spinner.size.sm,
      OtbonSpinnerSize.md => t.spinner.size.md,
      OtbonSpinnerSize.lg => t.spinner.size.lg,
    };
    final c = widget.color;
    final ring = SizedBox.square(
      dimension: px,
      child: RotationTransition(
        turns: _spin,
        child: CustomPaint(
          painter: _SpinnerPainter(
            color: c ?? t.spinner.color.base,
            track: c != null ? c.withValues(alpha: 0.24) : t.spinner.color.track,
            stroke: math.max(2, (px / 10).roundToDouble()),
          ),
        ),
      ),
    );
    final label = widget.accessibilityLabel;
    if (label == null || label.isEmpty) return ExcludeSemantics(child: ring);
    return Semantics(
      label: label,
      liveRegion: true,
      child: ExcludeSemantics(child: ring),
    );
  }
}

class _SpinnerPainter extends CustomPainter {
  _SpinnerPainter({required this.color, required this.track, required this.stroke});
  final Color color;
  final Color track;
  final double stroke;

  @override
  void paint(Canvas canvas, Size size) {
    final rect = Offset.zero & size;
    final arc = rect.deflate(stroke / 2);
    final paint = Paint()
      ..style = PaintingStyle.stroke
      ..strokeWidth = stroke;
    canvas.drawOval(arc, paint..color = track);
    canvas.drawArc(
      arc,
      -math.pi / 2,
      2 * math.pi * 0.3,
      false,
      paint
        ..color = color
        ..strokeCap = StrokeCap.round,
    );
  }

  @override
  bool shouldRepaint(_SpinnerPainter old) => old.color != color || old.track != track || old.stroke != stroke;
}
