import 'package:flutter/widgets.dart';

import '../actions/icon_button.dart';
import '../foundation/icons.dart';
import '../theme.dart';

enum OtbonDrawerPlacement { start, end }

enum OtbonDrawerSize { md, lg }

/// 화면 옆에서 밀려 나오는 판(전체 메뉴, 필터). 바깥·뒤로 가기·Esc로 닫힌다. docs/specs/drawer.md
Future<T?> showOtbonDrawer<T>({
  required BuildContext context,
  required WidgetBuilder builder,
  String? title,
  String? accessibilityLabel,
  OtbonDrawerPlacement placement = OtbonDrawerPlacement.start,
  OtbonDrawerSize size = OtbonDrawerSize.md,
  Widget? footer,
  bool showClose = true,
  bool isDismissable = true,
}) {
  final t = OtbonTheme.of(context);
  return Navigator.of(context).push(
    _DrawerRoute<T>(
      overlay: t.drawer.color.overlay,
      duration: t.drawer.duration,
      isDismissable: isDismissable,
      placement: placement,
      builder: (context) => _DrawerPanel(
        title: title,
        accessibilityLabel: accessibilityLabel,
        placement: placement,
        size: size,
        footer: footer,
        showClose: showClose,
        child: builder(context),
      ),
    ),
  );
}

class _DrawerRoute<T> extends PopupRoute<T> {
  _DrawerRoute({required this.overlay, required this.duration, required this.isDismissable, required this.placement, required this.builder});

  final Color overlay;
  final Duration duration;
  final bool isDismissable;
  final OtbonDrawerPlacement placement;
  final WidgetBuilder builder;

  @override
  Color? get barrierColor => overlay;

  @override
  bool get barrierDismissible => isDismissable;

  @override
  String? get barrierLabel => '닫기';

  @override
  Duration get transitionDuration => duration;

  @override
  Widget buildPage(BuildContext context, Animation<double> animation, Animation<double> secondaryAnimation) => builder(context);

  @override
  Widget buildTransitions(BuildContext context, Animation<double> animation, Animation<double> secondaryAnimation, Widget child) {
    final reduce = MediaQuery.maybeDisableAnimationsOf(context) ?? false;
    if (reduce) return child;
    final t = OtbonTheme.of(context);
    final rtl = Directionality.of(context) == TextDirection.rtl;
    final fromStart = (placement == OtbonDrawerPlacement.start) != rtl;
    final curved = CurvedAnimation(parent: animation, curve: t.motion.easing.enter, reverseCurve: t.motion.easing.exit);
    return SlideTransition(
      position: Tween(begin: Offset(fromStart ? -1 : 1, 0), end: Offset.zero).animate(curved),
      child: child,
    );
  }
}

class _DrawerPanel extends StatelessWidget {
  const _DrawerPanel({
    required this.title,
    required this.accessibilityLabel,
    required this.placement,
    required this.size,
    required this.footer,
    required this.showClose,
    required this.child,
  });

  final String? title;
  final String? accessibilityLabel;
  final OtbonDrawerPlacement placement;
  final OtbonDrawerSize size;
  final Widget? footer;
  final bool showClose;
  final Widget child;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final d = t.drawer;
    final screen = MediaQuery.sizeOf(context).width;
    final width = (size == OtbonDrawerSize.lg ? d.widthWide : d.width).clamp(0.0, screen * 0.85);
    final padding = MediaQuery.paddingOf(context);
    return Align(
      alignment: placement == OtbonDrawerPlacement.start ? AlignmentDirectional.centerStart : AlignmentDirectional.centerEnd,
      child: Semantics(
        scopesRoute: true,
        namesRoute: true,
        explicitChildNodes: true,
        label: title ?? accessibilityLabel,
        child: Container(
          width: width,
          height: double.infinity,
          padding: EdgeInsets.only(top: padding.top, bottom: padding.bottom),
          decoration: BoxDecoration(color: d.color.bg, boxShadow: d.elevation),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              if (title != null || showClose)
                ConstrainedBox(
                  constraints: BoxConstraints(minHeight: d.headerHeight),
                  child: Padding(
                    padding: EdgeInsetsDirectional.only(start: d.paddingX, end: t.space.xs),
                    child: Row(
                      spacing: t.space.sm,
                      children: [
                        Expanded(
                          child: title == null
                              ? const SizedBox()
                              : Semantics(header: true, child: Text(title!, style: d.titleType.copyWith(color: d.color.title))),
                        ),
                        if (showClose)
                          OtbonIconButton(
                            icon: const OtbonPathIcon(OtbonIcons.x),
                            accessibilityLabel: '닫기',
                            onPress: () => Navigator.of(context).pop(),
                          ),
                      ],
                    ),
                  ),
                ),
              Expanded(child: SingleChildScrollView(child: child)),
              if (footer != null)
                Padding(
                  padding: EdgeInsets.fromLTRB(d.paddingX, t.space.md, d.paddingX, t.space.lg),
                  child: footer,
                ),
            ],
          ),
        ),
      ),
    );
  }
}
