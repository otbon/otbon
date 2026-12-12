import 'package:flutter/widgets.dart';

import '../actions/button.dart';
import '../actions/icon_button.dart';
import '../foundation/icons.dart';
import '../theme.dart';
import '../tokens/otbon_tokens.g.dart';

enum OtbonSheetHeight {
  /// 내용만큼(최대 화면의 [OtbonBottomSheetTokens.maxHeight])
  auto,

  /// 처음부터 최대 높이
  full,
}

/// 화면 아래에서 올라오는 면을 연다. 닫히면 [Navigator.pop]에 넘긴 값이 돌아온다. docs/specs/bottom-sheet.md
///
/// 뒤를 누르기·아래로 끌기·뒤로 가기로 닫힌다([isDismissable]이 false면 막는다. 입력 중인 내용이 있을 때).
/// [footer]는 아래에 고정되는 버튼들(필터 '적용' 등)로, 같은 너비로 나눈다.
/// [edgeToEdge]면 내용 좌우 여백을 빼서 목록의 눌림 면이 시트 끝까지 닿게 한다(항목이 스스로 `paddingX`를 둔다).
Future<T?> showOtbonBottomSheet<T>({
  required BuildContext context,
  required WidgetBuilder builder,
  String? title,
  String? accessibilityLabel,
  OtbonSheetHeight height = OtbonSheetHeight.auto,
  List<Widget>? footer,
  bool isDismissable = true,
  bool showClose = false,
  bool scrollable = true,
  bool edgeToEdge = false,
}) {
  assert(title != null || accessibilityLabel != null, '[otbon] 제목이 없으면 accessibilityLabel이 필요합니다.');
  final navigator = Navigator.of(context);
  final t = OtbonTheme.of(context);
  return navigator.push(
    _OtbonSheetRoute<T>(
      tokens: t,
      themes: InheritedTheme.capture(from: context, to: navigator.context),
      builder: builder,
      title: title,
      accessibilityLabel: accessibilityLabel ?? title!,
      height: height,
      footer: footer,
      isDismissable: isDismissable,
      showClose: showClose,
      scrollable: scrollable,
      edgeToEdge: edgeToEdge,
    ),
  );
}

class _OtbonSheetRoute<T> extends PopupRoute<T> {
  _OtbonSheetRoute({
    required this.tokens,
    required this.themes,
    required this.builder,
    required this.title,
    required this.accessibilityLabel,
    required this.height,
    required this.footer,
    required this.isDismissable,
    required this.showClose,
    required this.scrollable,
    required this.edgeToEdge,
  });

  final OtbonTokens tokens;
  final CapturedThemes themes;
  final WidgetBuilder builder;
  final String? title;
  final String accessibilityLabel;
  final OtbonSheetHeight height;
  final List<Widget>? footer;
  final bool isDismissable;
  final bool showClose;
  final bool scrollable;
  final bool edgeToEdge;

  @override
  Color? get barrierColor => tokens.bottomSheet.color.overlay;

  @override
  bool get barrierDismissible => isDismissable;

  @override
  String? get barrierLabel => '닫기';

  @override
  Duration get transitionDuration => tokens.motion.duration.slow;

  @override
  Duration get reverseTransitionDuration => tokens.motion.duration.normal;

  @override
  bool get allowSnapshotting => false;

  @override
  RoutePopDisposition get popDisposition => isDismissable ? super.popDisposition : RoutePopDisposition.doNotPop;

  /// 끌어서 닫기: 손가락을 따라 내려가고, 1/3 넘게 또는 빠르게 내리면 닫힌다
  void dragUpdate(double delta, double sheetHeight) {
    if (!isDismissable || sheetHeight <= 0) return;
    controller!.value -= delta / sheetHeight;
  }

  void dragEnd(double velocity, double sheetHeight) {
    if (!isDismissable) return;
    if (controller!.value < 2 / 3 || velocity > 700) {
      navigator?.pop();
    } else {
      controller!.forward();
    }
  }

  @override
  Widget buildPage(BuildContext context, Animation<double> animation, Animation<double> secondaryAnimation) {
    return themes.wrap(_SheetBody(route: this));
  }

  @override
  Widget buildTransitions(BuildContext context, Animation<double> animation, Animation<double> secondaryAnimation, Widget child) {
    final reduce = MediaQuery.maybeDisableAnimationsOf(context) ?? false;
    if (reduce) return FadeTransition(opacity: animation, child: child);
    // 끄는 동안(사용자 제스처)에는 곡선 없이 손가락을 따라간다
    final curved = navigator?.userGestureInProgress ?? false
        ? animation
        : CurvedAnimation(parent: animation, curve: tokens.motion.easing.enter, reverseCurve: tokens.motion.easing.exit.flipped);
    return AnimatedBuilder(
      animation: curved,
      builder: (context, child) => FractionalTranslation(translation: Offset(0, 1 - curved.value), child: child),
      child: child,
    );
  }
}

class _SheetBody extends StatefulWidget {
  const _SheetBody({required this.route});

  final _OtbonSheetRoute<dynamic> route;

  @override
  State<_SheetBody> createState() => _SheetBodyState();
}

class _SheetBodyState extends State<_SheetBody> {
  final _key = GlobalKey();

  double get _height => (_key.currentContext?.findRenderObject() as RenderBox?)?.size.height ?? 0;

  @override
  Widget build(BuildContext context) {
    final r = widget.route;
    final t = OtbonTheme.of(context);
    final b = t.bottomSheet;
    final mq = MediaQuery.of(context);
    final inset = b.inset;
    final safe = (mq.padding.bottom - inset).clamp(0.0, double.infinity);
    final maxH = mq.size.height * b.maxHeight - mq.padding.top;
    final bottomRadius = inset > 0 ? b.radius : 0.0;

    final header = GestureDetector(
      behavior: HitTestBehavior.opaque,
      onVerticalDragUpdate: (d) => r.dragUpdate(d.primaryDelta ?? 0, _height),
      onVerticalDragEnd: (d) => r.dragEnd(d.primaryVelocity ?? 0, _height),
      child: Stack(
        children: [
          if (r.title != null)
            Padding(
              padding: EdgeInsets.fromLTRB(b.paddingX, b.headerPaddingTop, b.paddingX, b.headerPaddingBottom),
              child: Row(
                children: [
                  Expanded(
                    child: Semantics(
                      header: true,
                      child: Text(r.title!, style: b.titleType.copyWith(color: t.color.fg.base)),
                    ),
                  ),
                  if (r.showClose)
                    OtbonIconButton(
                      icon: const OtbonPathIcon(OtbonIcons.x),
                      accessibilityLabel: '닫기',
                      size: OtbonButtonSize.sm,
                      onPress: () => Navigator.of(context).pop(),
                    ),
                ],
              ),
            )
          else
            SizedBox(height: b.headerPaddingTop),
          if (r.isDismissable)
            Positioned(
              top: 0,
              left: 0,
              right: 0,
              height: b.headerPaddingTop,
              child: Semantics(
                button: true,
                label: '닫기',
                onTap: () => Navigator.of(context).pop(),
                child: Align(
                  alignment: Alignment.topCenter,
                  child: Padding(
                    padding: EdgeInsets.only(top: b.handleTop),
                    child: Container(
                      width: b.handleWidth,
                      height: b.handleHeight,
                      decoration: BoxDecoration(color: b.color.handle, borderRadius: BorderRadius.circular(b.handleHeight)),
                    ),
                  ),
                ),
              ),
            ),
        ],
      ),
    );

    final content = Padding(
      padding: EdgeInsets.fromLTRB(r.edgeToEdge ? 0 : b.paddingX, 0, r.edgeToEdge ? 0 : b.paddingX, r.footer == null ? b.paddingBottom : 0),
      child: Builder(builder: r.builder),
    );

    final sheet = Container(
      key: _key,
      width: (mq.size.width - inset * 2).clamp(0.0, b.maxWidth),
      height: r.height == OtbonSheetHeight.full ? maxH : null,
      constraints: BoxConstraints(maxHeight: maxH),
      margin: EdgeInsets.only(bottom: inset),
      padding: EdgeInsets.only(bottom: safe + mq.viewInsets.bottom),
      decoration: BoxDecoration(
        color: b.color.bg,
        boxShadow: b.elevation,
        borderRadius: BorderRadius.vertical(top: Radius.circular(b.radius), bottom: Radius.circular(bottomRadius)),
      ),
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          header,
          Flexible(
            fit: r.height == OtbonSheetHeight.full ? FlexFit.tight : FlexFit.loose,
            child: r.scrollable ? SingleChildScrollView(child: content) : content,
          ),
          if (r.footer != null)
            Padding(
              padding: EdgeInsets.fromLTRB(b.paddingX, b.footerPaddingTop, b.paddingX, b.paddingBottom),
              child: Row(
                spacing: t.space.sm,
                children: [for (final f in r.footer!) Expanded(child: f)],
              ),
            ),
        ],
      ),
    );

    return Align(
      alignment: Alignment.bottomCenter,
      child: Semantics(
        scopesRoute: true,
        namesRoute: true,
        explicitChildNodes: true,
        label: r.accessibilityLabel,
        child: MediaQuery.removePadding(context: context, removeTop: true, removeBottom: true, child: sheet),
      ),
    );
  }
}
