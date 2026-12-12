import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';

import '../theme.dart';
import '_controlled_text.dart';
import 'editable.dart';
import 'field.dart';

/// 받은 인증번호를 한 칸에 한 자씩. 입력칸은 하나라서 문자 자동 채우기·붙여넣기가 그대로 된다. docs/specs/otp-field.md
class OtbonOtpField extends StatefulWidget {
  const OtbonOtpField({
    super.key,
    required this.label,
    this.isLabelHidden = false,
    this.length = 6,
    this.controller,
    this.value,
    this.defaultValue,
    this.onChange,
    this.onComplete,
    this.description,
    this.errorMessage,
    this.isInvalid = false,
    this.isDisabled = false,
    this.autofocus = false,
    this.focusNode,
  });

  final String label;
  final bool isLabelHidden;

  /// 자릿수. 기본 6
  final int length;
  final TextEditingController? controller;
  final String? value;
  final String? defaultValue;
  final ValueChanged<String>? onChange;

  /// 마지막 자리까지 채웠을 때
  final ValueChanged<String>? onComplete;
  final String? description;
  final String? errorMessage;
  final bool isInvalid;
  final bool isDisabled;
  final bool autofocus;
  final FocusNode? focusNode;

  @override
  State<OtbonOtpField> createState() => _OtbonOtpFieldState();
}

class _OtbonOtpFieldState extends State<OtbonOtpField> with OtbonOwnedTextState<OtbonOtpField>, SingleTickerProviderStateMixin {
  late final AnimationController _blink = AnimationController(vsync: this, duration: const Duration(milliseconds: 1000));

  @override
  TextEditingController? get externalController => widget.controller;
  @override
  FocusNode? get externalFocusNode => widget.focusNode;
  @override
  String? get defaultValue => widget.defaultValue;
  @override
  String? get value => widget.value;

  @override
  void didUpdateWidget(OtbonOtpField old) {
    super.didUpdateWidget(old);
    swapOwned(old.controller, old.focusNode);
  }

  @override
  void dispose() {
    _blink.dispose();
    super.dispose();
  }

  void _changed(String raw) {
    // 붙여넣기 '482 913'처럼 숫자 아닌 글자가 섞여도 숫자만 남긴다(형식기가 먼저 걸러 준다)
    widget.onChange?.call(raw);
    if (raw.length == widget.length) widget.onComplete?.call(raw);
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final o = t.otp;
    final i = t.input;
    final invalid = widget.isInvalid || (widget.errorMessage?.isNotEmpty ?? false);
    final disabled = widget.isDisabled;
    final text = controller.text;
    final active = text.length.clamp(0, widget.length - 1);
    final reduce = MediaQuery.maybeDisableAnimationsOf(context) ?? false;
    if (focused && !reduce && !_blink.isAnimating) {
      _blink.repeat();
    } else if (!focused || reduce) {
      _blink.stop();
    }

    Widget cell(int n) {
      final on = focused && n == active;
      final bw = invalid || on ? 2.0 : 1.0;
      final border = disabled ? i.disabled.border : (invalid ? o.color.borderError : (on ? o.color.borderFocus : o.color.border));
      Widget? child;
      if (n < text.length) {
        child = Text(
          text[n],
          style: o.valueType.copyWith(color: disabled ? i.disabled.fg : o.color.fg, fontFeatures: const [FontFeature.tabularFigures()]),
        );
      } else if (on && text.length < widget.length) {
        child = AnimatedBuilder(
          animation: _blink,
          builder: (context, _) => Opacity(
            opacity: reduce || _blink.value < 0.5 ? 1 : 0,
            child: Container(width: 2, height: o.valueType.fontSize, color: o.color.caret),
          ),
        );
      }
      return Container(
        width: o.cellWidth,
        height: o.cellHeight,
        alignment: Alignment.center,
        decoration: BoxDecoration(
          color: disabled ? i.disabled.bg : o.color.bg,
          borderRadius: BorderRadius.circular(o.radius),
          border: Border.all(color: border, width: bw),
        ),
        child: child,
      );
    }

    final cells = Stack(
      children: [
        ExcludeSemantics(child: Row(mainAxisSize: MainAxisSize.min, spacing: o.gap, children: [for (var n = 0; n < widget.length; n++) cell(n)])),
        // 칸 전체를 덮는 보이지 않는 입력칸. 누르면 키보드가 뜨고, 스크린리더는 이것 하나를 읽는다
        Positioned.fill(
          child: Opacity(
            opacity: 0,
            alwaysIncludeSemantics: true,
            child: OtbonEditable(
              controller: controller,
              focusNode: focusNode,
              style: o.valueType.copyWith(color: const Color(0x00000000)),
              accessibilityLabel: widget.label,
              enabled: !disabled,
              autofocus: widget.autofocus,
              keyboardType: TextInputType.number,
              autocorrect: false,
              autofillHints: const [AutofillHints.oneTimeCode],
              inputFormatters: [FilteringTextInputFormatter.digitsOnly, LengthLimitingTextInputFormatter(widget.length)],
              isCursorHidden: true,
              onChange: _changed,
            ),
          ),
        ),
      ],
    );

    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        if (!widget.isLabelHidden) ExcludeSemantics(child: OtbonFieldLabel(widget.label)),
        cells,
        OtbonFieldFooter(description: widget.description, errorMessage: widget.errorMessage, isInvalid: invalid),
      ],
    );
  }
}
