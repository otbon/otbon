import 'package:flutter/widgets.dart';

import '../theme.dart';

class OtbonTimelineItem {
  const OtbonTimelineItem({required this.id, required this.title, this.description, this.time});
  final String id;
  final String title;
  final String? description;

  /// "12월 10일 오후 2:14"
  final String? time;
}

enum OtbonTimelineOrder { newest, oldest }

/// 시간 순서로 일어난 일의 기록(배송 조회, 처리 내역). 앞으로 남은 단계가 있으면 Stepper. docs/specs/timeline.md
class OtbonTimeline extends StatelessWidget {
  const OtbonTimeline({super.key, required this.items, this.order = OtbonTimelineOrder.newest, this.label});

  final List<OtbonTimelineItem> items;
  final OtbonTimelineOrder order;
  final String? label;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final tl = t.timeline;
    final latest = order == OtbonTimelineOrder.newest ? 0 : items.length - 1;
    final lh = tl.titleType.fontSize! * (tl.titleType.height ?? 1);
    return Semantics(
      container: true,
      label: label,
      explicitChildNodes: true,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          for (var i = 0; i < items.length; i++)
            () {
              final item = items[i];
              final isLatest = i == latest;
              final last = i == items.length - 1;
              final name = [item.title, if (isLatest) '최근', ?item.description, ?item.time].join(', ');
              return Semantics(
                container: true,
                label: name,
                child: ExcludeSemantics(
                  child: IntrinsicHeight(
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      spacing: tl.gap,
                      children: [
                        SizedBox(
                          width: tl.dot,
                          child: Padding(
                            padding: EdgeInsets.only(top: (lh - tl.dot) / 2),
                            child: Column(
                              children: [
                                Container(
                                  width: tl.dot,
                                  height: tl.dot,
                                  decoration: BoxDecoration(shape: BoxShape.circle, color: isLatest ? tl.color.dotActive : tl.color.dot),
                                ),
                                if (!last)
                                  Expanded(
                                    child: Padding(
                                      padding: EdgeInsets.only(top: t.space.xs),
                                      child: Container(width: tl.line, color: tl.color.line),
                                    ),
                                  ),
                              ],
                            ),
                          ),
                        ),
                        Expanded(
                          child: Padding(
                            padding: EdgeInsets.only(bottom: last ? 0 : tl.itemGap),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              spacing: t.space.v2xs,
                              children: [
                                Text(
                                  item.title,
                                  style: tl.titleType.copyWith(
                                    color: isLatest ? tl.color.title : tl.color.titlePast,
                                    fontWeight: isLatest ? FontWeight.w600 : null,
                                  ),
                                ),
                                if (item.description != null) Text(item.description!, style: tl.descriptionType.copyWith(color: tl.color.description)),
                                if (item.time != null)
                                  Text(
                                    item.time!,
                                    style: tl.timeType.copyWith(color: tl.color.time, fontFeatures: const [FontFeature.tabularFigures()]),
                                  ),
                              ],
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              );
            }(),
        ],
      ),
    );
  }
}
