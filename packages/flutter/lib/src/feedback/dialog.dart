import 'dart:async';

import 'package:flutter/widgets.dart';

import '../actions/button.dart';
import '../theme.dart';

enum OtbonDialogVariant {
  /// 확인 하나
  alert,

  /// 취소 + 확인
  confirm,

  /// 취소 + 위험 버튼
  danger,
}

/// 화면을 멈추고 결정을 받는 창. 확인하면 true, 취소·닫기면 false. docs/specs/dialog.md
///
/// [onConfirm]이 Future를 돌려주면 끝날 때까지 확인 버튼이 처리 중이고 창은 닫히지 않는다.
/// 실패(예외)하면 창을 그대로 두고 예외를 다시 던지지 않는다. 오류 안내는 [onConfirm] 안에서 한다.
/// [isDismissable] 기본: danger와 [content]가 있는 창은 뒤를 눌러도 닫히지 않는다.
Future<bool> showOtbonDialog({
  required BuildContext context,
  required String title,
  OtbonDialogVariant variant = OtbonDialogVariant.confirm,
  String? description,
  String confirmLabel = '확인',
  String cancelLabel = '취소',
  FutureOr<void> Function()? onConfirm,
  bool? isDismissable,
  Widget? content,
}) async {
  final t = OtbonTheme.of(context);
  final navigator = Navigator.of(context);
  final themes = InheritedTheme.capture(from: context, to: navigator.context);
  final dismissable = isDismissable ?? (variant != OtbonDialogVariant.danger && content == null);
  final result = await showGeneralDialog<bool>(
    context: context,
    barrierDismissible: dismissable,
    barrierLabel: '닫기',
    barrierColor: t.dialog.color.overlay,
    transitionDuration: t.motion.duration.normal,
    pageBuilder: (context, _, _) => themes.wrap(
      _DialogBody(
        variant: variant,
        title: title,
        description: description,
        confirmLabel: confirmLabel,
        cancelLabel: cancelLabel,
        onConfirm: onConfirm,
        dismissable: dismissable,
        content: content,
      ),
    ),
    transitionBuilder: (context, animation, _, child) {
      final curved = CurvedAnimation(parent: animation, curve: t.motion.easing.enter, reverseCurve: t.motion.easing.exit.flipped);
      final reduce = MediaQuery.maybeDisableAnimationsOf(context) ?? false;
      return FadeTransition(
        opacity: curved,
        child: reduce ? child : ScaleTransition(scale: Tween(begin: 0.96, end: 1.0).animate(curved), child: child),
      );
    },
  );
  return result ?? false;
}

class _DialogBody extends StatefulWidget {
  const _DialogBody({
    required this.variant,
    required this.title,
    required this.description,
    required this.confirmLabel,
    required this.cancelLabel,
    required this.onConfirm,
    required this.dismissable,
    required this.content,
  });

  final OtbonDialogVariant variant;
  final String title;
  final String? description;
  final String confirmLabel;
  final String cancelLabel;
  final FutureOr<void> Function()? onConfirm;
  final bool dismissable;
  final Widget? content;

  @override
  State<_DialogBody> createState() => _DialogBodyState();
}

class _DialogBodyState extends State<_DialogBody> {
  bool _pending = false;

  Future<void> _confirm() async {
    final r = widget.onConfirm?.call();
    if (r is Future) {
      setState(() => _pending = true);
      try {
        await r;
        if (mounted) Navigator.of(context).pop(true);
      } catch (_) {
        // 창을 그대로 둔다
      } finally {
        if (mounted) setState(() => _pending = false);
      }
    } else {
      Navigator.of(context).pop(true);
    }
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final d = t.dialog;
    return PopScope(
      // 뒤로 가기는 웹의 Esc처럼 언제나 '취소'다(처리 중만 막는다). 바깥을 눌러 닫는 것만 dismissable을 따른다(barrierDismissible)
      canPop: !_pending,
      child: SafeArea(
        child: Center(
          child: Padding(
            padding: EdgeInsets.all(d.margin),
            child: ConstrainedBox(
              constraints: BoxConstraints(maxWidth: d.maxWidth),
              child: Semantics(
                scopesRoute: true,
                namesRoute: true,
                explicitChildNodes: true,
                label: widget.title,
                child: DecoratedBox(
                  decoration: BoxDecoration(color: d.color.bg, borderRadius: BorderRadius.circular(d.radius), boxShadow: d.elevation),
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      Padding(
                        padding: EdgeInsets.fromLTRB(d.padding, d.padding, d.padding, 0),
                        child: Column(
                          mainAxisSize: MainAxisSize.min,
                          crossAxisAlignment: CrossAxisAlignment.stretch,
                          spacing: d.gap,
                          children: [
                            Semantics(
                              header: true,
                              child: Text(widget.title, style: d.titleType.copyWith(color: d.color.title)),
                            ),
                            if (widget.description != null) Text(widget.description!, style: d.bodyType.copyWith(color: d.color.body)),
                            if (widget.content != null)
                              Padding(
                                padding: EdgeInsets.only(top: t.space.lg),
                                child: widget.content,
                              ),
                          ],
                        ),
                      ),
                      Padding(
                        padding: EdgeInsets.fromLTRB(d.padding, t.space.xl, d.padding, d.padding),
                        child: Row(
                          spacing: d.actionsGap,
                          children: [
                            if (widget.variant != OtbonDialogVariant.alert)
                              Expanded(
                                child: OtbonButton(
                                  label: widget.cancelLabel,
                                  variant: OtbonButtonVariant.neutral,
                                  size: OtbonButtonSize.lg,
                                  isFullWidth: true,
                                  onPress: _pending ? null : () => Navigator.of(context).pop(false),
                                ),
                              ),
                            Expanded(
                              child: OtbonButton(
                                label: widget.confirmLabel,
                                variant: widget.variant == OtbonDialogVariant.danger
                                    ? OtbonButtonVariant.danger
                                    : OtbonButtonVariant.primary,
                                size: OtbonButtonSize.lg,
                                isFullWidth: true,
                                isPending: _pending,
                                autofocus: widget.variant != OtbonDialogVariant.danger,
                                onPress: _confirm,
                              ),
                            ),
                          ],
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
