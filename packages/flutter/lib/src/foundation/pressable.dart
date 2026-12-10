import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';

import '../theme.dart';

/// 누를 수 있는 요소의 상태. 웹 React Aria의 data-hovered·data-pressed·data-focus-visible, RN Press와 같다.
@immutable
class OtbonPressState {
  const OtbonPressState({this.hovered = false, this.pressed = false, this.focusVisible = false, this.enabled = true});

  /// 마우스·트랙패드 포인터가 올라와 있다
  final bool hovered;
  final bool pressed;

  /// 키보드로 포커스가 왔다(누르기로 생긴 포커스는 제외)
  final bool focusVisible;
  final bool enabled;

  /// 원래 배경 위에 겹칠 상태 층 색(스펙 '상태를 그리는 법'). 없으면 투명
  Color layer(BuildContext context) {
    final t = OtbonTheme.of(context);
    if (!enabled) return const Color(0x00000000);
    if (pressed) return t.color.state.pressed;
    if (hovered) return t.color.state.hover;
    return const Color(0x00000000);
  }
}

/// hover·pressed·키보드 포커스를 알려 주는 누르기 영역. 모든 옷본 컴포넌트가 이것으로 상태를 받는다(ADR-0014).
/// Enter·Space로도 누를 수 있다. 접근성 역할·이름은 부르는 쪽이 [Semantics]로 붙인다.
class OtbonPressable extends StatefulWidget {
  const OtbonPressable({
    super.key,
    required this.builder,
    this.onPress,
    this.onLongPress,
    this.focusNode,
    this.autofocus = false,
    this.cursor,
    this.behavior = HitTestBehavior.opaque,
    this.excludeChildSemantics = false,
    this.pressScale = false,
  });

  final Widget Function(BuildContext context, OtbonPressState state) builder;
  final VoidCallback? onPress;
  final VoidCallback? onLongPress;
  final FocusNode? focusNode;
  final bool autofocus;
  final MouseCursor? cursor;
  final HitTestBehavior behavior;

  /// 안쪽 글자·아이콘을 읽지 않는다. 부르는 쪽 [Semantics]의 label로 이름을 대신할 때. 누르기·포커스 동작은 남는다
  final bool excludeChildSemantics;

  /// 누르는 동안 `motion.pressedScale`만큼 작아진다(버튼·칩). 동작 줄이기가 켜져 있으면 크기를 바꾸지 않는다
  final bool pressScale;

  @override
  State<OtbonPressable> createState() => _OtbonPressableState();
}

class _OtbonPressableState extends State<OtbonPressable> {
  bool _hovered = false;
  bool _pressed = false;
  bool _focusVisible = false;

  bool get _enabled => widget.onPress != null || widget.onLongPress != null;

  void _set({bool? hovered, bool? pressed, bool? focusVisible}) {
    if (!mounted) return;
    setState(() {
      _hovered = hovered ?? _hovered;
      _pressed = pressed ?? _pressed;
      _focusVisible = focusVisible ?? _focusVisible;
    });
  }

  @override
  void didUpdateWidget(OtbonPressable old) {
    super.didUpdateWidget(old);
    if (!_enabled && (_pressed || _hovered)) {
      _pressed = false;
      _hovered = false;
    }
  }

  Widget _scaled(BuildContext context, Widget child) {
    if (!widget.pressScale) return child;
    final t = OtbonTheme.of(context);
    final reduce = MediaQuery.maybeDisableAnimationsOf(context) ?? false;
    return AnimatedScale(
      scale: _pressed && _enabled && !reduce ? t.motion.pressedScale : 1,
      duration: t.motion.duration.fast,
      curve: t.motion.easing.standard,
      child: child,
    );
  }

  @override
  Widget build(BuildContext context) {
    final enabled = _enabled;
    return FocusableActionDetector(
      enabled: enabled,
      focusNode: widget.focusNode,
      autofocus: widget.autofocus,
      mouseCursor: widget.cursor ?? (enabled ? SystemMouseCursors.click : SystemMouseCursors.basic),
      onShowHoverHighlight: (v) => _set(hovered: v),
      onShowFocusHighlight: (v) => _set(focusVisible: v),
      shortcuts: const {
        SingleActivator(LogicalKeyboardKey.enter): ActivateIntent(),
        SingleActivator(LogicalKeyboardKey.space): ActivateIntent(),
      },
      actions: {
        ActivateIntent: CallbackAction<ActivateIntent>(
          onInvoke: (_) {
            widget.onPress?.call();
            return null;
          },
        ),
      },
      child: GestureDetector(
        behavior: widget.behavior,
        onTapDown: enabled ? (_) => _set(pressed: true) : null,
        onTapUp: enabled ? (_) => _set(pressed: false) : null,
        onTapCancel: enabled ? () => _set(pressed: false) : null,
        onTap: widget.onPress,
        onLongPress: widget.onLongPress,
        child: ExcludeSemantics(
          excluding: widget.excludeChildSemantics,
          child: _scaled(
            context,
            widget.builder(
              context,
              OtbonPressState(
                hovered: _hovered && enabled,
                pressed: _pressed && enabled,
                focusVisible: _focusVisible && enabled,
                enabled: enabled,
              ),
            ),
          ),
        ),
      ),
    );
  }
}

/// 키보드 포커스 표시. 요소 바깥으로 `focusRing.offset`만큼 떨어진 `border.focus` 선(스펙 공통 규칙).
class OtbonFocusRing extends StatelessWidget {
  const OtbonFocusRing({super.key, required this.visible, required this.radius, required this.child});

  final bool visible;

  /// 요소 자체의 모서리. 링은 바깥으로 넓어진 만큼 더 둥글다
  final double radius;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    if (!visible) return child;
    final t = OtbonTheme.of(context);
    final gap = t.focusRing.offset + t.focusRing.width;
    return Stack(
      clipBehavior: Clip.none,
      children: [
        child,
        Positioned(
          left: -gap,
          top: -gap,
          right: -gap,
          bottom: -gap,
          child: IgnorePointer(
            child: DecoratedBox(
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(radius + gap),
                border: Border.all(color: t.color.border.focus, width: t.focusRing.width),
              ),
            ),
          ),
        ),
      ],
    );
  }
}
