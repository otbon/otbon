import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';

import '../foundation/icons.dart';
import '../foundation/pressable.dart';
import '../foundation/touch_target.dart';
import '../theme.dart';
import '_controlled_text.dart';
import 'editable.dart';
import 'field.dart';

enum OtbonTextFieldType { text, email, password, tel, number, url, search }

enum OtbonTextFieldVariant {
  outline,

  /// 테두리 없는 회색 면
  search,
}

enum OtbonInputSize { md, lg }

/// 한 줄 입력. docs/specs/text-field.md
class OtbonTextField extends StatefulWidget {
  const OtbonTextField({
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
    this.isClearable = false,
    this.variant = OtbonTextFieldVariant.outline,
    this.type = OtbonTextFieldType.text,
    this.size = OtbonInputSize.lg,
    this.iconStart,
    this.iconEnd,
    this.maxLength,
    this.autofillHints,
    this.autofocus = false,
    this.focusNode,
    this.onSubmit,
  });

  final String label;
  final bool isLabelHidden;
  final TextEditingController? controller;

  /// 제어 값(onChange로 받은 값을 다시 넘긴다). 없으면 defaultValue나 controller를 쓴다
  final String? value;

  /// 비제어일 때 처음 값
  final String? defaultValue;
  final ValueChanged<String>? onChange;
  final String? placeholder;
  final String? description;

  /// 있으면 오류 상태
  final String? errorMessage;
  final bool isInvalid;
  final bool isRequired;
  final bool isDisabled;
  final bool isReadOnly;

  /// 값이 있으면 지우기 ✕
  final bool isClearable;
  final OtbonTextFieldVariant variant;
  final OtbonTextFieldType type;
  final OtbonInputSize size;
  final Widget? iconStart;
  final Widget? iconEnd;

  /// 글자 수 표시. 넘어도 입력은 받는다(웹·RN과 같음)
  final int? maxLength;
  final Iterable<String>? autofillHints;
  final bool autofocus;
  final FocusNode? focusNode;
  final ValueChanged<String>? onSubmit;

  @override
  State<OtbonTextField> createState() => _OtbonTextFieldState();
}

class _OtbonTextFieldState extends State<OtbonTextField> with OtbonOwnedTextState<OtbonTextField> {
  bool _reveal = false;

  @override
  TextEditingController? get externalController => widget.controller;
  @override
  FocusNode? get externalFocusNode => widget.focusNode;
  @override
  String? get defaultValue => widget.defaultValue;
  @override
  String? get value => widget.value;

  @override
  void didUpdateWidget(OtbonTextField old) {
    super.didUpdateWidget(old);
    swapOwned(old.controller, old.focusNode);
  }

  void _set(String v) {
    controller.value = TextEditingValue(
      text: v,
      selection: TextSelection.collapsed(offset: v.length),
    );
    widget.onChange?.call(v);
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final i = t.input;
    final invalid = widget.isInvalid || (widget.errorMessage?.isNotEmpty ?? false);
    final search = widget.variant == OtbonTextFieldVariant.search;
    final lg = widget.size == OtbonInputSize.lg;
    final height = lg ? i.size.lg.height : i.size.md.height;
    final radius = search ? i.search.radius : (lg ? i.size.lg.radius : i.size.md.radius);
    final padX = lg ? i.size.lg.paddingX : i.paddingX;
    // 포커스·오류는 안쪽 2px 테두리. 두께가 바뀌어도 글자가 움직이지 않게 여백을 줄인다
    final borderW = focused || invalid ? 2.0 : (search ? 0.0 : 1.0);
    final disabled = widget.isDisabled;
    final borderColor = disabled
        ? i.disabled.border
        : invalid
        ? i.base.borderError
        : focused
        ? i.base.borderFocus
        : i.base.border;
    final bg = disabled ? i.disabled.bg : (search ? (focused ? i.search.bgFocus : i.search.bg) : i.base.bg);
    final fg = disabled ? i.disabled.fg : i.base.fg;
    final iconColor = t.color.fg.tertiary;
    final type = widget.type;
    final value = controller.text;

    Widget trailing(String label, String path, double size, VoidCallback onTap) => Semantics(
      button: true,
      label: label,
      excludeSemantics: true,
      child: OtbonTouchTarget(
        minSize: Size.square(t.size.touchMin),
        child: OtbonPressable(
          onPress: onTap,
          builder: (context, state) => OtbonPathIcon(path, size: size, color: iconColor),
        ),
      ),
    );

    final box = AnimatedContainer(
      duration: t.motion.duration.fast,
      curve: t.motion.easing.standard,
      height: height,
      padding: EdgeInsets.symmetric(horizontal: padX - borderW),
      decoration: BoxDecoration(
        color: bg,
        borderRadius: BorderRadius.circular(radius),
        border: borderW == 0 ? null : Border.all(color: borderColor, width: borderW),
      ),
      child: IconTheme.merge(
        data: IconThemeData(size: i.icon, color: iconColor),
        child: Row(
          spacing: t.space.sm,
          children: [
            ?widget.iconStart,
            Expanded(
              child: OtbonEditable(
                controller: controller,
                focusNode: focusNode,
                style: i.valueType.copyWith(color: fg),
                accessibilityLabel: widget.isRequired ? '${widget.label}, 필수' : widget.label,
                placeholder: widget.placeholder,
                placeholderColor: i.base.placeholder,
                obscureText: type == OtbonTextFieldType.password && !_reveal,
                readOnly: widget.isReadOnly,
                enabled: !disabled,
                autofocus: widget.autofocus,
                keyboardType: switch (type) {
                  OtbonTextFieldType.email => TextInputType.emailAddress,
                  OtbonTextFieldType.password => _reveal ? TextInputType.visiblePassword : TextInputType.text,
                  OtbonTextFieldType.tel => TextInputType.phone,
                  OtbonTextFieldType.number => TextInputType.number,
                  OtbonTextFieldType.url => TextInputType.url,
                  _ => TextInputType.text,
                },
                textInputAction: type == OtbonTextFieldType.search ? TextInputAction.search : TextInputAction.done,
                textCapitalization: type == OtbonTextFieldType.text || type == OtbonTextFieldType.search
                    ? TextCapitalization.sentences
                    : TextCapitalization.none,
                autocorrect: type == OtbonTextFieldType.text || type == OtbonTextFieldType.search,
                autofillHints: widget.autofillHints,
                onChange: widget.onChange,
                onSubmit: widget.onSubmit,
              ),
            ),
            if (widget.isClearable && value.isNotEmpty && !disabled && !widget.isReadOnly)
              trailing('지우기', OtbonIcons.x, 18, () => _set('')),
            if (type == OtbonTextFieldType.password)
              trailing(
                _reveal ? '비밀번호 숨기기' : '비밀번호 보기',
                _reveal ? OtbonIcons.eyeSlash : OtbonIcons.eye,
                i.icon,
                () => setState(() => _reveal = !_reveal),
              ),
            ?widget.iconEnd,
          ],
        ),
      ),
    );

    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        if (!widget.isLabelHidden) ExcludeSemantics(child: OtbonFieldLabel(widget.label, isRequired: widget.isRequired)),
        box,
        OtbonFieldFooter(
          description: widget.description,
          errorMessage: widget.errorMessage,
          isInvalid: invalid,
          count: widget.maxLength == null ? null : value.characters.length,
          maxCount: widget.maxLength,
        ),
      ],
    );
  }
}
