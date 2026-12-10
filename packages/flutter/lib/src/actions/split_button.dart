import 'package:flutter/widgets.dart';

import '../foundation/icons.dart';
import '../foundation/pressable.dart';
import '../foundation/touch_target.dart';
import '../overlay/menu.dart';
import '../theme.dart';
import 'button.dart';

/// 기본 행동 하나와, 비슷한 다른 행동을 ▾ 메뉴로 묶은 버튼. 앱에서 메뉴는 아래 시트로 열린다. docs/specs/split-button.md
class OtbonSplitButton extends StatelessWidget {
  const OtbonSplitButton({
    super.key,
    required this.label,
    required this.items,
    this.onPress,
    this.onAction,
    this.menuLabel = '다른 행동',
    this.variant = OtbonButtonVariant.primary,
    this.size = OtbonButtonSize.md,
    this.isDisabled = false,
  }) : assert(
         variant == OtbonButtonVariant.primary || variant == OtbonButtonVariant.secondary || variant == OtbonButtonVariant.outline,
         '[otbon] OtbonSplitButton은 primary·secondary·outline만 씁니다.',
       );

  final String label;
  final List<OtbonMenuEntry> items;
  final VoidCallback? onPress;
  final ValueChanged<String>? onAction;
  final String menuLabel;
  final OtbonButtonVariant variant;
  final OtbonButtonSize size;
  final bool isDisabled;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final s = switch (size) {
      OtbonButtonSize.sm => t.button.size.sm,
      OtbonButtonSize.md => t.button.size.md,
      OtbonButtonSize.lg => t.button.size.lg,
      OtbonButtonSize.xl => t.button.size.xl,
    };
    final c = OtbonButtonColors.of(t, variant);
    final inner = Radius.circular(t.radius.v4);
    final outer = Radius.circular(s.radius);
    final fg = isDisabled ? t.button.disabled.fg : c.fg;
    return Semantics(
      container: true,
      label: label,
      explicitChildNodes: true,
      child: Row(
        mainAxisSize: MainAxisSize.min,
        spacing: t.splitButton.divider,
        children: [
          OtbonButton(
            label: label,
            onPress: onPress,
            variant: variant,
            size: size,
            isDisabled: isDisabled,
            borderRadius: BorderRadius.horizontal(left: outer, right: inner),
          ),
          OtbonMenu(
            label: menuLabel,
            items: items,
            onAction: onAction,
            builder: (context, open) => Semantics(
              container: true,
              button: true,
              enabled: !isDisabled,
              label: menuLabel,
              child: ExcludeSemantics(
                child: OtbonTouchTarget(
                  minSize: Size.square(t.size.touchMin),
                  child: OtbonPressable(
                    onPress: isDisabled ? null : open,
                    builder: (context, state) => OtbonFocusRing(
                      visible: state.focusVisible,
                      radius: s.radius,
                      child: Container(
                        width: size == OtbonButtonSize.sm ? t.size.control.sm : t.splitButton.arrowWidth,
                        height: s.height,
                        alignment: Alignment.center,
                        decoration: BoxDecoration(
                          color: isDisabled ? t.button.disabled.bg : c.background(context, state),
                          borderRadius: BorderRadius.horizontal(left: inner, right: outer),
                          border: Border.all(color: isDisabled ? const Color(0x00000000) : (c.border ?? const Color(0x00000000)), width: t.borderWidth.v1),
                        ),
                        child: OtbonPathIcon(OtbonIcons.caretDown, size: s.icon, color: fg),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }
}
