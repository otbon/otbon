import 'package:flutter/widgets.dart';

import '../theme.dart';

enum OtbonBadgeTone { neutral, accent, success, warning, danger, info }

enum _BadgeKind { label, count, dot }

/// 상태·분류·새 소식 수. 완전히 둥글고 굵게. docs/specs/badge.md
class OtbonBadge extends StatelessWidget {
  /// 연한 면 + 글자
  const OtbonBadge(String this.label, {super.key, this.tone = OtbonBadgeTone.neutral})
    : _kind = _BadgeKind.label,
      count = null,
      max = 99,
      isOutlined = false,
      accessibilityLabel = null;

  /// 빨간 숫자. 0이면 그리지 않는다. [max]를 넘으면 "99+"
  const OtbonBadge.count(int this.count, {super.key, this.max = 99, this.isOutlined = false, this.accessibilityLabel})
    : _kind = _BadgeKind.count,
      label = null,
      tone = OtbonBadgeTone.danger;

  /// 새 소식 점
  const OtbonBadge.dot({super.key, this.isOutlined = false, this.accessibilityLabel})
    : _kind = _BadgeKind.dot,
      label = null,
      count = null,
      max = 99,
      tone = OtbonBadgeTone.danger;

  final _BadgeKind _kind;
  final String? label;
  final int? count;
  final int max;
  final OtbonBadgeTone tone;

  /// 아이콘·Avatar 위에 붙일 때 바탕색 테두리
  final bool isOutlined;

  /// 숫자·점의 뜻("읽지 않은 알림 3개"). 없으면 숫자만 읽고 점은 읽지 않는다
  final String? accessibilityLabel;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final b = t.badge;
    final ring = isOutlined
        ? Border.all(width: t.borderWidth.v2, color: t.color.bg.surface, strokeAlign: BorderSide.strokeAlignOutside)
        : null;
    switch (_kind) {
      case _BadgeKind.dot:
        final dot = Container(
          width: b.dot,
          height: b.dot,
          decoration: BoxDecoration(color: b.count.bg, shape: BoxShape.circle, border: ring),
        );
        return accessibilityLabel == null ? ExcludeSemantics(child: dot) : Semantics(label: accessibilityLabel, child: dot);
      case _BadgeKind.count:
        if ((count ?? 0) <= 0) return const SizedBox.shrink();
        final text = count! > max ? '$max+' : '$count';
        return Semantics(
          label: accessibilityLabel ?? text,
          excludeSemantics: true,
          child: Container(
            constraints: BoxConstraints(minWidth: b.height),
            height: b.height,
            padding: EdgeInsets.symmetric(horizontal: text.length > 1 ? b.paddingX : 0),
            // 한 자리는 정원, 길어지면 가로로 늘어나는 알약(스펙)
            decoration: BoxDecoration(color: b.count.bg, borderRadius: BorderRadius.circular(t.radius.full), border: ring),
            child: Center(
              widthFactor: 1,
              child: Text(
                text,
                style: b.type.copyWith(fontWeight: b.count.fontWeight, color: b.count.fg),
              ),
            ),
          ),
        );
      case _BadgeKind.label:
        final (bg, fg) = switch (tone) {
          OtbonBadgeTone.neutral => (b.neutral.bg, b.neutral.fg),
          OtbonBadgeTone.accent => (b.accent.bg, b.accent.fg),
          OtbonBadgeTone.success => (t.color.bg.successSubtle, t.color.fg.success),
          OtbonBadgeTone.warning => (t.color.bg.warningSubtle, t.color.fg.warning),
          OtbonBadgeTone.danger => (t.color.bg.dangerSubtle, t.color.fg.danger),
          OtbonBadgeTone.info => (t.color.bg.infoSubtle, t.color.fg.info),
        };
        return Container(
          height: b.height,
          padding: EdgeInsets.symmetric(horizontal: b.paddingX),
          decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(b.radius)),
          child: Center(
            widthFactor: 1,
            child: Text(
              label!,
              maxLines: 1,
              style: b.type.copyWith(fontWeight: b.fontWeight, color: fg),
            ),
          ),
        );
    }
  }
}
