import 'package:flutter/widgets.dart';

import '../foundation/pressable.dart';
import '../theme.dart';

enum OtbonCardVariant {
  /// 상자 없음. 이미지만 둥글게(기본)
  plain,
  outline,
  elevated,
  filled,
}

enum OtbonCardPadding { none, md, lg }

class _CardScope extends InheritedWidget {
  const _CardScope({required this.padX, required this.isPlain, required super.child});

  final double padX;
  final bool isPlain;

  @override
  bool updateShouldNotify(_CardScope old) => old.padX != padX || old.isPlain != isPlain;
}

/// 상품·글 한 덩어리. docs/specs/card.md
///
/// [onPress]가 있으면 카드 전체가 버튼이고, 누르면 옅어진다.
class OtbonCard extends StatelessWidget {
  const OtbonCard({
    super.key,
    required this.children,
    this.variant = OtbonCardVariant.plain,
    this.onPress,
    this.accessibilityLabel,
    this.padding,
  });

  /// [OtbonCardMedia], [OtbonCardBody] 등
  final List<Widget> children;
  final OtbonCardVariant variant;
  final VoidCallback? onPress;

  /// 카드 전체를 누를 때 읽을 이름. 없으면 안의 글자를 이어 읽는다
  final String? accessibilityLabel;

  /// 기본: plain은 none, 나머지는 md
  final OtbonCardPadding? padding;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final c = t.card;
    final dark = OtbonTheme.brightnessOf(context) == Brightness.dark;
    final pad = padding ?? (variant == OtbonCardVariant.plain ? OtbonCardPadding.none : OtbonCardPadding.md);
    final padX = switch (pad) {
      OtbonCardPadding.none => 0.0,
      OtbonCardPadding.md => c.padding,
      OtbonCardPadding.lg => t.space.xl,
    };
    final radius = variant == OtbonCardVariant.plain ? 0.0 : c.radius;
    final decoration = switch (variant) {
      OtbonCardVariant.plain => null,
      OtbonCardVariant.outline => BoxDecoration(
        color: c.color.bg,
        borderRadius: BorderRadius.circular(radius),
        border: Border.all(width: t.borderWidth.v1, color: c.color.border),
      ),
      OtbonCardVariant.elevated => BoxDecoration(
        color: c.color.bg,
        borderRadius: BorderRadius.circular(radius),
        boxShadow: c.elevation,
        // 다크 모드는 그림자가 안 보여 1px 테두리로 가른다
        border: dark ? Border.all(width: t.borderWidth.v1, color: c.color.border) : null,
      ),
      OtbonCardVariant.filled => BoxDecoration(color: t.color.bg.subtle, borderRadius: BorderRadius.circular(radius)),
    };
    Widget box(double opacity) => Container(
      clipBehavior: variant == OtbonCardVariant.plain ? Clip.none : Clip.antiAlias,
      decoration: decoration,
      padding: EdgeInsets.only(bottom: pad == OtbonCardPadding.none ? 0 : padX),
      child: Opacity(
        opacity: opacity,
        child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, mainAxisSize: MainAxisSize.min, spacing: c.gap, children: children),
      ),
    );
    Widget scoped(Widget w) => _CardScope(padX: padX, isPlain: variant == OtbonCardVariant.plain, child: w);
    if (onPress == null) return scoped(box(1));
    return scoped(
      Semantics(
        container: true,
        button: true,
        label: accessibilityLabel,
        child: OtbonPressable(
          excludeChildSemantics: accessibilityLabel != null,
          onPress: onPress,
          builder: (context, state) =>
              OtbonFocusRing(visible: state.focusVisible, radius: radius, child: box(state.pressed ? t.opacity.v64 : 1)),
        ),
      ),
    );
  }
}

/// 카드 이미지. 위에 찜 버튼·Badge를 겹칠 수 있다
class OtbonCardMedia extends StatelessWidget {
  const OtbonCardMedia({super.key, required this.image, this.accessibilityLabel, this.aspectRatio = 1, this.overlay});

  final ImageProvider image;

  /// 대체 글. 없으면 장식
  final String? accessibilityLabel;

  /// 1, 4/3, 16/9, 3/4
  final double aspectRatio;
  final Widget? overlay;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    return AspectRatio(
      aspectRatio: aspectRatio,
      child: ClipRRect(
        borderRadius: BorderRadius.circular(t.card.mediaRadius),
        child: ColoredBox(
          color: t.color.bg.subtle,
          child: Stack(
            fit: StackFit.expand,
            children: [
              Image(
                image: image,
                fit: BoxFit.cover,
                semanticLabel: accessibilityLabel,
                excludeFromSemantics: accessibilityLabel == null,
                errorBuilder: (_, _, _) => const SizedBox.shrink(),
              ),
              ?overlay,
            ],
          ),
        ),
      ),
    );
  }
}

/// 제목·설명·가격 자리. 카드 여백에 맞춰 좌우를 띄운다
class OtbonCardBody extends StatelessWidget {
  const OtbonCardBody({super.key, required this.children});

  final List<Widget> children;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final padX = context.dependOnInheritedWidgetOfExactType<_CardScope>()?.padX ?? 0;
    return Padding(
      padding: EdgeInsets.symmetric(horizontal: padX),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, spacing: t.space.xs, children: children),
    );
  }
}

class OtbonCardTitle extends StatelessWidget {
  const OtbonCardTitle(this.text, {super.key, this.maxLines = 2, this.isStrong = false});

  final String text;
  final int maxLines;

  /// plain 카드에서 semibold. 가격 같은 굵은 줄이 없는 글 카드(게시물·공고)에 쓴다
  final bool isStrong;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    // plain 카드는 본문 크기(상품 목록처럼 가격이 굵은 줄), 상자가 있는 카드는 제목 크기
    final isPlain = context.dependOnInheritedWidgetOfExactType<_CardScope>()?.isPlain ?? true;
    final style = isPlain ? t.type.bodySm.copyWith(fontWeight: isStrong ? t.fontWeight.semibold : null) : t.type.titleSm;
    return Semantics(
      header: true,
      child: Text(
        text,
        maxLines: maxLines,
        overflow: TextOverflow.ellipsis,
        style: style.copyWith(color: t.color.fg.base),
      ),
    );
  }
}

class OtbonCardMeta extends StatelessWidget {
  const OtbonCardMeta(this.text, {super.key});

  final String text;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    return Text(text, style: t.type.bodyXs.copyWith(color: t.color.fg.tertiary));
  }
}
