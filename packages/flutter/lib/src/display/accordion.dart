import 'package:flutter/widgets.dart';

import '../foundation/icons.dart';
import '../foundation/pressable.dart';
import '../theme.dart';

class OtbonAccordionItem {
  const OtbonAccordionItem({required this.id, required this.title, required this.content, this.description, this.isDisabled = false});
  final String id;
  final String title;

  /// 제목 아래 작은 글자(날짜, 요약)
  final String? description;

  /// 글자면 Text로 감싼다
  final Object content;
  final bool isDisabled;
}

enum OtbonAccordionVariant { inline, separated }

/// 제목을 누르면 내용이 펼쳐지는 목록(자주 묻는 질문, 약관). docs/specs/accordion.md
class OtbonAccordion extends StatefulWidget {
  const OtbonAccordion({
    super.key,
    required this.items,
    this.allowsMultipleExpanded = false,
    this.expandedKeys,
    this.defaultExpandedKeys = const [],
    this.onExpandedChange,
    this.variant = OtbonAccordionVariant.inline,
  });

  final List<OtbonAccordionItem> items;
  final bool allowsMultipleExpanded;
  final List<String>? expandedKeys;
  final List<String> defaultExpandedKeys;
  final ValueChanged<List<String>>? onExpandedChange;
  final OtbonAccordionVariant variant;

  @override
  State<OtbonAccordion> createState() => _OtbonAccordionState();
}

class _OtbonAccordionState extends State<OtbonAccordion> {
  late List<String> _own = widget.defaultExpandedKeys;
  List<String> get _keys => widget.expandedKeys ?? _own;

  void _toggle(String id) {
    final open = _keys.contains(id);
    final next = open ? (_keys.where((k) => k != id).toList()) : (widget.allowsMultipleExpanded ? [..._keys, id] : [id]);
    if (widget.expandedKeys == null) setState(() => _own = next);
    widget.onExpandedChange?.call(next);
  }

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final a = t.accordion;
    final separated = widget.variant == OtbonAccordionVariant.separated;
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.stretch,
      spacing: separated ? a.separatedGap : 0,
      children: [
        for (var i = 0; i < widget.items.length; i++)
          DecoratedBox(
            decoration: separated
                ? BoxDecoration(border: Border.all(color: a.color.border), borderRadius: BorderRadius.circular(a.separatedRadius))
                : BoxDecoration(border: i > 0 ? Border(top: BorderSide(color: a.color.divider)) : null),
            child: ClipRRect(
              borderRadius: BorderRadius.circular(separated ? a.separatedRadius : 0),
              child: _Row(item: widget.items[i], isExpanded: _keys.contains(widget.items[i].id), onToggle: () => _toggle(widget.items[i].id)),
            ),
          ),
      ],
    );
  }
}

class _Row extends StatelessWidget {
  const _Row({required this.item, required this.isExpanded, required this.onToggle});
  final OtbonAccordionItem item;
  final bool isExpanded;
  final VoidCallback onToggle;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final a = t.accordion;
    final disabled = item.isDisabled;
    final reduce = MediaQuery.maybeDisableAnimationsOf(context) ?? false;
    final duration = reduce ? Duration.zero : a.duration;
    final content = item.content;
    return Column(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Semantics(
          button: true,
          header: true,
          expanded: isExpanded,
          enabled: !disabled,
          label: item.description == null ? item.title : '${item.title}, ${item.description}',
          onTap: disabled ? null : onToggle,
          child: ExcludeSemantics(
            child: OtbonPressable(
              onPress: disabled ? null : onToggle,
              builder: (context, state) => OtbonFocusRing(
                visible: state.focusVisible,
                radius: 0,
                child: Container(
                  color: disabled ? null : state.layer(context),
                  constraints: BoxConstraints(minHeight: t.size.touchMin),
                  padding: EdgeInsets.symmetric(horizontal: a.paddingX, vertical: a.paddingY),
                  child: Row(
                    spacing: a.gap,
                    children: [
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          spacing: t.space.v2xs,
                          children: [
                            Text(item.title, style: a.titleType.copyWith(color: disabled ? t.color.fg.disabled : a.color.title)),
                            if (item.description != null)
                              Text(item.description!, style: a.descriptionType.copyWith(color: disabled ? t.color.fg.disabled : a.color.description)),
                          ],
                        ),
                      ),
                      AnimatedRotation(
                        turns: isExpanded ? 0.5 : 0,
                        duration: duration,
                        curve: t.motion.easing.standard,
                        child: OtbonPathIcon(OtbonIcons.caretDown, size: a.icon, color: disabled ? t.color.fg.disabled : a.color.icon),
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),
        ),
        ClipRect(
          child: TweenAnimationBuilder<double>(
            tween: Tween(end: isExpanded ? 1 : 0),
            duration: duration,
            curve: t.motion.easing.standard,
            builder: (context, f, child) => Align(
              alignment: Alignment.topCenter,
              heightFactor: f,
              // 다 접히면 스크린리더도 건너뛴다
              child: f == 0 ? ExcludeSemantics(child: Offstage(child: child)) : child,
            ),
            child: Padding(
              padding: EdgeInsets.fromLTRB(a.paddingX, 0, a.paddingX, a.paddingY),
              child: content is Widget ? content : Text('$content', style: a.contentType.copyWith(color: a.color.content)),
            ),
          ),
        ),
      ],
    );
  }
}
