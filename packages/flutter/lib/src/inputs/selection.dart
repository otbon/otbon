import 'package:flutter/widgets.dart';

import '../foundation/icons.dart';
import '../foundation/pressable.dart';
import '../theme.dart';
import 'field.dart';

/// Checkbox·Radio 줄: 상자 + 라벨(+설명). 줄 전체를 누를 수 있고 높이는 최소 44.
class _SelectionRow extends StatelessWidget {
  const _SelectionRow({
    required this.label,
    required this.description,
    required this.disabled,
    required this.onPress,
    required this.control,
    required this.focusNode,
  });

  final String label;
  final String? description;
  final bool disabled;
  final VoidCallback? onPress;
  final Widget Function(OtbonPressState state) control;
  final FocusNode? focusNode;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final s = t.selection;
    final lh = s.labelType.fontSize! * (s.labelType.height ?? 1);
    return OtbonPressable(
      excludeChildSemantics: true,
      focusNode: focusNode,
      onPress: disabled ? null : onPress,
      builder: (context, state) => ConstrainedBox(
        constraints: BoxConstraints(minHeight: t.size.touchMin),
        child: Padding(
          padding: EdgeInsets.symmetric(vertical: (t.size.touchMin - lh) / 2),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            spacing: s.gap,
            children: [
              Padding(
                padding: EdgeInsets.only(top: (lh - s.box) / 2),
                child: control(state),
              ),
              Flexible(
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(label, style: s.labelType.copyWith(color: disabled ? t.color.fg.disabled : t.color.fg.base)),
                    if (description != null) Text(description!, style: t.type.bodyXs.copyWith(color: t.color.fg.tertiary)),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/// 상자 모양(체크·라디오 공통). 눌림 층과 바깥 포커스 링
class _Box extends StatelessWidget {
  const _Box({required this.radius, required this.filled, required this.invalid, required this.disabled, required this.state, this.mark});

  final double radius;
  final bool filled;
  final bool invalid;
  final bool disabled;
  final OtbonPressState state;
  final Widget? mark;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final s = t.selection;
    final c = s.color;
    return OtbonFocusRing(
      visible: state.focusVisible,
      radius: radius,
      child: AnimatedContainer(
        duration: t.motion.duration.fast,
        curve: t.motion.easing.standard,
        width: s.box,
        height: s.box,
        clipBehavior: Clip.antiAlias,
        decoration: BoxDecoration(
          color: disabled ? c.bgDisabled : (filled ? c.bgChecked : c.bg),
          borderRadius: BorderRadius.circular(radius),
          border: filled ? null : Border.all(width: s.borderWidth, color: invalid ? c.borderError : (disabled ? c.disabled : c.border)),
        ),
        child: Stack(
          alignment: Alignment.center,
          children: [
            if (state.pressed && !disabled) Positioned.fill(child: ColoredBox(color: t.color.state.pressed)),
            ?mark,
          ],
        ),
      ),
    );
  }
}

class _CheckboxGroupScope extends InheritedWidget {
  const _CheckboxGroupScope({
    required this.values,
    required this.toggle,
    required this.disabled,
    required this.invalid,
    required super.child,
  });

  final List<Object?> values;
  final ValueChanged<Object?>? toggle;
  final bool disabled;
  final bool invalid;

  @override
  bool updateShouldNotify(_CheckboxGroupScope old) => true;
}

/// 켜고 끄는 상자 + 라벨. docs/specs/checkbox.md
///
/// [OtbonCheckboxGroup] 안에서는 [value]로 묶음 값을 쓴다.
class OtbonCheckbox extends StatelessWidget {
  const OtbonCheckbox({
    super.key,
    required this.label,
    this.description,
    this.isSelected = false,
    this.onChange,
    this.isDisabled = false,
    this.isIndeterminate = false,
    this.isInvalid = false,
    this.value,
    this.focusNode,
  });

  final String label;
  final String? description;
  final bool isSelected;
  final ValueChanged<bool>? onChange;
  final bool isDisabled;

  /// 일부만 고름(전체 선택 상자)
  final bool isIndeterminate;
  final bool isInvalid;

  /// [OtbonCheckboxGroup] 안에서 이 상자의 값
  final Object? value;
  final FocusNode? focusNode;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final s = t.selection;
    final group = context.dependOnInheritedWidgetOfExactType<_CheckboxGroupScope>();
    final inGroup = group != null && value != null;
    final checked = inGroup ? group.values.contains(value) : isSelected;
    final disabled = isDisabled || (group?.disabled ?? false);
    final invalid = isInvalid || (group?.invalid ?? false);
    final filled = checked || isIndeterminate;
    final markColor = disabled ? s.color.disabled : s.color.mark;
    return Semantics(
      container: true,
      checked: isIndeterminate ? null : checked,
      mixed: isIndeterminate ? true : null,
      enabled: !disabled,
      label: description == null ? label : '$label, $description',
      child: _SelectionRow(
        label: label,
        description: description,
        disabled: disabled,
        focusNode: focusNode,
        onPress: () => inGroup ? group.toggle?.call(value) : onChange?.call(!isSelected),
        control: (state) => _Box(
          radius: s.checkboxRadius,
          filled: filled,
          invalid: invalid,
          disabled: disabled,
          state: state,
          mark: isIndeterminate
              ? OtbonPathIcon(OtbonIcons.minus, size: 14, color: markColor)
              : checked
              ? OtbonPathIcon(OtbonIcons.check, size: 14, color: markColor)
              : null,
        ),
      ),
    );
  }
}

/// 여러 개를 고르는 [OtbonCheckbox] 묶음
class OtbonCheckboxGroup<T> extends StatelessWidget {
  const OtbonCheckboxGroup({
    super.key,
    required this.label,
    required this.value,
    required this.children,
    this.onChange,
    this.description,
    this.errorMessage,
    this.isInvalid = false,
    this.isRequired = false,
    this.isDisabled = false,
    this.orientation = Axis.vertical,
  });

  final String label;
  final List<T> value;

  final ValueChanged<List<T>>? onChange;
  final List<Widget> children;
  final String? description;
  final String? errorMessage;
  final bool isInvalid;
  final bool isRequired;
  final bool isDisabled;
  final Axis orientation;

  @override
  Widget build(BuildContext context) {
    final invalid = isInvalid || (errorMessage?.isNotEmpty ?? false);
    return _Group(
      label: label,
      isRequired: isRequired,
      description: description,
      errorMessage: errorMessage,
      invalid: invalid,
      orientation: orientation,
      child: (list) => _CheckboxGroupScope(
        values: value,
        disabled: isDisabled,
        invalid: invalid,
        toggle: onChange == null ? null : (v) => onChange!(value.contains(v) ? value.where((x) => x != v).toList() : [...value, v as T]),
        child: list,
      ),
      children: children,
    );
  }
}

class _Group extends StatelessWidget {
  const _Group({
    required this.label,
    required this.isRequired,
    required this.description,
    required this.errorMessage,
    required this.invalid,
    required this.orientation,
    required this.child,
    required this.children,
  });

  final String label;
  final bool isRequired;
  final String? description;
  final String? errorMessage;
  final bool invalid;
  final Axis orientation;
  final Widget Function(Widget list) child;
  final List<Widget> children;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final list = orientation == Axis.horizontal
        ? Wrap(spacing: t.space.lg, children: children)
        : Column(mainAxisSize: MainAxisSize.min, crossAxisAlignment: CrossAxisAlignment.start, children: children);
    return Semantics(
      container: true,
      explicitChildNodes: true,
      label: isRequired ? '$label, 필수' : label,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          ExcludeSemantics(child: OtbonFieldLabel(label, isRequired: isRequired)),
          child(list),
          OtbonFieldFooter(description: description, errorMessage: errorMessage, isInvalid: invalid),
        ],
      ),
    );
  }
}

class _RadioGroupScope extends InheritedWidget {
  const _RadioGroupScope({required this.value, required this.select, required this.disabled, required this.invalid, required super.child});

  final Object? value;
  final ValueChanged<Object?>? select;
  final bool disabled;
  final bool invalid;

  @override
  bool updateShouldNotify(_RadioGroupScope old) => true;
}

/// 하나만 고르는 묶음. docs/specs/radio.md
class OtbonRadioGroup<T> extends StatelessWidget {
  const OtbonRadioGroup({
    super.key,
    required this.label,
    required this.value,
    required this.children,
    this.onChange,
    this.description,
    this.errorMessage,
    this.isInvalid = false,
    this.isRequired = false,
    this.isDisabled = false,
    this.orientation = Axis.vertical,
  });

  final String label;

  /// 고른 값. 아직 안 골랐으면 null
  final T? value;

  final ValueChanged<T>? onChange;
  final List<Widget> children;
  final String? description;
  final String? errorMessage;
  final bool isInvalid;
  final bool isRequired;
  final bool isDisabled;
  final Axis orientation;

  @override
  Widget build(BuildContext context) {
    final invalid = isInvalid || (errorMessage?.isNotEmpty ?? false);
    return _Group(
      label: label,
      isRequired: isRequired,
      description: description,
      errorMessage: errorMessage,
      invalid: invalid,
      orientation: orientation,
      child: (list) => _RadioGroupScope(
        value: value,
        disabled: isDisabled,
        invalid: invalid,
        select: onChange == null ? null : (v) => onChange!(v as T),
        child: list,
      ),
      children: children,
    );
  }
}

/// [OtbonRadioGroup] 안의 항목 하나
class OtbonRadio<T> extends StatelessWidget {
  const OtbonRadio({super.key, required this.value, required this.label, this.description, this.isDisabled = false, this.focusNode});

  final T value;
  final String label;
  final String? description;
  final bool isDisabled;
  final FocusNode? focusNode;

  @override
  Widget build(BuildContext context) {
    final g = context.dependOnInheritedWidgetOfExactType<_RadioGroupScope>();
    assert(g != null, '[otbon] OtbonRadio는 OtbonRadioGroup 안에 둡니다.');
    final t = OtbonTheme.of(context);
    final s = t.selection;
    final checked = g!.value == value;
    final disabled = isDisabled || g.disabled;
    return Semantics(
      container: true,
      checked: checked,
      inMutuallyExclusiveGroup: true,
      enabled: !disabled,
      label: description == null ? label : '$label, $description',
      child: _SelectionRow(
        label: label,
        description: description,
        disabled: disabled,
        focusNode: focusNode,
        onPress: checked ? () {} : () => g.select?.call(value),
        control: (state) => _Box(
          radius: s.box / 2,
          filled: checked,
          invalid: g.invalid,
          disabled: disabled,
          state: state,
          mark: checked
              ? Container(
                  width: s.box * 0.4,
                  height: s.box * 0.4,
                  decoration: BoxDecoration(color: disabled ? s.color.disabled : s.color.mark, shape: BoxShape.circle),
                )
              : null,
        ),
      ),
    );
  }
}
