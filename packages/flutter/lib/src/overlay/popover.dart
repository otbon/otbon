import 'package:flutter/widgets.dart';

import '../actions/button.dart';
import '../actions/icon_button.dart';
import '../foundation/icons.dart';
import '../theme.dart';

enum OtbonPopoverPlacement { bottom, top }

/// 버튼 옆에 뜨는 작은 설명 창. 바깥을 누르거나 뒤로 가기·Esc로 닫힌다. docs/specs/popover.md
/// 닫히면 Future가 끝난다.
Future<void> showOtbonPopover({
  required BuildContext context,
  String? title,
  String? description,
  Widget? child,
  List<Widget> actions = const [],
  bool hasCloseButton = false,
  String? label,
  OtbonPopoverPlacement placement = OtbonPopoverPlacement.bottom,
}) {
  final box = context.findRenderObject()! as RenderBox;
  final navigator = Navigator.of(context);
  final overlayBox = navigator.overlay!.context.findRenderObject()! as RenderBox;
  final anchor = box.localToGlobal(Offset.zero, ancestor: overlayBox) & box.size;
  return navigator.push(
    _PopoverRoute(
      anchor: anchor,
      placement: placement,
      label: title ?? label ?? '',
      card: _PopoverCard(
        title: title,
        description: description,
        actions: actions,
        hasCloseButton: hasCloseButton,
        child: child,
      ),
    ),
  );
}

/// [showOtbonPopover]를 버튼에 묶는다(OtbonMenu와 같은 모양)
class OtbonPopover extends StatelessWidget {
  const OtbonPopover({
    super.key,
    required this.builder,
    this.title,
    this.description,
    this.child,
    this.actions = const [],
    this.hasCloseButton = false,
    this.label,
    this.placement = OtbonPopoverPlacement.bottom,
  });

  /// 버튼을 그린다. open을 onPress에 넘긴다
  final Widget Function(BuildContext context, VoidCallback open) builder;
  final String? title;
  final String? description;
  final Widget? child;
  final List<Widget> actions;
  final bool hasCloseButton;

  /// 제목이 없을 때 스크린리더 이름
  final String? label;
  final OtbonPopoverPlacement placement;

  @override
  Widget build(BuildContext context) => Builder(
    builder: (anchorContext) => builder(
      anchorContext,
      () => showOtbonPopover(
        context: anchorContext,
        title: title,
        description: description,
        actions: actions,
        hasCloseButton: hasCloseButton,
        label: label,
        placement: placement,
        child: child,
      ),
    ),
  );
}

class _PopoverRoute extends PopupRoute<void> {
  _PopoverRoute({required this.anchor, required this.placement, required this.label, required this.card});

  final Rect anchor;
  final OtbonPopoverPlacement placement;
  final String label;
  final Widget card;

  @override
  Color? get barrierColor => const Color(0x00000000);

  @override
  bool get barrierDismissible => true;

  @override
  String? get barrierLabel => '닫기';

  @override
  Duration get transitionDuration => const Duration(milliseconds: 150);

  @override
  Widget buildPage(BuildContext context, Animation<double> animation, Animation<double> secondaryAnimation) {
    final t = OtbonTheme.of(context);
    final po = t.popover;
    final padding = MediaQuery.paddingOf(context);
    return CustomSingleChildLayout(
      delegate: _PopoverLayout(
        anchor: anchor,
        offset: po.offset,
        margin: EdgeInsets.fromLTRB(t.space.lg, t.space.lg + padding.top, t.space.lg, t.space.lg + padding.bottom),
        preferTop: placement == OtbonPopoverPlacement.top,
        minWidth: po.minWidth,
        maxWidth: po.maxWidth,
      ),
      child: Semantics(
        scopesRoute: true,
        namesRoute: true,
        explicitChildNodes: true,
        label: label,
        child: card,
      ),
    );
  }

  @override
  Widget buildTransitions(BuildContext context, Animation<double> animation, Animation<double> secondaryAnimation, Widget child) {
    final reduce = MediaQuery.maybeDisableAnimationsOf(context) ?? false;
    if (reduce) return child;
    final curved = CurvedAnimation(parent: animation, curve: OtbonTheme.of(context).motion.easing.enter);
    return FadeTransition(
      opacity: curved,
      child: ScaleTransition(scale: Tween(begin: 0.96, end: 1.0).animate(curved), child: child),
    );
  }
}

class _PopoverLayout extends SingleChildLayoutDelegate {
  _PopoverLayout({required this.anchor, required this.offset, required this.margin, required this.preferTop, required this.minWidth, required this.maxWidth});

  final Rect anchor;
  final double offset;
  final EdgeInsets margin;
  final bool preferTop;
  final double minWidth;
  final double maxWidth;

  @override
  BoxConstraints getConstraintsForChild(BoxConstraints constraints) {
    final available = constraints.maxWidth - margin.horizontal;
    final max = maxWidth.clamp(0.0, available);
    return BoxConstraints(minWidth: minWidth.clamp(0.0, max), maxWidth: max, maxHeight: constraints.maxHeight - margin.vertical);
  }

  @override
  Offset getPositionForChild(Size size, Size child) {
    // 버튼 가운데에 맞추고 화면 양쪽 여백 안으로. 아래 자리가 없으면 위로(top이면 반대)
    final left = (anchor.center.dx - child.width / 2).clamp(margin.left, size.width - margin.right - child.width);
    final below = anchor.bottom + offset;
    final above = anchor.top - offset - child.height;
    final fitsBelow = below + child.height <= size.height - margin.bottom;
    final fitsAbove = above >= margin.top;
    final top = (preferTop ? (fitsAbove || !fitsBelow) : (!fitsBelow && fitsAbove)) ? above : below;
    return Offset(left, top);
  }

  @override
  bool shouldRelayout(_PopoverLayout old) => old.anchor != anchor || old.preferTop != preferTop;
}

class _PopoverCard extends StatelessWidget {
  const _PopoverCard({required this.title, required this.description, required this.actions, required this.hasCloseButton, required this.child});

  final String? title;
  final String? description;
  final List<Widget> actions;
  final bool hasCloseButton;
  final Widget? child;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final po = t.popover;
    return Container(
      padding: EdgeInsets.all(po.padding),
      decoration: BoxDecoration(
        color: po.color.bg,
        borderRadius: BorderRadius.circular(po.radius),
        border: Border.all(color: po.color.border),
        boxShadow: po.elevation,
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        spacing: po.gap,
        children: [
          if (title != null || hasCloseButton)
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              spacing: t.space.sm,
              children: [
                Expanded(
                  child: title == null
                      ? const SizedBox()
                      : Semantics(header: true, child: Text(title!, style: po.titleType.copyWith(color: po.color.title))),
                ),
                if (hasCloseButton)
                  Transform.translate(
                    offset: Offset(t.space.xs, -t.space.xs),
                    child: OtbonIconButton(
                      icon: const OtbonPathIcon(OtbonIcons.x),
                      accessibilityLabel: '닫기',
                      size: OtbonButtonSize.sm,
                      onPress: () => Navigator.of(context).pop(),
                    ),
                  ),
              ],
            ),
          if (description != null) Text(description!, style: po.descriptionType.copyWith(color: po.color.description)),
          ?child,
          if (actions.isNotEmpty)
            Padding(
              padding: EdgeInsets.only(top: t.space.sm),
              child: Row(mainAxisAlignment: MainAxisAlignment.end, spacing: t.space.sm, children: actions),
            ),
        ],
      ),
    );
  }
}
