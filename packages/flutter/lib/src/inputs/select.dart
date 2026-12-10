import 'package:flutter/widgets.dart';

import '../foundation/icons.dart';
import '../foundation/pressable.dart';
import '../overlay/bottom_sheet.dart';
import '../theme.dart';
import 'field.dart';
import 'text_field.dart' show OtbonInputSize;

/// [OtbonSelect]의 목록 항목: [OtbonSelectOption] 또는 [OtbonSelectSection]
sealed class OtbonSelectItem<T> {
  const OtbonSelectItem();
}

class OtbonSelectOption<T> extends OtbonSelectItem<T> {
  const OtbonSelectOption({required this.value, required this.label, this.isDisabled = false});

  final T value;
  final String label;
  final bool isDisabled;
}

/// 제목 아래 묶인 항목들
class OtbonSelectSection<T> extends OtbonSelectItem<T> {
  const OtbonSelectSection({required this.title, required this.options});

  final String title;
  final List<OtbonSelectOption<T>> options;
}

/// 정해진 값 중 하나를 고르기. 앱에서는 BottomSheet 목록으로 연다. docs/specs/select.md
///
class OtbonSelect<T> extends StatefulWidget {
  const OtbonSelect({
    super.key,
    required this.label,
    required this.options,
    required this.value,
    this.onChange,
    this.isDisabled = false,
    this.isLabelHidden = false,
    this.placeholder = '선택',
    this.description,
    this.errorMessage,
    this.isInvalid = false,
    this.isRequired = false,
    this.allowEmpty = false,
    this.size = OtbonInputSize.lg,
    this.focusNode,
  });

  final String label;
  final List<OtbonSelectItem<T>> options;
  final T? value;
  final ValueChanged<T?>? onChange;
  final bool isDisabled;
  final bool isLabelHidden;
  final String placeholder;
  final String? description;
  final String? errorMessage;
  final bool isInvalid;
  final bool isRequired;

  /// 맨 위에 '선택 안 함'
  final bool allowEmpty;
  final OtbonInputSize size;
  final FocusNode? focusNode;

  @override
  State<OtbonSelect<T>> createState() => _OtbonSelectState<T>();
}

class _OtbonSelectState<T> extends State<OtbonSelect<T>> {
  bool _open = false;

  Iterable<OtbonSelectOption<T>> get _all => widget.options.expand(
    (o) => switch (o) {
      OtbonSelectSection<T>(:final options) => options,
      OtbonSelectOption<T>() => [o],
    },
  );

  Future<void> _openSheet() async {
    setState(() => _open = true);
    final picked = await showOtbonBottomSheet<_Picked<T>>(
      context: context,
      title: widget.label,
      edgeToEdge: true,
      builder: (context) => _SelectList<T>(options: widget.options, value: widget.value, allowEmpty: widget.allowEmpty),
    );
    if (!mounted) return;
    setState(() => _open = false);
    if (picked != null) widget.onChange?.call(picked.value);
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final i = t.input;
    final current = _all.where((o) => o.value == widget.value).firstOrNull;
    final invalid = widget.isInvalid || (widget.errorMessage?.isNotEmpty ?? false);
    final disabled = widget.isDisabled;
    final lg = widget.size == OtbonInputSize.lg;
    final borderW = _open || invalid ? 2.0 : 1.0;
    final padX = lg ? i.size.lg.paddingX : i.paddingX;
    final name = widget.isRequired ? '${widget.label}, 필수' : widget.label;
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        if (!widget.isLabelHidden) ExcludeSemantics(child: OtbonFieldLabel(widget.label, isRequired: widget.isRequired)),
        Semantics(
          container: true,
          button: true,
          expanded: _open,
          enabled: !disabled,
          label: name,
          value: current?.label,
          child: OtbonPressable(
            excludeChildSemantics: true,
            focusNode: widget.focusNode,
            onPress: disabled ? null : _openSheet,
            builder: (context, state) => OtbonFocusRing(
              visible: state.focusVisible,
              radius: lg ? i.size.lg.radius : i.size.md.radius,
              child: AnimatedContainer(
                duration: t.motion.duration.fast,
                curve: t.motion.easing.standard,
                height: lg ? i.size.lg.height : i.size.md.height,
                padding: EdgeInsets.symmetric(horizontal: padX - borderW),
                decoration: BoxDecoration(
                  color: disabled ? i.disabled.bg : i.base.bg,
                  borderRadius: BorderRadius.circular(lg ? i.size.lg.radius : i.size.md.radius),
                  border: Border.all(
                    width: borderW,
                    color: disabled
                        ? i.disabled.border
                        : invalid
                        ? i.base.borderError
                        : _open
                        ? i.base.borderFocus
                        : (state.hovered || state.pressed)
                        ? i.base.borderHover
                        : i.base.border,
                  ),
                ),
                child: Row(
                  spacing: t.space.sm,
                  children: [
                    Expanded(
                      child: Text(
                        current?.label ?? widget.placeholder,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: i.valueType.copyWith(color: disabled ? i.disabled.fg : (current != null ? i.base.fg : i.base.placeholder)),
                      ),
                    ),
                    OtbonPathIcon(OtbonIcons.caretDown, size: i.icon, color: t.color.fg.tertiary),
                  ],
                ),
              ),
            ),
          ),
        ),
        OtbonFieldFooter(description: widget.description, errorMessage: widget.errorMessage, isInvalid: invalid),
      ],
    );
  }
}

/// 시트가 닫힐 때 돌려주는 값. null(닫기)과 '선택 안 함'(값 null)을 가른다
class _Picked<T> {
  const _Picked(this.value);
  final T? value;
}

class _SelectList<T> extends StatelessWidget {
  const _SelectList({required this.options, required this.value, required this.allowEmpty});

  final List<OtbonSelectItem<T>> options;
  final T? value;
  final bool allowEmpty;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final m = t.menu;
    Widget row(String label, {required bool selected, bool disabled = false, bool empty = false, required T? v}) => Semantics(
      container: true,
      checked: selected,
      inMutuallyExclusiveGroup: true,
      enabled: !disabled,
      label: label,
      child: OtbonPressable(
        excludeChildSemantics: true,
        onPress: disabled ? null : () => Navigator.of(context).pop(_Picked<T>(v)),
        builder: (context, state) => Container(
          constraints: BoxConstraints(minHeight: m.itemHeight),
          padding: EdgeInsets.symmetric(horizontal: t.bottomSheet.paddingX),
          color: state.layer(context),
          child: Row(
            spacing: m.itemGap,
            children: [
              Expanded(
                child: Text(
                  label,
                  style: m.itemType.copyWith(
                    fontWeight: selected ? t.fontWeight.semibold : null,
                    color: disabled ? m.color.itemFgDisabled : (empty ? t.color.fg.tertiary : m.color.itemFg),
                  ),
                ),
              ),
              if (selected) OtbonPathIcon(OtbonIcons.check, size: m.icon, color: m.color.itemCheck),
            ],
          ),
        ),
      ),
    );

    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        if (allowEmpty) row('선택 안 함', selected: value == null, empty: true, v: null),
        for (final o in options)
          switch (o) {
            OtbonSelectOption<T>() => row(o.label, selected: o.value == value, disabled: o.isDisabled, v: o.value),
            OtbonSelectSection<T>() => Semantics(
              container: true,
              explicitChildNodes: true,
              label: o.title,
              child: Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  Padding(
                    padding: EdgeInsets.fromLTRB(t.bottomSheet.paddingX, t.space.md, t.bottomSheet.paddingX, t.space.xs),
                    child: ExcludeSemantics(
                      child: Text(o.title, style: m.sectionType.copyWith(color: m.color.section)),
                    ),
                  ),
                  for (final x in o.options) row(x.label, selected: x.value == value, disabled: x.isDisabled, v: x.value),
                ],
              ),
            ),
          },
      ],
    );
  }
}
