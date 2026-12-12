import 'package:flutter/widgets.dart';

import '../foundation/pressable.dart';
import '../theme.dart';

enum OtbonFabVariant { accent, neutral }

enum OtbonFabPlacement { bottomEnd, bottomCenter, none }

/// 화면의 주된 행동 하나를 떠 있는 버튼으로(글쓰기, 추가). docs/specs/fab.md
/// placement가 none이 아니면 부모(보통 화면 Stack)를 채우고 그 아래 끝에 붙는다.
class OtbonFab extends StatelessWidget {
  const OtbonFab({
    super.key,
    required this.icon,
    this.label,
    this.accessibilityLabel,
    this.onPress,
    this.variant = OtbonFabVariant.accent,
    this.placement = OtbonFabPlacement.bottomEnd,
    this.bottomInset = 0,
    this.isDisabled = false,
  }) : assert(label != null || accessibilityLabel != null, '[otbon] OtbonFab: label이 없으면 accessibilityLabel이 필요합니다.');

  final Widget icon;

  /// 있으면 아이콘 + 글자로 길게
  final String? label;

  /// label이 없을 때 스크린리더 이름
  final String? accessibilityLabel;
  final VoidCallback? onPress;
  final OtbonFabVariant variant;
  final OtbonFabPlacement placement;

  /// 아래 탭 바 등 위로 띄울 높이
  final double bottomInset;
  final bool isDisabled;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final f = t.fab;
    final accent = variant == OtbonFabVariant.accent;
    final fg = accent ? f.color.fg : f.color.neutralFg;
    final extended = label != null;
    final reduce = MediaQuery.maybeDisableAnimationsOf(context) ?? false;

    final button = Semantics(
      container: true,
      button: true,
      enabled: !isDisabled,
      label: label ?? accessibilityLabel,
      child: ExcludeSemantics(
        child: OtbonPressable(
          onPress: isDisabled ? null : (onPress ?? () {}),
          builder: (context, state) => OtbonFocusRing(
            visible: state.focusVisible,
            radius: f.size,
            child: AnimatedScale(
              scale: state.pressed && !isDisabled ? t.motion.pressedScale : 1,
              duration: reduce ? Duration.zero : t.motion.duration.fast,
              child: Opacity(
                opacity: isDisabled ? t.opacity.disabled : 1,
                child: Container(
                  height: extended ? f.extendedHeight : f.size,
                  constraints: BoxConstraints(minWidth: extended ? 0 : f.size),
                  padding: EdgeInsets.symmetric(horizontal: extended ? f.extendedPaddingX : 0),
                  decoration: BoxDecoration(
                    color: accent ? (state.pressed ? f.color.bgPressed : f.color.bg) : Color.alphaBlend(state.layer(context), f.color.neutralBg),
                    borderRadius: BorderRadius.circular(999),
                    boxShadow: f.elevation,
                  ),
                  child: IconTheme.merge(
                    data: IconThemeData(size: extended ? f.extendedIcon : f.icon, color: fg),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      mainAxisAlignment: MainAxisAlignment.center,
                      spacing: f.extendedGap,
                      children: [
                        icon,
                        if (extended) Text(label!, style: f.labelType.copyWith(color: fg)),
                      ],
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
    if (placement == OtbonFabPlacement.none) return button;
    final padding = MediaQuery.paddingOf(context);
    return Padding(
      padding: EdgeInsetsDirectional.only(end: f.offset + padding.right, bottom: f.offset + padding.bottom + bottomInset),
      child: Align(
        alignment: placement == OtbonFabPlacement.bottomEnd ? AlignmentDirectional.bottomEnd : Alignment.bottomCenter,
        child: button,
      ),
    );
  }
}
