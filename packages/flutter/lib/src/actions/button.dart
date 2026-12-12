import 'package:flutter/widgets.dart';

import '../foundation/pressable.dart';
import '../foundation/touch_target.dart';
import '../theme.dart';
import '../tokens/otbon_tokens.g.dart';
import 'spinner.dart';

enum OtbonButtonVariant { primary, secondary, outline, ghost, danger, neutral }

enum OtbonButtonSize { sm, md, lg, xl }

/// 변형별 색. IconButton도 같이 쓴다
@immutable
class OtbonButtonColors {
  const OtbonButtonColors({required this.bg, required this.fg, this.border, this.hover, this.pressed});

  final Color bg;
  final Color fg;
  final Color? border;

  /// 브랜드 단계 색으로 바뀌는 변형(primary)만. 나머지는 반투명 상태 층을 겹친다
  final Color? hover;
  final Color? pressed;

  factory OtbonButtonColors.of(OtbonTokens t, OtbonButtonVariant variant) {
    final b = t.button;
    return switch (variant) {
      OtbonButtonVariant.primary => OtbonButtonColors(
        bg: b.primary.bg,
        fg: b.primary.fg,
        hover: b.primary.bgHover,
        pressed: b.primary.bgPressed,
      ),
      OtbonButtonVariant.secondary => OtbonButtonColors(bg: b.secondary.bg, fg: b.secondary.fg),
      OtbonButtonVariant.outline => OtbonButtonColors(bg: b.outline.bg, fg: b.outline.fg, border: b.outline.border),
      OtbonButtonVariant.ghost => OtbonButtonColors(bg: const Color(0x00000000), fg: b.ghost.fg),
      OtbonButtonVariant.danger => OtbonButtonColors(bg: b.danger.bg, fg: b.danger.fg),
      OtbonButtonVariant.neutral => OtbonButtonColors(bg: b.neutral.bg, fg: b.neutral.fg),
    };
  }

  /// 상태에 맞는 배경(스펙 '상태를 그리는 법')
  Color background(BuildContext context, OtbonPressState s) {
    if (s.pressed && pressed != null) return pressed!;
    if (s.hovered && hover != null) return hover!;
    return Color.alphaBlend(s.layer(context), bg);
  }
}

OtbonButtonSizeValueTokens _size(OtbonTokens t, OtbonButtonSize size) => switch (size) {
  OtbonButtonSize.sm => t.button.size.sm,
  OtbonButtonSize.md => t.button.size.md,
  OtbonButtonSize.lg => t.button.size.lg,
  OtbonButtonSize.xl => t.button.size.xl,
};

/// 행동을 실행하는 버튼. docs/specs/button.md
///
class OtbonButton extends StatelessWidget {
  const OtbonButton({
    super.key,
    required this.label,
    this.onPress,
    this.isDisabled = false,
    this.variant = OtbonButtonVariant.primary,
    this.size = OtbonButtonSize.md,
    this.iconStart,
    this.iconEnd,
    this.isPending = false,
    this.isFullWidth = false,
    this.accessibilityLabel,
    this.focusNode,
    this.autofocus = false,
    this.borderRadius,
  });

  final String label;

  final VoidCallback? onPress;

  /// 비활성. onPress를 비워도 비활성이 되지 않는다(세 플랫폼 공통 규칙)
  final bool isDisabled;
  final OtbonButtonVariant variant;
  final OtbonButtonSize size;
  final Widget? iconStart;
  final Widget? iconEnd;

  /// 처리 중: 누를 수 없고 라벨 자리에 스피너
  final bool isPending;

  /// 모서리를 바꿀 때만(SplitButton처럼 버튼을 붙여 쓸 때). 기본은 크기별 모서리
  final BorderRadius? borderRadius;
  final bool isFullWidth;

  /// 라벨만으로 뜻이 부족할 때 읽어 줄 이름
  final String? accessibilityLabel;
  final FocusNode? focusNode;
  final bool autofocus;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final s = _size(t, size);
    final c = OtbonButtonColors.of(t, variant);
    final disabled = isDisabled;
    final fg = disabled ? t.button.disabled.fg : c.fg;

    Widget content(OtbonPressState state) {
      final bg = disabled
          ? (variant == OtbonButtonVariant.ghost ? const Color(0x00000000) : t.button.disabled.bg)
          : c.background(context, state);
      final border = disabled
          ? (variant == OtbonButtonVariant.outline ? t.color.border.subtle : const Color(0x00000000))
          : (c.border ?? const Color(0x00000000));
      final row = IconTheme.merge(
        data: IconThemeData(size: s.icon, color: fg),
        child: Row(
          mainAxisSize: isFullWidth ? MainAxisSize.max : MainAxisSize.min,
          mainAxisAlignment: MainAxisAlignment.center,
          spacing: s.gap,
          children: [
            ?iconStart,
            Flexible(
              child: Text(
                label,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: s.type.copyWith(fontWeight: t.button.fontWeight, color: fg),
              ),
            ),
            ?iconEnd,
          ],
        ),
      );
      return OtbonFocusRing(
        visible: state.focusVisible,
        radius: s.radius,
        child: AnimatedContainer(
          duration: t.motion.duration.fast,
          curve: t.motion.easing.standard,
          height: s.height,
          constraints: BoxConstraints(minWidth: s.height),
          padding: EdgeInsets.symmetric(horizontal: s.paddingX),
          decoration: BoxDecoration(
            color: bg,
            borderRadius: borderRadius ?? BorderRadius.circular(s.radius),
            border: Border.all(color: border, width: t.borderWidth.v1),
          ),
          child: isPending
              ? Stack(
                  alignment: Alignment.center,
                  children: [
                    Opacity(opacity: 0, child: row),
                    OtbonSpinner(
                      size: size == OtbonButtonSize.sm ? OtbonSpinnerSize.sm : OtbonSpinnerSize.md,
                      color: fg,
                      accessibilityLabel: null,
                    ),
                  ],
                )
              : Center(widthFactor: 1, child: row),
        ),
      );
    }

    // 넓힌 터치 영역은 가장 바깥에 둔다(안쪽 위젯은 자기 크기 밖의 누르기를 받지 않는다)
    return OtbonTouchTarget(
      minSize: Size.square(t.size.touchMin),
      child: Semantics(
        container: true,
        button: true,
        enabled: !disabled && !isPending,
        label: accessibilityLabel,
        child: OtbonPressable(
          pressScale: true,
          excludeChildSemantics: accessibilityLabel != null,
          focusNode: focusNode,
          autofocus: autofocus,
          onPress: disabled || isPending ? null : (onPress ?? () {}),
          builder: (context, state) => content(state),
        ),
      ),
    );
  }
}
