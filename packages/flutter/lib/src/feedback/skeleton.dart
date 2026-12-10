import 'package:flutter/widgets.dart';

import '../theme.dart';

enum OtbonSkeletonVariant { text, rect, circle }

/// 불러오는 동안 자리를 잡는 덩어리. 앱에서는 밝아졌다 어두워지기(띠 대신). 스크린리더에서는 숨긴다. docs/specs/skeleton.md
class OtbonSkeleton extends StatefulWidget {
  const OtbonSkeleton({super.key, this.variant = OtbonSkeletonVariant.text, this.width, this.height, this.lines = 1, this.radius});

  final OtbonSkeletonVariant variant;

  /// 없으면 가능한 만큼(text·rect). circle은 [width]나 [height] 중 하나
  final double? width;
  final double? height;

  /// text 줄 수. 마지막 줄은 60%
  final int lines;
  final double? radius;

  @override
  State<OtbonSkeleton> createState() => _OtbonSkeletonState();
}

class _OtbonSkeletonState extends State<OtbonSkeleton> with SingleTickerProviderStateMixin {
  late final AnimationController _pulse = AnimationController(vsync: this);

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    final t = OtbonTheme.of(context);
    final reduce = MediaQuery.maybeDisableAnimationsOf(context) ?? false;
    _pulse.duration = t.skeleton.duration ~/ 2;
    if (reduce) {
      _pulse.stop();
      _pulse.value = 0;
    } else if (!_pulse.isAnimating) {
      _pulse.repeat(reverse: true);
    }
  }

  @override
  void dispose() {
    _pulse.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final s = t.skeleton;
    final lh = t.type.bodyMd.fontSize! * (t.type.bodyMd.height ?? 1);
    final w = widget;
    Widget block({double? width, double? height, FractionallySizedBox Function(Widget)? fraction}) {
      final box = Container(
        width: width,
        height: height,
        decoration: BoxDecoration(
          color: s.color.bg,
          borderRadius: w.variant == OtbonSkeletonVariant.circle ? null : BorderRadius.circular(w.radius ?? s.radius),
          shape: w.variant == OtbonSkeletonVariant.circle ? BoxShape.circle : BoxShape.rectangle,
        ),
      );
      return fraction != null ? fraction(box) : box;
    }

    final Widget child;
    switch (w.variant) {
      case OtbonSkeletonVariant.text:
        final barH = (lh * 0.72).roundToDouble();
        final gap = (lh * 0.14).roundToDouble();
        child = Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            for (var i = 0; i < w.lines; i++)
              Padding(
                padding: EdgeInsets.symmetric(vertical: gap),
                child: i == w.lines - 1 && w.lines > 1
                    ? block(
                        height: barH,
                        fraction: (b) => FractionallySizedBox(widthFactor: 0.6, alignment: AlignmentDirectional.centerStart, child: b),
                      )
                    : block(width: w.width ?? double.infinity, height: barH),
              ),
          ],
        );
      case OtbonSkeletonVariant.rect:
        child = block(width: w.width ?? double.infinity, height: w.height);
      case OtbonSkeletonVariant.circle:
        final d = w.width ?? w.height ?? t.avatar.size.md;
        child = block(width: d, height: d);
    }
    return ExcludeSemantics(
      child: FadeTransition(opacity: Tween(begin: 1.0, end: 0.55).animate(_pulse), child: child),
    );
  }
}
