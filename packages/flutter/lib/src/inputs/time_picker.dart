import 'package:flutter/widgets.dart';

import '../actions/button.dart';
import '../foundation/phosphor.g.dart';
import '../foundation/icons.dart';
import '../foundation/pressable.dart';
import '../overlay/bottom_sheet.dart';
import '../theme.dart';
import 'field.dart';
import 'text_field.dart' show OtbonInputSize;

// 'HH:mm'(24시간) 글자와 오전/오후·시·분 사이를 오간다. 웹·RN과 같은 규칙(docs/specs/time-picker.md)

String _pad(int n) => n.toString().padLeft(2, '0');
String _toKey(int h, int m) => '${_pad(h)}:${_pad(m)}';

({int h, int m})? _parse(String? v) {
  final m = v == null ? null : RegExp(r'^(\d{1,2}):(\d{2})$').firstMatch(v);
  if (m == null) return null;
  final h = int.parse(m.group(1)!), min = int.parse(m.group(2)!);
  return h < 24 && min < 60 ? (h: h, m: min) : null;
}

/// 0 = 오전, 1 = 오후 / 1~12 / 분
typedef _Parts = ({int period, int hour, int minute});

_Parts _toParts(int h, int m) => (period: h < 12 ? 0 : 1, hour: h % 12 == 0 ? 12 : h % 12, minute: m);
String _fromParts(_Parts p) => _toKey(p.hour % 12 + (p.period == 1 ? 12 : 0), p.minute);

/// '15:05' → '오후 3:05'
String otbonFormatTime(String time) {
  final t = _parse(time);
  if (t == null) return '';
  final p = _toParts(t.h, t.m);
  return '${p.period == 1 ? '오후' : '오전'} ${p.hour}:${_pad(p.minute)}';
}

const _periods = ['오전', '오후'];
const _hours = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
List<int> _minutes(int step) => [for (var m = 0; m < 60; m += step) m];
bool _outside(String key, String? min, String? max) => (min != null && key.compareTo(min) < 0) || (max != null && key.compareTo(max) > 0);
bool _hasAny(int period, int? hour, int step, String? min, String? max) => (hour == null ? _hours : [hour])
    .any((h) => _minutes(step).any((m) => !_outside(_fromParts((period: period, hour: h, minute: m)), min, max)));

String _firstAllowed(int step, String? min, String? max) {
  for (var h = 9; h < 33; h++) {
    for (final m in _minutes(step)) {
      final key = _toKey(h % 24, m);
      if (!_outside(key, min, max)) return key;
    }
  }
  return '09:00';
}

/// 시간 하나를 고르는 입력. 누르면 아래 시트에서 오전/오후·시·분을 고르고 '확인'으로 정한다.
/// 값은 'HH:mm'(24시간) 글자로 주고받는다. 날짜와 함께 고를 때는 [OtbonDatePicker] 옆에 둔다. docs/specs/time-picker.md
class OtbonTimePicker extends StatefulWidget {
  const OtbonTimePicker({
    super.key,
    required this.label,
    this.isLabelHidden = false,
    this.value,
    this.defaultValue,
    this.onChange,
    this.minValue,
    this.maxValue,
    this.minuteStep = 1,
    this.description,
    this.errorMessage,
    this.isInvalid = false,
    this.isRequired = false,
    this.isDisabled = false,
    this.placeholder = '시간 선택',
    this.size = OtbonInputSize.lg,
  });

  final String label;
  final bool isLabelHidden;

  /// 'HH:mm'(24시간)
  final String? value;
  final String? defaultValue;
  final ValueChanged<String?>? onChange;

  /// 'HH:mm'. 이보다 이르거나 늦은 시간은 고를 수 없다
  final String? minValue;
  final String? maxValue;

  /// 분 간격. 예약은 10·30이 흔하다
  final int minuteStep;
  final String? description;
  final String? errorMessage;
  final bool isInvalid;
  final bool isRequired;
  final bool isDisabled;
  final String placeholder;
  final OtbonInputSize size;

  @override
  State<OtbonTimePicker> createState() => _OtbonTimePickerState();
}

class _OtbonTimePickerState extends State<OtbonTimePicker> {
  late String? _own = widget.defaultValue;
  String? get _current => widget.value ?? _own;

  Future<void> _open() async {
    final draft = ValueNotifier<String>(_current ?? _firstAllowed(widget.minuteStep, widget.minValue, widget.maxValue));
    final picked = await showOtbonBottomSheet<String>(
      context: context,
      title: widget.label,
      showClose: true,
      scrollable: false,
      footer: [
        Builder(
          builder: (sheet) => OtbonButton(
            label: '확인',
            size: OtbonButtonSize.xl,
            isFullWidth: true,
            onPress: () => Navigator.of(sheet).pop(draft.value),
          ),
        ),
      ],
      builder: (_) => ValueListenableBuilder<String>(
        valueListenable: draft,
        builder: (_, v, _) => OtbonTimeColumns(
          value: v,
          minValue: widget.minValue,
          maxValue: widget.maxValue,
          minuteStep: widget.minuteStep,
          onChange: (next) => draft.value = next,
        ),
      ),
    );
    draft.dispose();
    if (picked == null || !mounted) return;
    if (widget.value == null) setState(() => _own = picked);
    widget.onChange?.call(picked);
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final i = t.input;
    final invalid = widget.isInvalid || (widget.errorMessage?.isNotEmpty ?? false);
    final disabled = widget.isDisabled;
    final lg = widget.size == OtbonInputSize.lg;
    final current = _current;
    final borderW = invalid ? 2.0 : 1.0;
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        if (!widget.isLabelHidden) ExcludeSemantics(child: OtbonFieldLabel(widget.label, isRequired: widget.isRequired)),
        Semantics(
          button: true,
          enabled: !disabled,
          label: '${widget.label}, ${current == null ? '선택 안 함' : otbonFormatTime(current)}',
          excludeSemantics: true,
          child: OtbonPressable(
            onPress: disabled ? null : _open,
            builder: (context, state) => OtbonFocusRing(
              visible: state.focusVisible,
              radius: lg ? i.size.lg.radius : i.size.md.radius,
              child: Container(
                height: lg ? i.size.lg.height : i.size.md.height,
                padding: EdgeInsets.symmetric(horizontal: (lg ? i.size.lg.paddingX : i.paddingX) - borderW),
                decoration: BoxDecoration(
                  color: disabled ? i.disabled.bg : Color.alphaBlend(state.layer(context), i.base.bg),
                  borderRadius: BorderRadius.circular(lg ? i.size.lg.radius : i.size.md.radius),
                  border: Border.all(color: disabled ? i.disabled.border : (invalid ? i.base.borderError : i.base.border), width: borderW),
                ),
                child: Row(
                  spacing: t.space.sm,
                  children: [
                    Expanded(
                      child: Text(
                        current == null ? widget.placeholder : otbonFormatTime(current),
                        style: i.valueType.copyWith(
                          color: disabled ? i.disabled.fg : (current == null ? i.base.placeholder : i.base.fg),
                          fontFeatures: const [FontFeature.tabularFigures()],
                        ),
                      ),
                    ),
                    OtbonPathIcon(OtbonPhosphor.clock, size: i.icon, color: t.color.fg.tertiary),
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

/// 오전/오후 · 시 · 분 세 열(원티드 TimeView). 다섯 줄이 보인다(Seed 220 = 44 × 5)
class OtbonTimeColumns extends StatelessWidget {
  const OtbonTimeColumns({super.key, required this.value, required this.onChange, this.minValue, this.maxValue, this.minuteStep = 1});

  final String? value;
  final ValueChanged<String> onChange;
  final String? minValue;
  final String? maxValue;
  final int minuteStep;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final parsed = _parse(value);
    final _Parts parts = parsed == null ? (period: 0, hour: 9, minute: 0) : _toParts(parsed.h, parsed.m);
    void pick({int? period, int? hour, int? minute}) =>
        onChange(_fromParts((period: period ?? parts.period, hour: hour ?? parts.hour, minute: minute ?? parts.minute)));
    return Row(
      mainAxisAlignment: MainAxisAlignment.center,
      crossAxisAlignment: CrossAxisAlignment.start,
      spacing: t.timePicker.gap,
      children: [
        _Column(
          label: '오전/오후',
          items: [for (var i = 0; i < 2; i++) (id: i, text: _periods[i], disabled: !_hasAny(i, null, minuteStep, minValue, maxValue))],
          selected: parsed == null ? null : parts.period,
          onSelect: (id) => pick(period: id),
        ),
        _Column(
          label: '시',
          items: [for (final h in _hours) (id: h, text: '$h', disabled: !_hasAny(parts.period, h, minuteStep, minValue, maxValue))],
          selected: parsed == null ? null : parts.hour,
          onSelect: (id) => pick(hour: id),
        ),
        _Column(
          label: '분',
          items: [
            for (final m in _minutes(minuteStep))
              (id: m, text: _pad(m), disabled: _outside(_fromParts((period: parts.period, hour: parts.hour, minute: m)), minValue, maxValue)),
          ],
          selected: parsed == null ? null : parts.minute,
          onSelect: (id) => pick(minute: id),
        ),
      ],
    );
  }
}

class _Column extends StatefulWidget {
  const _Column({required this.label, required this.items, required this.selected, required this.onSelect});

  final String label;
  final List<({int id, String text, bool disabled})> items;
  final int? selected;
  final ValueChanged<int> onSelect;

  @override
  State<_Column> createState() => _ColumnState();
}

class _ColumnState extends State<_Column> {
  ScrollController? _scroll;

  @override
  void dispose() {
    _scroll?.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final tp = t.timePicker;
    // 열 때 고른 칸이 가운데 오게 한다
    _scroll ??= ScrollController(
      initialScrollOffset: () {
        final i = widget.items.indexWhere((e) => e.id == widget.selected);
        return i <= 2 ? 0.0 : (i - 2) * tp.itemHeight;
      }(),
    );
    return Semantics(
      container: true,
      explicitChildNodes: true,
      label: widget.label,
      child: SizedBox(
        width: tp.columnWidth,
        height: tp.itemHeight * (widget.items.length < 5 ? widget.items.length : 5),
        child: ListView(
          controller: _scroll,
          padding: EdgeInsets.zero,
          children: [
            for (final item in widget.items)
              Semantics(
                inMutuallyExclusiveGroup: true,
                checked: item.id == widget.selected,
                enabled: !item.disabled,
                label: item.text,
                excludeSemantics: true,
                child: OtbonPressable(
                  onPress: item.disabled ? null : () => widget.onSelect(item.id),
                  builder: (context, state) {
                    final on = item.id == widget.selected;
                    return Container(
                      height: tp.itemHeight,
                      alignment: Alignment.center,
                      decoration: BoxDecoration(
                        color: on ? tp.color.selectedBg : state.layer(context),
                        borderRadius: BorderRadius.circular(tp.itemRadius),
                      ),
                      child: Text(
                        item.text,
                        style: tp.itemType.copyWith(
                          color: item.disabled ? tp.color.itemDisabled : (on ? tp.color.selectedFg : tp.color.item),
                          fontWeight: on ? t.fontWeight.semibold : null,
                          fontFeatures: const [FontFeature.tabularFigures()],
                        ),
                      ),
                    );
                  },
                ),
              ),
          ],
        ),
      ),
    );
  }
}
