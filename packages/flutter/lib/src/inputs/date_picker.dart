import 'package:flutter/widgets.dart';

import '../actions/icon_button.dart';
import '../foundation/icons.dart';
import '../foundation/pressable.dart';
import '../overlay/bottom_sheet.dart';
import '../theme.dart';
import 'field.dart';
import 'text_field.dart' show OtbonInputSize;

String _pad(int n) => n.toString().padLeft(2, '0');
String _key(int y, int m, int d) => '$y-${_pad(m)}-${_pad(d)}';

/// "2026년 12월 10일"
String otbonFormatDate(String date) {
  final p = date.split('-').map(int.parse).toList();
  return '${p[0]}년 ${p[1]}월 ${p[2]}일';
}

const _weekdays = ['일', '월', '화', '수', '목', '금', '토'];

/// 날짜 하나를 고르는 입력. 누르면 아래 시트의 달력이 열린다. 값은 'YYYY-MM-DD'. docs/specs/date-picker.md
class OtbonDatePicker extends StatefulWidget {
  const OtbonDatePicker({
    super.key,
    required this.label,
    this.isLabelHidden = false,
    this.value,
    this.defaultValue,
    this.onChange,
    this.minValue,
    this.maxValue,
    this.isDateUnavailable,
    this.description,
    this.errorMessage,
    this.isInvalid = false,
    this.isRequired = false,
    this.isDisabled = false,
    this.placeholder = '날짜 선택',
    this.formatValue = otbonFormatDate,
    this.size = OtbonInputSize.lg,
  });

  final String label;
  final bool isLabelHidden;

  /// 'YYYY-MM-DD'
  final String? value;
  final String? defaultValue;
  final ValueChanged<String?>? onChange;
  final String? minValue;
  final String? maxValue;
  final bool Function(String date)? isDateUnavailable;
  final String? description;
  final String? errorMessage;
  final bool isInvalid;
  final bool isRequired;
  final bool isDisabled;
  final String placeholder;
  final String Function(String date) formatValue;
  final OtbonInputSize size;

  @override
  State<OtbonDatePicker> createState() => _OtbonDatePickerState();
}

class _OtbonDatePickerState extends State<OtbonDatePicker> {
  late String? _own = widget.defaultValue;
  String? get _current => widget.value ?? _own;

  Future<void> _open() async {
    final picked = await showOtbonBottomSheet<String>(
      context: context,
      title: widget.label,
      showClose: true,
      scrollable: false,
      builder: (sheet) => OtbonCalendar(
        value: _current,
        minValue: widget.minValue,
        maxValue: widget.maxValue,
        isDateUnavailable: widget.isDateUnavailable,
        onSelect: (d) => Navigator.of(sheet).pop(d),
      ),
    );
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
          label: '${widget.label}, ${current == null ? '선택 안 함' : widget.formatValue(current)}',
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
                        current == null ? widget.placeholder : widget.formatValue(current),
                        style: i.valueType.copyWith(color: disabled ? i.disabled.fg : (current == null ? i.base.placeholder : i.base.fg)),
                      ),
                    ),
                    OtbonPathIcon(OtbonIcons.calendar, size: i.icon, color: t.color.fg.tertiary),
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

/// 한 달 달력. 날짜를 누르면 onSelect
class OtbonCalendar extends StatefulWidget {
  const OtbonCalendar({super.key, required this.onSelect, this.value, this.minValue, this.maxValue, this.isDateUnavailable, this.today});

  final ValueChanged<String> onSelect;
  final String? value;
  final String? minValue;
  final String? maxValue;
  final bool Function(String date)? isDateUnavailable;

  /// 테스트용. 없으면 오늘
  final DateTime? today;

  @override
  State<OtbonCalendar> createState() => _OtbonCalendarState();
}

class _OtbonCalendarState extends State<OtbonCalendar> {
  late int _y;
  late int _m;

  @override
  void initState() {
    super.initState();
    final start = widget.value?.split('-').map(int.parse).toList();
    final now = widget.today ?? DateTime.now();
    _y = start?[0] ?? now.year;
    _m = start?[1] ?? now.month;
  }

  void _shift(int delta) {
    final i = _y * 12 + (_m - 1) + delta;
    setState(() {
      _y = i ~/ 12;
      _m = i % 12 + 1;
    });
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final c = t.calendar;
    final now = widget.today ?? DateTime.now();
    final today = _key(now.year, now.month, now.day);
    final ym = '$_y-${_pad(_m)}';
    final first = DateTime.utc(_y, _m, 1).weekday % 7; // 0=일
    final days = DateTime.utc(_y, _m + 1, 0).day;
    final cells = <String?>[for (var k = 0; k < first; k++) null, for (var d = 1; d <= days; d++) _key(_y, _m, d)];
    bool blocked(String d) =>
        (widget.minValue != null && d.compareTo(widget.minValue!) < 0) ||
        (widget.maxValue != null && d.compareTo(widget.maxValue!) > 0) ||
        (widget.isDateUnavailable?.call(d) ?? false);

    return Padding(
      padding: EdgeInsets.fromLTRB(c.padding, 0, c.padding, c.padding),
      // 가로로만 가운데에 둔다. 세로까지 늘어나면 시트가 최대 높이로 커진다
      child: Center(
        heightFactor: 1,
        child: SizedBox(
          width: c.cell * 7,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              SizedBox(
                height: c.headerHeight,
                child: Row(
                  children: [
                    OtbonIconButton(
                      icon: const OtbonPathIcon(OtbonIcons.caretLeft),
                      accessibilityLabel: '이전 달',
                      isDisabled: widget.minValue != null && ym.compareTo(widget.minValue!.substring(0, 7)) <= 0,
                      onPress: () => _shift(-1),
                    ),
                    Expanded(
                      child: Semantics(
                        liveRegion: true,
                        child: Text('$_y년 $_m월', textAlign: TextAlign.center, style: c.titleType.copyWith(color: c.color.title)),
                      ),
                    ),
                    OtbonIconButton(
                      icon: const OtbonPathIcon(OtbonIcons.caretRight),
                      accessibilityLabel: '다음 달',
                      isDisabled: widget.maxValue != null && ym.compareTo(widget.maxValue!.substring(0, 7)) >= 0,
                      onPress: () => _shift(1),
                    ),
                  ],
                ),
              ),
              ExcludeSemantics(
                child: Row(
                  children: [
                    for (final w in _weekdays)
                      SizedBox(
                        width: c.cell,
                        height: c.weekdayHeight,
                        child: Center(child: Text(w, style: c.weekdayType.copyWith(color: c.color.weekday))),
                      ),
                  ],
                ),
              ),
              Wrap(
                children: [
                  for (final d in cells)
                    if (d == null)
                      SizedBox.square(dimension: c.cell)
                    else
                      () {
                        final day = int.parse(d.substring(8));
                        final sel = d == widget.value;
                        final off = blocked(d);
                        final isToday = d == today;
                        return Semantics(
                          button: true,
                          selected: sel,
                          enabled: !off,
                          label: '$_m월 $day일${isToday ? ', 오늘' : ''}${off ? ', 고를 수 없음' : ''}',
                          excludeSemantics: true,
                          child: OtbonPressable(
                            onPress: off ? null : () => widget.onSelect(d),
                            builder: (context, state) => SizedBox.square(
                              dimension: c.cell,
                              child: Center(
                                child: Container(
                                  width: c.day,
                                  height: c.day,
                                  alignment: Alignment.center,
                                  decoration: BoxDecoration(
                                    shape: BoxShape.circle,
                                    color: sel ? c.color.selectedBg : (off ? null : state.layer(context)),
                                    border: state.focusVisible ? Border.all(color: t.color.border.focus, width: t.focusRing.width) : null,
                                  ),
                                  child: Text(
                                    '$day',
                                    style: c.dayType.copyWith(
                                      color: sel ? c.color.selectedFg : (off ? c.color.dayOutside : (isToday ? c.color.today : c.color.day)),
                                      fontWeight: sel ? FontWeight.w600 : (isToday ? FontWeight.w700 : null),
                                      decoration: off ? TextDecoration.lineThrough : null,
                                      decorationColor: c.color.dayOutside,
                                      height: 1,
                                      fontFeatures: const [FontFeature.tabularFigures()],
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          ),
                        );
                      }(),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}
