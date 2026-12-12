import 'package:flutter/widgets.dart';

import '../foundation/pressable.dart';
import '../foundation/touch_target.dart';
import '../theme.dart';
import 'button.dart';
import 'spinner.dart';

/// 아이콘만 있는 버튼. 보이는 상자가 작아도 누르는 영역은 44 이상. docs/specs/icon-button.md
///
/// [isSelected]를 주면 켜고 끄는 토글 버튼이 된다(스크린리더에 '선택됨' 상태).
class OtbonIconButton extends StatelessWidget {
  const OtbonIconButton({
    super.key,
    required this.icon,
    required this.accessibilityLabel,
    this.onPress,
    this.onChange,
    this.isDisabled = false,
    this.onLongPress,
    this.selectedIcon,
    this.isSelected,
    this.variant = OtbonButtonVariant.ghost,
    this.size = OtbonButtonSize.md,
    this.isPending = false,
    this.focusNode,
    this.autofocus = false,
  });

  final Widget icon;

  /// 켠 상태의 아이콘(보통 채운 아이콘)
  final Widget? selectedIcon;

  /// 행동 이름(필수). "닫기", "찜하기"
  final String accessibilityLabel;

  final VoidCallback? onPress;

  /// 토글 버튼일 때 바뀐 상태(누르면 !isSelected)
  final ValueChanged<bool>? onChange;
  final bool isDisabled;

  /// Tooltip이 넣는다
  final VoidCallback? onLongPress;

  /// null이 아니면 토글 버튼
  final bool? isSelected;
  final OtbonButtonVariant variant;
  final OtbonButtonSize size;
  final bool isPending;
  final FocusNode? focusNode;
  final bool autofocus;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final s = switch (size) {
      OtbonButtonSize.sm => t.iconButton.size.sm,
      OtbonButtonSize.md => t.iconButton.size.md,
      OtbonButtonSize.lg => t.iconButton.size.lg,
      OtbonButtonSize.xl => t.iconButton.size.xl,
    };
    final c = OtbonButtonColors.of(t, variant);
    final disabled = isDisabled;
    final fg = disabled ? t.button.disabled.fg : c.fg;
    final on = isSelected ?? false;

    // 넓힌 터치 영역은 가장 바깥에 둔다(안쪽 위젯은 자기 크기 밖의 누르기를 받지 않는다)
    return OtbonTouchTarget(
      minSize: Size.square(t.size.touchMin),
      child: Semantics(
        container: true,
        button: true,
        enabled: !disabled && !isPending,
        toggled: isSelected,
        label: accessibilityLabel,
        child: OtbonPressable(
          pressScale: true,
          excludeChildSemantics: true,
          focusNode: focusNode,
          autofocus: autofocus,
          onPress: disabled || isPending
              ? null
              : () {
                  onPress?.call();
                  if (isSelected != null) onChange?.call(!isSelected!);
                },
          onLongPress: onLongPress,
          builder: (context, state) => OtbonFocusRing(
            visible: state.focusVisible,
            radius: t.iconButton.radius,
            child: AnimatedContainer(
              duration: t.motion.duration.fast,
              curve: t.motion.easing.standard,
              width: s.box,
              height: s.box,
              alignment: Alignment.center,
              decoration: BoxDecoration(
                color: disabled && variant != OtbonButtonVariant.ghost
                    ? t.button.disabled.bg
                    : (disabled ? c.bg : c.background(context, state)),
                borderRadius: BorderRadius.circular(t.iconButton.radius),
                border: Border.all(color: c.border ?? const Color(0x00000000), width: t.borderWidth.v1),
              ),
              child: isPending
                  ? OtbonSpinner(
                      size: size == OtbonButtonSize.sm ? OtbonSpinnerSize.sm : OtbonSpinnerSize.md,
                      color: fg,
                      accessibilityLabel: null,
                    )
                  : IconTheme.merge(
                      data: IconThemeData(size: s.icon, color: fg),
                      child: on && selectedIcon != null ? selectedIcon! : icon,
                    ),
            ),
          ),
        ),
      ),
    );
  }
}
