import 'dart:async';

import 'package:flutter/gestures.dart';
import 'package:flutter/widgets.dart';

import '../theme.dart';

enum OtbonTooltipPlacement { top, bottom }

/// 짧은 이름표. 앱에서는 길게 누르면 보이고 1.5초 뒤 사라진다. 마우스는 올리면 보인다. docs/specs/tooltip.md
///
/// 이름은 감싼 버튼의 accessibilityLabel이 이미 읽으므로 Tooltip 글은 스크린리더에서 숨긴다.
/// Navigator(Overlay) 아래에 있어야 한다.
class OtbonTooltip extends StatefulWidget {
  const OtbonTooltip({
    super.key,
    required this.content,
    required this.child,
    this.placement = OtbonTooltipPlacement.top,
    this.isDisabled = false,
  });

  final String content;

  /// 보통 [OtbonIconButton] 하나
  final Widget child;
  final OtbonTooltipPlacement placement;
  final bool isDisabled;

  @override
  State<OtbonTooltip> createState() => _OtbonTooltipState();
}

class _OtbonTooltipState extends State<OtbonTooltip> {
  final _portal = OverlayPortalController();
  final _link = LayerLink();
  Timer? _timer;

  static const _touchVisible = Duration(milliseconds: 1500);

  void _show({Duration? hideAfter}) {
    if (widget.isDisabled) return;
    _timer?.cancel();
    _portal.show();
    if (hideAfter != null) _timer = Timer(hideAfter, _hide);
  }

  void _hide() {
    _timer?.cancel();
    if (_portal.isShowing) _portal.hide();
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final tt = t.tooltip;
    final top = widget.placement == OtbonTooltipPlacement.top;
    return CompositedTransformTarget(
      link: _link,
      child: OverlayPortal(
        controller: _portal,
        overlayChildBuilder: (context) => CompositedTransformFollower(
          link: _link,
          showWhenUnlinked: false,
          targetAnchor: top ? Alignment.topCenter : Alignment.bottomCenter,
          followerAnchor: top ? Alignment.bottomCenter : Alignment.topCenter,
          offset: Offset(0, top ? -tt.offset : tt.offset),
          child: Align(
            alignment: top ? Alignment.bottomCenter : Alignment.topCenter,
            child: IgnorePointer(
              child: ExcludeSemantics(
                child: Container(
                  constraints: BoxConstraints(maxWidth: tt.maxWidth),
                  padding: EdgeInsets.symmetric(horizontal: tt.paddingX, vertical: tt.paddingY),
                  decoration: BoxDecoration(color: tt.color.bg, borderRadius: BorderRadius.circular(tt.radius)),
                  child: Text(
                    widget.content,
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                    style: tt.type.copyWith(color: tt.color.fg),
                  ),
                ),
              ),
            ),
          ),
        ),
        child: MouseRegion(
          onEnter: (_) {
            _timer?.cancel();
            _timer = Timer(tt.delay, _show);
          },
          onExit: (_) {
            _timer?.cancel();
            _timer = Timer(tt.closeDelay, _hide);
          },
          child: RawGestureDetector(
            behavior: HitTestBehavior.deferToChild,
            gestures: {
              LongPressGestureRecognizer: GestureRecognizerFactoryWithHandlers<LongPressGestureRecognizer>(
                () => LongPressGestureRecognizer(debugOwner: this, duration: const Duration(milliseconds: 400)),
                (r) => r.onLongPress = () => _show(hideAfter: _touchVisible),
              ),
            },
            child: widget.child,
          ),
        ),
      ),
    );
  }
}
