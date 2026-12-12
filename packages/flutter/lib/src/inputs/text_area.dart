import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';

import '../theme.dart';
import '_controlled_text.dart';
import 'editable.dart';
import 'field.dart';

/// 여러 줄 입력. 내용만큼 늘어나고 [maxRows]를 넘으면 안에서 스크롤. docs/specs/text-area.md
class OtbonTextArea extends StatefulWidget {
  const OtbonTextArea({
    super.key,
    required this.label,
    this.isLabelHidden = false,
    this.controller,
    this.value,
    this.defaultValue,
    this.onChange,
    this.placeholder,
    this.description,
    this.errorMessage,
    this.isInvalid = false,
    this.isRequired = false,
    this.isDisabled = false,
    this.isReadOnly = false,
    this.maxLength,
    this.minRows,
    this.maxRows = 8,
    this.autofocus = false,
    this.focusNode,
  });

  final String label;
  final bool isLabelHidden;
  final TextEditingController? controller;

  /// 제어 값(onChange로 받은 값을 다시 넘긴다). 없으면 defaultValue나 controller를 쓴다
  final String? value;
  final String? defaultValue;
  final ValueChanged<String>? onChange;
  final String? placeholder;
  final String? description;
  final String? errorMessage;
  final bool isInvalid;
  final bool isRequired;
  final bool isDisabled;
  final bool isReadOnly;

  /// 넘어도 입력은 받고 글자 수를 빨갛게(오류 상태)
  final int? maxLength;
  final int? minRows;
  final int maxRows;
  final bool autofocus;
  final FocusNode? focusNode;

  @override
  State<OtbonTextArea> createState() => _OtbonTextAreaState();
}

class _OtbonTextAreaState extends State<OtbonTextArea> with OtbonOwnedTextState<OtbonTextArea> {
  @override
  TextEditingController? get externalController => widget.controller;
  @override
  FocusNode? get externalFocusNode => widget.focusNode;
  @override
  String? get defaultValue => widget.defaultValue;
  @override
  String? get value => widget.value;

  @override
  void didUpdateWidget(OtbonTextArea old) {
    super.didUpdateWidget(old);
    swapOwned(old.controller, old.focusNode);
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final i = t.input;
    final count = controller.text.characters.length;
    final over = widget.maxLength != null && count > widget.maxLength!;
    final invalid = widget.isInvalid || (widget.errorMessage?.isNotEmpty ?? false) || over;
    final borderW = focused || invalid ? 2.0 : 1.0;
    final disabled = widget.isDisabled;
    final lh = i.valueType.fontSize! * (i.valueType.height ?? 1);
    final minH = widget.minRows != null ? widget.minRows! * lh + i.textarea.paddingY * 2 : i.textarea.minHeight;
    final minLines = ((minH - i.textarea.paddingY * 2) / lh).floor().clamp(1, widget.maxRows);
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        if (!widget.isLabelHidden) ExcludeSemantics(child: OtbonFieldLabel(widget.label, isRequired: widget.isRequired)),
        AnimatedContainer(
          duration: t.motion.duration.fast,
          curve: t.motion.easing.standard,
          constraints: BoxConstraints(minHeight: minH),
          padding: EdgeInsets.symmetric(horizontal: i.size.lg.paddingX - borderW, vertical: i.textarea.paddingY - borderW),
          decoration: BoxDecoration(
            color: disabled ? i.disabled.bg : i.base.bg,
            borderRadius: BorderRadius.circular(i.size.lg.radius),
            border: Border.all(
              width: borderW,
              color: disabled
                  ? i.disabled.border
                  : invalid
                  ? i.base.borderError
                  : focused
                  ? i.base.borderFocus
                  : i.base.border,
            ),
          ),
          child: OtbonEditable(
            controller: controller,
            focusNode: focusNode,
            style: i.valueType.copyWith(color: disabled ? i.disabled.fg : i.base.fg),
            accessibilityLabel: widget.isRequired ? '${widget.label}, 필수' : widget.label,
            placeholder: widget.placeholder,
            placeholderColor: i.base.placeholder,
            readOnly: widget.isReadOnly,
            enabled: !disabled,
            autofocus: widget.autofocus,
            keyboardType: TextInputType.multiline,
            textInputAction: TextInputAction.newline,
            textCapitalization: TextCapitalization.sentences,
            minLines: minLines,
            maxLines: widget.maxRows,
            onChange: widget.onChange,
          ),
        ),
        OtbonFieldFooter(
          description: widget.description,
          errorMessage: widget.errorMessage,
          isInvalid: invalid,
          count: widget.maxLength == null ? null : count,
          maxCount: widget.maxLength,
        ),
      ],
    );
  }
}
