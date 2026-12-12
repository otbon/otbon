import 'package:flutter/widgets.dart';

import '../actions/spinner.dart';
import '../foundation/pressable.dart';
import '../theme.dart';

enum OtbonSwitchSize { md, lg }

/// 바로 반영되는 켜고 끄기. 줄은 ListItem과 같은 크기이고 스위치는 [라벨/설명] 묶음 가운데에 선다. docs/specs/switch.md
///
class OtbonSwitch extends StatelessWidget {
  const OtbonSwitch({
    super.key,
    required this.label,
    required this.isSelected,
    this.onChange,
    this.isDisabled = false,
    this.description,
    this.isPending = false,
    this.size = OtbonSwitchSize.lg,
    this.focusNode,
  });

  final String label;
  final bool isSelected;
  final ValueChanged<bool>? onChange;
  final bool isDisabled;
  final String? description;

  /// 서버에 반영 중: 바꿀 수 없고 손잡이에 스피너
  final bool isPending;

  /// 앱 설정 목록은 lg
  final OtbonSwitchSize size;
  final FocusNode? focusNode;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final sz = size == OtbonSwitchSize.lg ? t.toggle.size.lg : t.toggle.size.md;
    final c = t.toggle.color;
    final disabled = isDisabled;
    final on = isSelected;
    final pad = (sz.trackHeight - sz.thumb) / 2;
    final reduce = MediaQuery.maybeDisableAnimationsOf(context) ?? false;
    final duration = reduce ? Duration.zero : t.motion.duration.fast;
    return Semantics(
      container: true,
      toggled: on,
      enabled: !disabled,
      label: description == null ? label : '$label, $description',
      child: OtbonPressable(
        excludeChildSemantics: true,
        focusNode: focusNode,
        onPress: disabled || isPending ? null : () => onChange?.call(!on),
        builder: (context, state) => ConstrainedBox(
          constraints: BoxConstraints(minHeight: t.listItem.minHeight),
          child: Padding(
            padding: EdgeInsets.symmetric(vertical: t.listItem.paddingY),
            child: Row(
              spacing: t.space.md,
              children: [
                Expanded(
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    crossAxisAlignment: CrossAxisAlignment.start,
                    spacing: t.space.v2xs,
                    children: [
                      Text(label, style: t.listItem.titleType.copyWith(color: disabled ? t.color.fg.disabled : t.color.fg.base)),
                      if (description != null) Text(description!, style: t.listItem.descriptionType.copyWith(color: t.color.fg.tertiary)),
                    ],
                  ),
                ),
                OtbonFocusRing(
                  visible: state.focusVisible,
                  radius: sz.trackHeight / 2,
                  child: AnimatedContainer(
                    duration: duration,
                    curve: t.motion.easing.standard,
                    width: sz.trackWidth,
                    height: sz.trackHeight,
                    padding: EdgeInsets.all(pad),
                    decoration: BoxDecoration(
                      color: disabled ? c.trackDisabled : (on ? c.trackOn : c.trackOff),
                      borderRadius: BorderRadius.circular(sz.trackHeight / 2),
                    ),
                    child: AnimatedAlign(
                      duration: duration,
                      curve: t.motion.easing.standard,
                      alignment: on ? Alignment.centerRight : Alignment.centerLeft,
                      child: Container(
                        width: sz.thumb,
                        height: sz.thumb,
                        alignment: Alignment.center,
                        decoration: BoxDecoration(
                          color: disabled ? c.thumbDisabled : (on ? c.thumbOn : c.thumbOff),
                          shape: BoxShape.circle,
                        ),
                        child: isPending
                            ? OtbonSpinner(size: OtbonSpinnerSize.sm, color: on ? c.trackOn : c.trackOff, accessibilityLabel: null)
                            : null,
                      ),
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
