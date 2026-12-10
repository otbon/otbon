import 'dart:math' as math;

import 'package:flutter/widgets.dart';

import '../foundation/pressable.dart';
import '../foundation/touch_target.dart';
import '../theme.dart';

enum OtbonCarouselIndicator { dots, counter, none }

/// 가로로 넘겨 보는 슬라이드(배너, 사진, 카드 묶음). 한 장씩 멈춘다. 자동 넘김은 없다. docs/specs/carousel.md
class OtbonCarousel extends StatefulWidget {
  const OtbonCarousel({
    super.key,
    required this.label,
    required this.children,
    this.value,
    this.defaultValue = 0,
    this.onChange,
    this.indicator = OtbonCarouselIndicator.dots,
    this.isPeek = false,
    this.height,
  });

  /// 무엇을 넘겨 보는지. 스크린리더 이름
  final String label;
  final List<Widget> children;
  final int? value;
  final int defaultValue;
  final ValueChanged<int>? onChange;
  final OtbonCarouselIndicator indicator;

  /// 다음 장이 조금 보이게
  final bool isPeek;

  /// 슬라이드 높이. 없으면 16:9
  final double? height;

  @override
  State<OtbonCarousel> createState() => _OtbonCarouselState();
}

class _OtbonCarouselState extends State<OtbonCarousel> {
  late int _own = widget.defaultValue;
  PageController? _controller;
  double? _fraction;

  int get _index => (widget.value ?? _own).clamp(0, widget.children.isEmpty ? 0 : widget.children.length - 1);

  @override
  void didUpdateWidget(OtbonCarousel old) {
    super.didUpdateWidget(old);
    final c = _controller;
    if (c != null && c.hasClients && widget.value != null && c.page?.round() != widget.value) {
      c.jumpToPage(widget.value!);
    }
  }

  @override
  void dispose() {
    _controller?.dispose();
    super.dispose();
  }

  void _set(int i) {
    if (i == _index) return;
    if (widget.value == null) setState(() => _own = i);
    widget.onChange?.call(i);
  }

  void _go(BuildContext context, int i) {
    final reduce = MediaQuery.maybeDisableAnimationsOf(context) ?? false;
    final t = OtbonTheme.of(context);
    if (reduce) {
      _controller?.jumpToPage(i);
    } else {
      _controller?.animateToPage(i, duration: t.carousel.duration, curve: t.motion.easing.standard);
    }
    _set(i);
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final c = t.carousel;
    final count = widget.children.length;
    final index = _index;
    return Semantics(
      container: true,
      label: widget.label,
      explicitChildNodes: true,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        spacing: t.space.md,
        children: [
          LayoutBuilder(
            builder: (context, box) {
              final width = box.maxWidth;
              // Android는 첫 프레임을 폭 0으로 그리기도 한다. 그때는 자리만 비워 두고 다음 프레임에 그린다
              if (!width.isFinite || width <= 0) return SizedBox(height: widget.height ?? 0);
              // 여러 장 보기: 슬라이드 폭 + 사이 = 한 칸(PageView는 칸 단위로 멈춘다). 한 장이면 화면 폭 그대로
              final gap = widget.isPeek ? c.gap : 0.0;
              final slideW = math.max(0.0, widget.isPeek ? width - c.peek - c.gap : width);
              final fraction = ((slideW + gap) / width).clamp(0.1, 1.0);
              if (_controller == null || _fraction != fraction) {
                _controller?.dispose();
                _controller = PageController(initialPage: index, viewportFraction: fraction);
                _fraction = fraction;
              }
              final height = widget.height ?? slideW * 9 / 16;
              return SizedBox(
                height: height,
                child: Stack(
                  children: [
                    PageView.builder(
                      controller: _controller,
                      padEnds: false,
                      itemCount: count,
                      onPageChanged: _set,
                      itemBuilder: (context, i) => Padding(
                        padding: EdgeInsetsDirectional.only(end: gap),
                        child: Semantics(
                          container: true,
                          explicitChildNodes: true,
                          label: '${i + 1} / $count',
                          child: ExcludeSemantics(
                            excluding: i != index,
                            child: ClipRRect(borderRadius: BorderRadius.circular(c.radius), child: widget.children[i]),
                          ),
                        ),
                      ),
                    ),
                    if (widget.indicator == OtbonCarouselIndicator.counter && count > 1)
                      PositionedDirectional(
                        end: t.space.md + (widget.isPeek ? c.peek + c.gap : 0),
                        bottom: t.space.md,
                        child: ExcludeSemantics(
                          child: Container(
                            padding: EdgeInsets.symmetric(horizontal: c.counterPaddingX, vertical: c.counterPaddingY),
                            decoration: BoxDecoration(color: c.color.counterBg, borderRadius: BorderRadius.circular(999)),
                            child: Text(
                              '${index + 1}/$count',
                              style: c.counterType.copyWith(color: c.color.counterFg, fontFeatures: const [FontFeature.tabularFigures()]),
                            ),
                          ),
                        ),
                      ),
                  ],
                ),
              );
            },
          ),
          if (widget.indicator == OtbonCarouselIndicator.dots && count > 1)
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              spacing: c.dotGap,
              children: [
                for (var i = 0; i < count; i++)
                  Semantics(
                    button: true,
                    selected: i == index,
                    label: '${i + 1}번째 슬라이드',
                    excludeSemantics: true,
                    child: OtbonTouchTarget(
                      minSize: Size(c.dotActive + c.dotGap, t.size.touchMin),
                      child: OtbonPressable(
                        onPress: () => _go(context, i),
                        builder: (context, state) => AnimatedContainer(
                          duration: (MediaQuery.maybeDisableAnimationsOf(context) ?? false) ? Duration.zero : c.duration,
                          curve: t.motion.easing.standard,
                          width: i == index ? c.dotActive : c.dot,
                          height: c.dot,
                          decoration: BoxDecoration(
                            color: i == index ? c.color.dotActive : c.color.dot,
                            borderRadius: BorderRadius.circular(c.dot),
                          ),
                        ),
                      ),
                    ),
                  ),
              ],
            ),
        ],
      ),
    );
  }
}
