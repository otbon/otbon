import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/semantics.dart';
import 'package:flutter/widgets.dart';

import '../foundation/icons.dart';
import '../foundation/pressable.dart';
import '../foundation/touch_target.dart';
import '../theme.dart';

const _checkCircle =
    'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z';

enum OtbonToastIcon { none, success, error }

/// Toast 한 개의 내용
@immutable
class OtbonToastData {
  const OtbonToastData({
    required this.message,
    this.icon = OtbonToastIcon.none,
    this.customIcon,
    this.actionLabel,
    this.onAction,
    this.duration,
  });

  final String message;
  final OtbonToastIcon icon;
  final Widget? customIcon;

  /// 되돌리기 같은 행동 하나
  final String? actionLabel;
  final VoidCallback? onAction;

  /// 기본 4초, 행동이 있으면 6초(토큰)
  final Duration? duration;
}

/// Toast 띄우기. 앱에 [OtbonToastHost]가 하나 있어야 한다(웹·RN의 `toast.show`와 같다).
///
/// ```dart
/// otbonToast.show(const OtbonToastData(message: '저장했어요', icon: OtbonToastIcon.success));
/// ```
final OtbonToastController otbonToast = OtbonToastController();

class OtbonToastController extends ChangeNotifier {
  OtbonToastData? _current;
  int _key = 0;

  OtbonToastData? get current => _current;
  int get key => _key;

  /// 새 Toast는 떠 있던 것을 바꾼다(한 번에 하나)
  int show(OtbonToastData data) {
    _current = data;
    _key++;
    notifyListeners();
    return _key;
  }

  void dismiss([int? key]) {
    if (key != null && key != _key) return;
    if (_current == null) return;
    _current = null;
    notifyListeners();
  }
}

/// 화면 아래 가운데에 Toast를 띄우는 자리. Navigator를 감싸도록 앱 최상단에 한 번 둔다. docs/specs/toast.md
///
/// ```dart
/// builder: (context, child) => OtbonTheme(child: OtbonToastHost(child: child!)),
/// ```
/// 화면 키보드가 올라와 있으면 그 위에 뜬다.
class OtbonToastHost extends StatelessWidget {
  const OtbonToastHost({super.key, required this.child, this.controller, this.bottomOffset = 0});

  final Widget child;

  /// 기본은 [otbonToast]
  final OtbonToastController? controller;

  /// TabBar·하단 고정 버튼 높이
  final double bottomOffset;

  @override
  Widget build(BuildContext context) {
    final c = controller ?? otbonToast;
    return Stack(
      children: [
        child,
        ListenableBuilder(
          listenable: c,
          builder: (context, _) => c.current == null
              ? const SizedBox.shrink()
              : _ToastView(key: ValueKey(c.key), data: c.current!, id: c.key, controller: c, bottomOffset: bottomOffset),
        ),
      ],
    );
  }
}

class _ToastView extends StatefulWidget {
  const _ToastView({super.key, required this.data, required this.id, required this.controller, required this.bottomOffset});

  final OtbonToastData data;
  final int id;
  final OtbonToastController controller;
  final double bottomOffset;

  @override
  State<_ToastView> createState() => _ToastViewState();
}

class _ToastViewState extends State<_ToastView> with SingleTickerProviderStateMixin {
  late final AnimationController _a = AnimationController(vsync: this);
  Timer? _timer;
  bool _started = false;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (_started) return;
    _started = true;
    final t = OtbonTheme.of(context);
    _a.duration = t.motion.duration.normal;
    _a.reverseDuration = t.motion.duration.fast;
    _a.forward();
    final d = widget.data;
    _timer = Timer(d.duration ?? (d.actionLabel != null ? t.toast.durationAction : t.toast.duration), _leave);
    // Android는 liveRegion이 읽는다. iOS는 알림으로 읽힌다
    if (defaultTargetPlatform == TargetPlatform.iOS) {
      SemanticsService.sendAnnouncement(View.of(context), d.message, Directionality.of(context));
    }
  }

  Future<void> _leave() async {
    _timer?.cancel();
    if (!mounted) return;
    await _a.reverse();
    widget.controller.dismiss(widget.id);
  }

  @override
  void dispose() {
    _timer?.cancel();
    _a.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final tt = t.toast;
    final d = widget.data;
    final mq = MediaQuery.of(context);
    final bottom =
        tt.offset +
        (mq.viewInsets.bottom > mq.padding.bottom + widget.bottomOffset ? mq.viewInsets.bottom : mq.padding.bottom + widget.bottomOffset);
    final icon = switch (d.icon) {
      OtbonToastIcon.success => OtbonPathIcon(_checkCircle, size: t.size.icon.md, color: tt.color.fg),
      OtbonToastIcon.error => OtbonPathIcon(OtbonIcons.warning, size: t.size.icon.md, color: tt.color.fg),
      OtbonToastIcon.none => d.customIcon,
    };
    final curved = CurvedAnimation(parent: _a, curve: t.motion.easing.enter, reverseCurve: t.motion.easing.exit.flipped);
    return Positioned(
      left: t.layout.margin.mobile,
      right: t.layout.margin.mobile,
      bottom: bottom,
      child: Center(
        child: FadeTransition(
          opacity: curved,
          child: AnimatedBuilder(
            animation: curved,
            builder: (context, child) => Transform.translate(offset: Offset(0, t.space.lg * (1 - curved.value)), child: child),
            child: Semantics(
              container: true,
              liveRegion: true,
              child: Container(
                constraints: BoxConstraints(maxWidth: tt.maxWidth, minHeight: t.size.touchMin),
                padding: EdgeInsets.symmetric(horizontal: tt.paddingX, vertical: tt.paddingY),
                decoration: BoxDecoration(color: tt.color.bg, borderRadius: BorderRadius.circular(tt.radius), boxShadow: tt.elevation),
                child: IconTheme.merge(
                  data: IconThemeData(color: tt.color.fg, size: t.size.icon.md),
                  child: Row(
                    spacing: tt.gap,
                    children: [
                      if (icon != null) ExcludeSemantics(child: icon),
                      Expanded(
                        child: Text(d.message, style: tt.type.copyWith(color: tt.color.fg)),
                      ),
                      if (d.actionLabel != null)
                        Semantics(
                          container: true,
                          button: true,
                          child: OtbonTouchTarget(
                            minSize: Size.square(t.size.touchMin),
                            child: OtbonPressable(
                              onPressed: () {
                                d.onAction?.call();
                                _leave();
                              },
                              builder: (context, state) => Opacity(
                                opacity: state.pressed ? t.opacity.v64 : 1,
                                child: Text(
                                  d.actionLabel!,
                                  style: tt.type.copyWith(fontWeight: t.fontWeight.semibold, color: tt.color.fg),
                                ),
                              ),
                            ),
                          ),
                        ),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
