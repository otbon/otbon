import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';

import '../actions/text_button.dart';
import '../foundation/icons.dart';
import '../foundation/pressable.dart';
import '../foundation/touch_target.dart';
import '../theme.dart';
import '_controlled_text.dart';
import 'editable.dart';

/// 검색어 입력. 돋보기, 지우기, 선택으로 취소. docs/specs/search-field.md
class OtbonSearchField extends StatefulWidget {
  const OtbonSearchField({
    super.key,
    this.label = '검색',
    this.controller,
    this.value,
    this.defaultValue,
    this.onChange,
    this.onSubmit,
    this.onClear,
    this.onCancel,
    this.cancelLabel = '취소',
    this.placeholder = '검색어를 입력하세요',
    this.isDisabled = false,
    this.autofocus = false,
    this.focusNode,
  });

  /// 스크린리더가 읽는 이름
  final String label;
  final TextEditingController? controller;
  final String? value;
  final String? defaultValue;
  final ValueChanged<String>? onChange;

  /// 키보드의 '검색'
  final ValueChanged<String>? onSubmit;
  final VoidCallback? onClear;

  /// 있으면 포커스 중이거나 값이 있을 때 오른쪽에 '취소'
  final VoidCallback? onCancel;
  final String cancelLabel;
  final String placeholder;
  final bool isDisabled;
  final bool autofocus;
  final FocusNode? focusNode;

  @override
  State<OtbonSearchField> createState() => _OtbonSearchFieldState();
}

class _OtbonSearchFieldState extends State<OtbonSearchField> with OtbonOwnedTextState<OtbonSearchField> {
  @override
  TextEditingController? get externalController => widget.controller;
  @override
  FocusNode? get externalFocusNode => widget.focusNode;
  @override
  String? get defaultValue => widget.defaultValue;
  @override
  String? get value => widget.value;

  @override
  void didUpdateWidget(OtbonSearchField old) {
    super.didUpdateWidget(old);
    swapOwned(old.controller, old.focusNode);
  }

  void _clear() {
    controller.value = const TextEditingValue();
    widget.onChange?.call('');
    widget.onClear?.call();
    // 지운 뒤에는 바로 다시 칠 수 있게 입력칸으로 돌아간다(웹과 같음)
    focusNode.requestFocus();
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final s = t.searchField;
    final i = t.input;
    final disabled = widget.isDisabled;
    final hasValue = controller.text.isNotEmpty;
    final borderW = focused ? 2.0 : 0.0;
    final box = AnimatedContainer(
      duration: t.motion.duration.fast,
      curve: t.motion.easing.standard,
      height: s.height,
      padding: EdgeInsets.only(left: s.paddingX - borderW, right: (hasValue && !disabled ? t.space.xs : s.paddingX) - borderW),
      decoration: BoxDecoration(
        color: disabled ? i.disabled.bg : s.bg,
        borderRadius: BorderRadius.circular(s.radius),
        border: borderW == 0 ? null : Border.all(color: i.base.borderFocus, width: borderW),
      ),
      child: Row(
        spacing: s.gap,
        children: [
          OtbonPathIcon(OtbonIcons.magnifyingGlass, size: s.icon, color: s.iconColor),
          Expanded(
            child: OtbonEditable(
              controller: controller,
              focusNode: focusNode,
              style: s.valueType.copyWith(color: disabled ? i.disabled.fg : i.base.fg),
              accessibilityLabel: widget.label,
              placeholder: widget.placeholder,
              placeholderColor: i.base.placeholder,
              enabled: !disabled,
              autofocus: widget.autofocus,
              keyboardType: TextInputType.text,
              textInputAction: TextInputAction.search,
              textCapitalization: TextCapitalization.none,
              autocorrect: false,
              onChange: widget.onChange,
              onSubmit: widget.onSubmit,
            ),
          ),
          if (hasValue && !disabled)
            Semantics(
              button: true,
              label: '지우기',
              excludeSemantics: true,
              child: OtbonTouchTarget(
                minSize: Size.square(t.size.touchMin),
                child: OtbonPressable(
                  onPress: _clear,
                  builder: (context, state) => Container(
                    width: t.size.control.sm,
                    height: t.size.control.sm,
                    alignment: Alignment.center,
                    decoration: BoxDecoration(shape: BoxShape.circle, color: state.layer(context)),
                    child: OtbonPathIcon(OtbonIcons.x, size: t.size.icon.sm, color: s.iconColor),
                  ),
                ),
              ),
            ),
        ],
      ),
    );
    final showCancel = widget.onCancel != null && (focused || hasValue);
    return Row(
      spacing: t.space.md,
      children: [
        Expanded(child: box),
        if (showCancel)
          OtbonTextButton(label: widget.cancelLabel, variant: OtbonTextButtonVariant.neutral, onPress: widget.onCancel),
      ],
    );
  }
}
