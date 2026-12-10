import 'package:flutter/rendering.dart' show OverflowBoxFit;
import 'package:flutter/widgets.dart';

import '../foundation/icons.dart';
import '../foundation/pressable.dart';
import '../foundation/touch_target.dart';
import '../theme.dart';

enum OtbonTagSelectionMode { none, single, multiple }

class _TagGroupScope extends InheritedWidget {
  const _TagGroupScope({required this.mode, required this.selected, required this.toggle, required this.onRemove, required super.child});

  final OtbonTagSelectionMode mode;
  final Set<Object> selected;
  final ValueChanged<Object> toggle;
  final ValueChanged<Object>? onRemove;

  @override
  bool updateShouldNotify(_TagGroupScope old) => true;
}

/// 칩 묶음: 필터·입력값·해시태그. docs/specs/tag.md
///
/// 기본은 가로 스크롤(모바일 필터 줄). 줄바꿈하려면 [isWrapping].
class OtbonTagGroup extends StatelessWidget {
  const OtbonTagGroup({
    super.key,
    required this.label,
    required this.children,
    this.isLabelVisible = false,
    this.selectionMode = OtbonTagSelectionMode.none,
    this.selectedKeys = const {},
    this.onSelectionChange,
    this.onRemove,
    this.isWrapping = false,
    this.disallowEmptySelection = false,
  });

  final String label;
  final List<OtbonTag> children;
  final bool isLabelVisible;
  final OtbonTagSelectionMode selectionMode;
  final Set<Object> selectedKeys;
  final ValueChanged<Set<Object>>? onSelectionChange;

  /// 있으면 칩마다 ✕(입력값 칩)
  final ValueChanged<Object>? onRemove;
  final bool isWrapping;
  final bool disallowEmptySelection;

  void _toggle(Object k) {
    if (selectionMode == OtbonTagSelectionMode.none || onSelectionChange == null) return;
    final next = selectionMode == OtbonTagSelectionMode.single ? <Object>{} : {...selectedKeys};
    if (selectedKeys.contains(k)) {
      if (disallowEmptySelection && selectedKeys.length == 1) return;
      next.remove(k);
    } else {
      next.add(k);
    }
    onSelectionChange!(next);
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final margin = t.layout.margin.mobile;
    final scope = _TagGroupScope(
      mode: selectionMode,
      selected: selectedKeys,
      toggle: _toggle,
      onRemove: onRemove,
      child: isWrapping
          ? Wrap(spacing: t.space.sm, runSpacing: t.space.sm, children: children)
          : SingleChildScrollView(
              scrollDirection: Axis.horizontal,
              // 처음·끝 칩은 화면 여백에 맞는다
              padding: EdgeInsets.symmetric(horizontal: margin),
              child: Row(spacing: t.space.sm, children: children),
            ),
    );
    return Semantics(
      container: true,
      explicitChildNodes: true,
      label: label,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          if (isLabelVisible)
            Padding(
              padding: EdgeInsets.only(bottom: t.input.label.gap),
              child: ExcludeSemantics(
                child: Text(label, style: t.input.label.type.copyWith(color: t.input.label.fg)),
              ),
            ),
          if (isWrapping)
            scope
          else
            // 화면 여백만큼 양옆으로 넓혀서 칩이 화면 끝까지 스크롤된다(RN의 음수 여백)
            LayoutBuilder(
              builder: (context, c) => OverflowBox(
                fit: OverflowBoxFit.deferToChild,
                minWidth: c.maxWidth + margin * 2,
                maxWidth: c.maxWidth + margin * 2,
                child: scope,
              ),
            ),
        ],
      ),
    );
  }
}

/// [OtbonTagGroup] 안의 칩 하나
class OtbonTag extends StatelessWidget {
  const OtbonTag({super.key, required this.id, required this.label, this.icon, this.isDisabled = false, this.onPress});

  final Object id;
  final String label;
  final Widget? icon;
  final bool isDisabled;

  /// 고르지 않는 묶음에서 누르면(해시태그 → 목록)
  final VoidCallback? onPress;

  @override
  Widget build(BuildContext context) {
    final g = context.dependOnInheritedWidgetOfExactType<_TagGroupScope>();
    assert(g != null, '[otbon] OtbonTag는 OtbonTagGroup 안에 둡니다.');
    final t = OtbonTheme.of(context);
    final tg = t.tag;
    final selectable = g!.mode != OtbonTagSelectionMode.none;
    final on = g.selected.contains(id);
    final fg = isDisabled ? tg.color.fgDisabled : (on ? tg.color.fgSelected : tg.color.fg);
    final enabled = !isDisabled && (selectable || onPress != null);
    final remove = g.onRemove;
    return OtbonTouchTarget(
      minSize: Size(0, t.size.touchMin),
      child: Semantics(
        container: true,
        button: !selectable && onPress != null,
        checked: selectable && g.mode == OtbonTagSelectionMode.multiple ? on : null,
        selected: selectable && g.mode == OtbonTagSelectionMode.single ? on : null,
        inMutuallyExclusiveGroup: g.mode == OtbonTagSelectionMode.single ? true : null,
        enabled: isDisabled ? false : null,
        label: label,
        // ✕ 버튼은 따로 읽혀야 하므로 글자·아이콘만 숨긴다
        child: OtbonPressable(
          pressScale: true,
          onPress: enabled ? () => selectable ? g.toggle(id) : onPress!() : null,
          builder: (context, state) => OtbonFocusRing(
            visible: state.focusVisible,
            radius: tg.radius,
            child: Container(
              height: tg.height,
              padding: EdgeInsetsDirectional.only(start: tg.paddingX, end: remove != null ? tg.paddingX / 2 : tg.paddingX),
              decoration: BoxDecoration(
                color: Color.alphaBlend(state.layer(context), on ? tg.color.bgSelected : tg.color.bg),
                borderRadius: BorderRadius.circular(tg.radius),
              ),
              child: IconTheme.merge(
                data: IconThemeData(size: tg.icon, color: fg),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  spacing: tg.gap,
                  children: [
                    if (icon != null) ExcludeSemantics(child: icon!),
                    ExcludeSemantics(
                      child: Text(label, maxLines: 1, style: tg.type.copyWith(color: fg)),
                    ),
                    if (remove != null)
                      Semantics(
                        container: true,
                        button: true,
                        label: '$label 삭제',
                        child: OtbonTouchTarget(
                          minSize: Size.square(t.size.touchMin),
                          child: OtbonPressable(
                            excludeChildSemantics: true,
                            onPress: isDisabled ? null : () => remove(id),
                            builder: (context, _) => Padding(
                              padding: const EdgeInsets.all(2),
                              child: OtbonPathIcon(OtbonIcons.x, size: tg.icon, color: fg),
                            ),
                          ),
                        ),
                      ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }
}
