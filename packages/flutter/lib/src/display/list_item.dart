import 'package:flutter/widgets.dart';

import '../foundation/icons.dart';
import '../foundation/pressable.dart';
import '../theme.dart';

const _caretRight =
    'M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z';

/// 목록 한 줄. 누름 면은 줄 끝까지. docs/specs/list-item.md
class OtbonListItem extends StatelessWidget {
  const OtbonListItem({
    super.key,
    required this.title,
    this.description,
    this.start,
    this.end,
    this.endText,
    this.onPressed,
    this.hasChevron = false,
    this.isSelected = false,
    this.isDisabled = false,
    this.descriptionLines = 2,
  });

  final String title;
  final String? description;

  /// 아이콘(24)·Avatar(md)·썸네일(48)
  final Widget? start;

  /// 끝 요소 하나: Badge, Switch 대신 쓰는 값 등
  final Widget? end;

  /// 끝의 회색 값 글자("최신순", "3분 전")
  final String? endText;

  /// 있으면 누를 수 있는 줄
  final VoidCallback? onPressed;

  /// 다른 화면으로 이동하면 오른쪽 꺾쇠
  final bool hasChevron;
  final bool isSelected;
  final bool isDisabled;
  final int descriptionLines;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final li = t.listItem;
    Widget row(OtbonPressState? state) => Container(
      constraints: BoxConstraints(minHeight: li.minHeight),
      padding: EdgeInsets.symmetric(horizontal: li.paddingX, vertical: li.paddingY),
      color: Color.alphaBlend(state?.layer(context) ?? const Color(0x00000000), isSelected ? li.color.bgSelected : const Color(0x00000000)),
      foregroundDecoration: state?.focusVisible ?? false
          ? BoxDecoration(
              border: Border.all(width: t.focusRing.width, color: t.color.border.focus),
            )
          : null,
      child: Row(
        spacing: li.gap,
        children: [
          if (start != null)
            IconTheme.merge(
              data: IconThemeData(size: t.size.icon.lg, color: isDisabled ? t.color.fg.disabled : t.color.fg.secondary),
              child: start!,
            ),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisSize: MainAxisSize.min,
              spacing: t.space.v2xs,
              children: [
                Text(
                  title,
                  style: li.titleType.copyWith(
                    fontWeight: isSelected ? t.fontWeight.semibold : null,
                    color: isDisabled ? t.color.fg.disabled : li.color.title,
                  ),
                ),
                if (description != null)
                  Text(
                    description!,
                    maxLines: descriptionLines,
                    overflow: TextOverflow.ellipsis,
                    style: li.descriptionType.copyWith(color: isDisabled ? t.color.fg.disabled : li.color.description),
                  ),
              ],
            ),
          ),
          if (endText != null) Text(endText!, style: t.type.bodySm.copyWith(color: t.color.fg.tertiary)),
          ?end,
          if (hasChevron) OtbonPathIcon(_caretRight, size: t.size.icon.md, color: t.color.fg.tertiary),
        ],
      ),
    );
    if (onPressed == null) return Semantics(container: true, selected: isSelected ? true : null, child: row(null));
    return Semantics(
      container: true,
      button: !hasChevron,
      link: hasChevron,
      selected: isSelected ? true : null,
      enabled: !isDisabled,
      child: OtbonPressable(onPressed: isDisabled ? null : onPressed, builder: (context, state) => row(state)),
    );
  }
}
