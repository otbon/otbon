import 'package:flutter/semantics.dart';
import 'package:flutter/widgets.dart';

import '../foundation/icons.dart';
import '../foundation/phosphor.g.dart';
import '../foundation/pressable.dart';
import '../theme.dart';
import 'field.dart';

enum OtbonQuantityPickerSize { sm, md, lg }

/// 수량을 −/+로 정하는 입력(주문 수량, 인원, 박 수). 바뀐 숫자는 스크린리더가 바로 읽는다.
/// docs/specs/quantity-picker.md
class OtbonQuantityPicker extends StatefulWidget {
  const OtbonQuantityPicker({
    super.key,
    required this.label,
    this.isLabelHidden = false,
    this.value,
    this.defaultValue = 0,
    this.onChange,
    this.minValue = 0,
    this.maxValue = 999,
    this.step = 1,
    this.size = OtbonQuantityPickerSize.md,
    this.description,
    this.errorMessage,
    this.isInvalid = false,
    this.isDisabled = false,
    this.decrementLabel = '줄이기',
    this.incrementLabel = '늘리기',
  });

  /// 무엇의 수량인지("아메리카노 수량", "인원"). 숨겨도 스크린리더는 읽는다
  final String label;
  final bool isLabelHidden;
  final int? value;
  final int defaultValue;
  final ValueChanged<int>? onChange;

  /// 토스 NumericSpinner와 같은 기본값 0~999
  final int minValue;
  final int maxValue;
  final int step;
  final OtbonQuantityPickerSize size;
  final String? description;
  final String? errorMessage;
  final bool isInvalid;
  final bool isDisabled;

  /// 버튼 이름. 뒤에 label이 붙어 "줄이기 아메리카노 수량"으로 읽힌다
  final String decrementLabel;
  final String incrementLabel;

  @override
  State<OtbonQuantityPicker> createState() => _OtbonQuantityPickerState();
}

class _OtbonQuantityPickerState extends State<OtbonQuantityPicker> {
  late int _own = widget.defaultValue;
  int get _current => widget.value ?? _own;

  void _set(int next) {
    final v = next.clamp(widget.minValue, widget.maxValue);
    if (v == _current) return;
    if (widget.value == null) setState(() => _own = v);
    widget.onChange?.call(v);
    // 바뀐 숫자를 바로 읽어 준다(토스 NumericSpinner의 aria-live와 같은 역할)
    SemanticsService.sendAnnouncement(View.of(context), '${widget.label} $v', Directionality.of(context));
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final q = t.quantityPicker;
    final s = switch (widget.size) {
      OtbonQuantityPickerSize.sm => q.size.sm,
      OtbonQuantityPickerSize.md => q.size.md,
      OtbonQuantityPickerSize.lg => q.size.lg,
    };
    final invalid = widget.isInvalid || (widget.errorMessage?.isNotEmpty ?? false);
    final border = invalid ? 2.0 : 1.0;
    final current = _current;

    Widget button(bool dec) {
      final off = widget.isDisabled || (dec ? current <= widget.minValue : current >= widget.maxValue);
      return Semantics(
        button: true,
        enabled: !off,
        label: '${dec ? widget.decrementLabel : widget.incrementLabel} ${widget.label}',
        excludeSemantics: true,
        child: OtbonPressable(
          onPress: off ? null : () => _set(current + (dec ? -widget.step : widget.step)),
          builder: (context, state) => Container(
            width: s.height - border * 2,
            alignment: Alignment.center,
            color: off ? null : state.layer(context),
            child: OtbonPathIcon(dec ? OtbonPhosphor.minus : OtbonPhosphor.plus, size: s.icon, color: off ? q.color.disabled : q.color.icon),
          ),
        ),
      );
    }

    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        if (!widget.isLabelHidden) ExcludeSemantics(child: OtbonFieldLabel(widget.label)),
        Container(
          height: s.height,
          clipBehavior: Clip.antiAlias,
          decoration: BoxDecoration(
            color: q.color.bg,
            borderRadius: BorderRadius.circular(s.radius),
            border: Border.all(color: invalid ? q.color.borderInvalid : q.color.border, width: border),
          ),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              button(true),
              Container(
                constraints: BoxConstraints(minWidth: q.valueMinWidth),
                padding: EdgeInsets.symmetric(horizontal: q.valuePaddingX),
                alignment: Alignment.center,
                child: Semantics(
                  label: widget.label,
                  value: '$current',
                  excludeSemantics: true,
                  child: Text(
                    '$current',
                    style: s.valueType.copyWith(
                      color: widget.isDisabled ? q.color.disabled : q.color.value,
                      fontFeatures: const [FontFeature.tabularFigures()],
                    ),
                  ),
                ),
              ),
              button(false),
            ],
          ),
        ),
        OtbonFieldFooter(description: widget.description, errorMessage: widget.errorMessage, isInvalid: invalid),
      ],
    );
  }
}
