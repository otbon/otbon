import 'package:flutter/widgets.dart';

import '../foundation/icons.dart';
import '../foundation/pressable.dart';
import '../foundation/touch_target.dart';
import '../theme.dart';

enum OtbonTextButtonVariant { accent, neutral }

enum OtbonTextButtonSize { sm, md }

const _arrowUpRight = 'M200 64v104a8 8 0 0 1-16 0V83.31L69.66 197.66a8 8 0 0 1-11.32-11.32L172.69 72H88a8 8 0 0 1 0-16h104a8 8 0 0 1 8 8Z';

/// 글자만 있는 버튼·링크. hover·키보드 포커스에 밑줄, 누르면 글자가 옅어진다. docs/specs/text-button.md
///
/// 주소 열기는 앱이 [onPress]에서 한다(url_launcher 등). [isLink]는 스크린리더에 링크라고 알린다.
class OtbonTextButton extends StatelessWidget {
  const OtbonTextButton({
    super.key,
    required this.label,
    this.onPress,
    this.isDisabled = false,
    this.variant = OtbonTextButtonVariant.accent,
    this.size = OtbonTextButtonSize.md,
    this.isLink = false,
    this.isExternal = false,
    this.iconStart,
    this.iconEnd,
    this.focusNode,
  });

  final String label;

  final VoidCallback? onPress;

  /// 비활성(링크는 비활성으로 두지 않는다)
  final bool isDisabled;
  final OtbonTextButtonVariant variant;
  final OtbonTextButtonSize size;
  final bool isLink;

  /// 바깥으로 나가는 링크: ↗ 표시, 스크린리더에 "새 창"
  final bool isExternal;
  final Widget? iconStart;
  final Widget? iconEnd;
  final FocusNode? focusNode;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final tb = t.textButton;
    final type = size == OtbonTextButtonSize.sm ? tb.size.sm.type : tb.size.md.type;
    final disabled = isDisabled;
    final iconSize = type.fontSize! + 2;
    final lineHeight = type.fontSize! * (type.height ?? 1);

    // 넓힌 터치 영역은 가장 바깥에 둔다(안쪽 위젯은 자기 크기 밖의 누르기를 받지 않는다)
    return OtbonTouchTarget(
      minSize: Size(0, t.size.touchMin),
      child: Semantics(
        container: true,
        button: !isLink,
        link: isLink,
        enabled: !disabled,
        label: isExternal ? '$label, 새 창' : label,
        child: OtbonPressable(
          excludeChildSemantics: true,
          focusNode: focusNode,
          onPress: disabled ? null : (onPress ?? () {}),
          builder: (context, state) {
            final color = disabled
                ? tb.disabled.fg
                : variant == OtbonTextButtonVariant.neutral
                ? (state.hovered || state.focusVisible ? tb.neutral.fgHover : tb.neutral.fg)
                : tb.accent.fg;
            final underline = !disabled && (state.hovered || state.focusVisible);
            return OtbonFocusRing(
              visible: state.focusVisible,
              radius: t.radius.v4,
              child: Opacity(
                opacity: state.pressed ? t.opacity.v64 : 1,
                child: SizedBox(
                  height: lineHeight,
                  child: IconTheme.merge(
                    data: IconThemeData(size: iconSize, color: color),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      spacing: t.space.v2xs,
                      children: [
                        ?iconStart,
                        Text(
                          label,
                          style: type.copyWith(
                            color: color,
                            decoration: underline ? TextDecoration.underline : TextDecoration.none,
                            decorationColor: color,
                            decorationThickness: tb.underline.thickness,
                          ),
                        ),
                        ?iconEnd,
                        if (isExternal) const OtbonPathIcon(_arrowUpRight),
                      ],
                    ),
                  ),
                ),
              ),
            );
          },
        ),
      ),
    );
  }
}
