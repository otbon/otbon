import 'package:flutter/widgets.dart';

import '../foundation/icons.dart';
import '../foundation/pressable.dart';
import '../theme.dart';

enum OtbonTableAlign { start, center, end }

class OtbonTableColumn<T> {
  const OtbonTableColumn({
    required this.key,
    required this.label,
    required this.cell,
    this.align = OtbonTableAlign.start,
    this.width = 120,
    this.isSortable = false,
  });
  final String key;
  final String label;

  /// 칸 글자(또는 위젯을 쓰려면 cellBuilder)
  final String Function(T row) cell;
  final OtbonTableAlign align;

  /// 열 폭. 앱은 표가 가로로 밀린다
  final double width;
  final bool isSortable;
}

enum OtbonTableSelectionMode { none, multiple }

enum OtbonSortDirection { ascending, descending }

class OtbonTableSort {
  const OtbonTableSort(this.column, this.direction);
  final String column;
  final OtbonSortDirection direction;
}

/// 여러 줄·여러 열의 데이터 표. 앱은 가로로 밀어 본다. 좁은 화면에서는 ListItem이 먼저다. docs/specs/table.md
class OtbonTable<T> extends StatelessWidget {
  const OtbonTable({
    super.key,
    required this.label,
    required this.columns,
    required this.rows,
    required this.rowId,
    this.sort,
    this.onSortChange,
    this.selectionMode = OtbonTableSelectionMode.none,
    this.selectedKeys = const {},
    this.onSelectionChange,
    this.onRowAction,
    this.emptyState,
  });

  final String label;
  final List<OtbonTableColumn<T>> columns;
  final List<T> rows;
  final String Function(T row) rowId;
  final OtbonTableSort? sort;
  final ValueChanged<OtbonTableSort>? onSortChange;

  /// 줄 앞 체크박스(웹·RN의 selectionMode="multiple")
  /// multiple: 줄 앞 체크박스
  final OtbonTableSelectionMode selectionMode;

  bool get _multiple => selectionMode == OtbonTableSelectionMode.multiple;
  final Set<String> selectedKeys;
  final ValueChanged<Set<String>>? onSelectionChange;
  final ValueChanged<String>? onRowAction;
  final String? emptyState;

  @override
  Widget build(BuildContext context) => LayoutBuilder(builder: (context, box) => _build(context, box.maxWidth));

  Widget _build(BuildContext context, double maxWidth) {
    final t = OtbonTheme.of(context);
    final tb = t.table;
    final s = t.selection;
    final checkW = s.box + tb.paddingX * 2;
    // 표가 자리보다 좁으면 남는 폭을 첫 열에 준다(줄과 구분선이 끝까지 가도록). 테두리 2px는 뺀다
    final natural = columns.fold<double>(_multiple ? checkW : 0, (sum, c) => sum + c.width);
    final extra = maxWidth.isFinite ? (maxWidth - 2 - natural).clamp(0.0, double.infinity) : 0.0;
    double widthOf(OtbonTableColumn<T> c) => identical(c, columns.first) ? c.width + extra : c.width;
    final ids = rows.map(rowId).toList();
    final all = ids.isNotEmpty && ids.every(selectedKeys.contains);
    final some = !all && ids.any(selectedKeys.contains);

    Alignment align(OtbonTableAlign a) => switch (a) {
      OtbonTableAlign.start => Alignment.centerLeft,
      OtbonTableAlign.center => Alignment.center,
      OtbonTableAlign.end => Alignment.centerRight,
    };

    Widget box(bool on, bool partial, String name, VoidCallback onTap) => Semantics(
      checked: partial ? null : on,
      mixed: partial ? true : null,
      label: name,
      excludeSemantics: true,
      child: OtbonPressable(
        onPress: onTap,
        builder: (context, state) => SizedBox(
          width: checkW,
          child: Center(
            child: Container(
              width: s.box,
              height: s.box,
              decoration: BoxDecoration(
                color: on || partial ? s.color.bgChecked : s.color.bg,
                borderRadius: BorderRadius.circular(s.checkboxRadius),
                border: on || partial ? null : Border.all(color: s.color.border, width: s.borderWidth),
              ),
              child: on
                  ? OtbonPathIcon(OtbonIcons.check, size: s.box * 0.7, color: s.color.mark)
                  : partial
                  ? Center(
                      child: Container(width: s.box * 0.5, height: 2, color: s.color.mark),
                    )
                  : null,
            ),
          ),
        ),
      ),
    );

    final head = Container(
      constraints: BoxConstraints(minHeight: tb.headHeight),
      decoration: BoxDecoration(
        border: Border(bottom: BorderSide(color: tb.color.border)),
      ),
      child: Row(
        children: [
          if (_multiple) box(all, some, '모두 고르기', () => onSelectionChange?.call(all ? {} : ids.toSet())),
          for (final c in columns)
            () {
              final active = sort?.column == c.key ? sort!.direction : null;
              final labelRow = Row(
                mainAxisSize: MainAxisSize.min,
                textDirection: c.align == OtbonTableAlign.end ? TextDirection.rtl : null,
                spacing: t.space.v2xs,
                children: [
                  Text(
                    c.label,
                    style: tb.headType.copyWith(color: tb.color.head, fontWeight: FontWeight.w600),
                  ),
                  if (c.isSortable)
                    Opacity(
                      opacity: active == null ? 0.4 : 1,
                      child: OtbonPathIcon(
                        active == OtbonSortDirection.descending ? OtbonIcons.caretDown : OtbonIcons.caretUp,
                        size: tb.sortIcon,
                        color: tb.color.head,
                      ),
                    ),
                ],
              );
              final cell = Container(
                width: widthOf(c),
                padding: EdgeInsets.symmetric(horizontal: tb.paddingX, vertical: tb.headPaddingY),
                alignment: align(c.align),
                child: labelRow,
              );
              if (!c.isSortable) return Semantics(header: true, child: cell);
              final dirText = active == null ? '' : (active == OtbonSortDirection.ascending ? ', 오름차순' : ', 내림차순');
              return Semantics(
                header: true,
                button: true,
                label: '${c.label}$dirText',
                excludeSemantics: true,
                child: OtbonPressable(
                  onPress: () => onSortChange?.call(
                    OtbonTableSort(
                      c.key,
                      active == OtbonSortDirection.ascending ? OtbonSortDirection.descending : OtbonSortDirection.ascending,
                    ),
                  ),
                  builder: (context, state) => ColoredBox(color: state.layer(context), child: cell),
                ),
              );
            }(),
        ],
      ),
    );

    final body = <Widget>[];
    for (var i = 0; i < rows.length; i++) {
      final row = rows[i];
      final id = ids[i];
      final selected = selectedKeys.contains(id);
      final cells = Row(
        children: [
          if (_multiple)
            box(
              selected,
              false,
              '고르기',
              () => onSelectionChange?.call(selected ? (selectedKeys.toSet()..remove(id)) : {...selectedKeys, id}),
            ),
          for (final c in columns)
            Container(
              width: widthOf(c),
              padding: EdgeInsets.symmetric(horizontal: tb.paddingX, vertical: tb.cellPaddingY),
              alignment: align(c.align),
              child: Text(
                c.cell(row),
                textAlign: c.align == OtbonTableAlign.end ? TextAlign.right : null,
                style: tb.cellType.copyWith(
                  color: tb.color.cell,
                  fontFeatures: c.align == OtbonTableAlign.end ? const [FontFeature.tabularFigures()] : null,
                ),
              ),
            ),
        ],
      );
      final decorated = DecoratedBox(
        decoration: BoxDecoration(
          color: selected ? tb.color.rowSelected : null,
          border: i == 0 ? null : Border(top: BorderSide(color: tb.color.divider)),
        ),
        child: cells,
      );
      body.add(
        onRowAction == null
            ? decorated
            : OtbonPressable(
                onPress: () => onRowAction!(id),
                builder: (context, state) => ColoredBox(color: state.layer(context), child: decorated),
              ),
      );
    }

    return Semantics(
      container: true,
      label: label,
      explicitChildNodes: true,
      child: Container(
        decoration: BoxDecoration(
          color: tb.color.bg,
          borderRadius: BorderRadius.circular(tb.radius),
          border: Border.all(color: tb.color.border),
        ),
        clipBehavior: Clip.antiAlias,
        child: SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              head,
              ...body,
              if (rows.isEmpty && emptyState != null)
                Padding(
                  padding: EdgeInsets.all(t.space.v2xl),
                  child: Text(emptyState!, style: tb.cellType.copyWith(color: t.color.fg.tertiary)),
                ),
            ],
          ),
        ),
      ),
    );
  }
}
