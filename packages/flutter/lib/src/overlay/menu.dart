import 'package:flutter/widgets.dart';

import '../foundation/icons.dart';
import '../foundation/pressable.dart';
import '../theme.dart';
import 'bottom_sheet.dart';

/// [OtbonMenu]의 항목: [OtbonMenuItem] 또는 [OtbonMenuSection]
sealed class OtbonMenuEntry {
  const OtbonMenuEntry();
}

class OtbonMenuItem extends OtbonMenuEntry {
  const OtbonMenuItem({required this.id, required this.label, this.icon, this.end, this.isDanger = false, this.isDisabled = false});

  final String id;
  final String label;
  final Widget? icon;

  /// 끝의 회색 글자(단축키·현재 값)
  final String? end;
  final bool isDanger;
  final bool isDisabled;
}

/// 선으로 나뉜 항목 묶음
class OtbonMenuSection extends OtbonMenuEntry {
  const OtbonMenuSection({required this.id, required this.items, this.title});

  final String id;
  final String? title;
  final List<OtbonMenuItem> items;
}

enum OtbonMenuSelectionMode { none, single, multiple }

/// 행동 목록을 연다. 앱에서는 늘 BottomSheet로 연다. docs/specs/menu.md
///
/// none·single은 고르면 닫히고, multiple은 열린 채로 고른다.
Future<void> showOtbonMenu({
  required BuildContext context,
  required String label,
  required List<OtbonMenuEntry> items,
  String? title,
  ValueChanged<String>? onAction,
  OtbonMenuSelectionMode selectionMode = OtbonMenuSelectionMode.none,
  Set<String> selectedKeys = const {},
  ValueChanged<Set<String>>? onSelectionChange,
}) {
  return showOtbonBottomSheet<void>(
    context: context,
    title: title,
    accessibilityLabel: label,
    edgeToEdge: true,
    builder: (context) => _MenuList(
      items: items,
      onAction: onAction,
      selectionMode: selectionMode,
      selectedKeys: selectedKeys,
      onSelectionChange: onSelectionChange,
    ),
  );
}

/// 여는 버튼과 메뉴를 묶은 위젯. [builder]가 받은 `open`을 버튼의 onPress에 넣는다.
///
/// ```dart
/// OtbonMenu(
///   label: '더보기',
///   items: const [OtbonMenuItem(id: 'edit', label: '수정'), OtbonMenuItem(id: 'delete', label: '삭제', isDanger: true)],
///   onAction: handle,
///   builder: (context, open) => OtbonIconButton(icon: ..., accessibilityLabel: '더보기', onPress: open),
/// )
/// ```
class OtbonMenu extends StatelessWidget {
  const OtbonMenu({
    super.key,
    required this.label,
    required this.items,
    required this.builder,
    this.title,
    this.onAction,
    this.selectionMode = OtbonMenuSelectionMode.none,
    this.selectedKeys = const {},
    this.onSelectionChange,
  });

  final String label;
  final List<OtbonMenuEntry> items;
  final Widget Function(BuildContext context, VoidCallback open) builder;
  final String? title;
  final ValueChanged<String>? onAction;
  final OtbonMenuSelectionMode selectionMode;
  final Set<String> selectedKeys;
  final ValueChanged<Set<String>>? onSelectionChange;

  @override
  Widget build(BuildContext context) => builder(
    context,
    () => showOtbonMenu(
      context: context,
      label: label,
      title: title,
      items: items,
      onAction: onAction,
      selectionMode: selectionMode,
      selectedKeys: selectedKeys,
      onSelectionChange: onSelectionChange,
    ),
  );
}

class _MenuList extends StatefulWidget {
  const _MenuList({
    required this.items,
    required this.onAction,
    required this.selectionMode,
    required this.selectedKeys,
    required this.onSelectionChange,
  });

  final List<OtbonMenuEntry> items;
  final ValueChanged<String>? onAction;
  final OtbonMenuSelectionMode selectionMode;
  final Set<String> selectedKeys;
  final ValueChanged<Set<String>>? onSelectionChange;

  @override
  State<_MenuList> createState() => _MenuListState();
}

class _MenuListState extends State<_MenuList> {
  // 여러 개 고르기는 시트가 열린 채로 바뀌므로 여기서 들고 있는다
  late Set<String> _selected = {...widget.selectedKeys};

  void _press(OtbonMenuItem it) {
    final mode = widget.selectionMode;
    if (mode != OtbonMenuSelectionMode.none) {
      final next = mode == OtbonMenuSelectionMode.single ? <String>{} : {..._selected};
      if (_selected.contains(it.id) && mode == OtbonMenuSelectionMode.multiple) {
        next.remove(it.id);
      } else {
        next.add(it.id);
      }
      setState(() => _selected = next);
      widget.onSelectionChange?.call(next);
    }
    widget.onAction?.call(it.id);
    if (mode != OtbonMenuSelectionMode.multiple) Navigator.of(context).pop();
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final m = t.menu;
    final px = t.bottomSheet.paddingX;
    final mode = widget.selectionMode;

    Widget row(OtbonMenuItem it) {
      final on = _selected.contains(it.id);
      final fg = it.isDisabled ? m.color.itemFgDisabled : (it.isDanger ? m.color.itemFgDanger : m.color.itemFg);
      return Semantics(
        container: true,
        button: mode == OtbonMenuSelectionMode.none,
        checked: mode == OtbonMenuSelectionMode.multiple ? on : null,
        selected: mode == OtbonMenuSelectionMode.single ? on : null,
        inMutuallyExclusiveGroup: mode == OtbonMenuSelectionMode.single ? true : null,
        enabled: !it.isDisabled,
        label: it.end == null ? it.label : '${it.label}, ${it.end}',
        child: OtbonPressable(
          excludeChildSemantics: true,
          onPress: it.isDisabled ? null : () => _press(it),
          builder: (context, state) => Container(
            constraints: BoxConstraints(minHeight: m.itemHeight),
            padding: EdgeInsets.symmetric(horizontal: px),
            color: state.layer(context),
            child: IconTheme.merge(
              data: IconThemeData(size: m.icon, color: fg),
              child: Row(
                spacing: m.itemGap,
                children: [
                  ?it.icon,
                  Expanded(
                    child: Text(it.label, style: m.itemType.copyWith(color: fg)),
                  ),
                  if (it.end != null) Text(it.end!, style: m.sectionType.copyWith(color: t.color.fg.tertiary)),
                  if (on) OtbonPathIcon(OtbonIcons.check, size: m.icon, color: m.color.itemCheck),
                ],
              ),
            ),
          ),
        ),
      );
    }

    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        for (final (i, e) in widget.items.indexed)
          switch (e) {
            OtbonMenuItem() => row(e),
            OtbonMenuSection() => Container(
              margin: EdgeInsets.only(top: i > 0 ? m.paddingY : 0),
              padding: EdgeInsets.only(top: i > 0 ? m.paddingY : 0),
              decoration: i > 0
                  ? BoxDecoration(
                      border: Border(
                        top: BorderSide(width: t.borderWidth.v1, color: t.color.border.subtle),
                      ),
                    )
                  : null,
              child: Semantics(
                container: true,
                explicitChildNodes: true,
                label: e.title,
                child: Column(
                  mainAxisSize: MainAxisSize.min,
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    if (e.title != null)
                      Padding(
                        padding: EdgeInsets.symmetric(horizontal: px, vertical: t.space.xs),
                        child: ExcludeSemantics(
                          child: Text(e.title!, style: m.sectionType.copyWith(color: m.color.section)),
                        ),
                      ),
                    for (final it in e.items) row(it),
                  ],
                ),
              ),
            ),
          },
      ],
    );
  }
}
