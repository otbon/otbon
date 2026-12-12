import 'package:flutter/foundation.dart';
import 'package:flutter/semantics.dart';
import 'package:flutter/widgets.dart';

import '../actions/button.dart';
import '../actions/icon_button.dart';
import '../foundation/icons.dart';
import '../theme.dart';

enum OtbonBannerTone { neutral, info, success, warning, danger }

/// 화면 안에 놓이는 안내 상자. 잠깐 뜨는 알림은 Toast. docs/specs/banner.md
class OtbonBanner extends StatelessWidget {
  const OtbonBanner({
    super.key,
    required this.title,
    this.tone = OtbonBannerTone.neutral,
    this.description,
    this.icon,
    this.hasIcon = true,
    this.action,
    this.onClose,
    this.isLive = false,
  });

  final String title;
  final OtbonBannerTone tone;
  final String? description;

  /// 기본은 tone에 맞는 아이콘
  final Widget? icon;

  /// false면 아이콘 없음(웹·RN의 icon={false})
  final bool hasIcon;

  /// 오른쪽 행동 하나(OtbonTextButton)
  final Widget? action;
  final VoidCallback? onClose;

  /// 화면에 나중에 끼워 넣는 안내면 true: 스크린리더가 바로 읽는다
  final bool isLive;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final b = t.banner;
    final c = switch (tone) {
      OtbonBannerTone.neutral => b.color.neutral,
      OtbonBannerTone.info => b.color.info,
      OtbonBannerTone.success => b.color.success,
      OtbonBannerTone.warning => b.color.warning,
      OtbonBannerTone.danger => b.color.danger,
    };
    final path = switch (tone) {
      OtbonBannerTone.neutral || OtbonBannerTone.info => OtbonIcons.info,
      OtbonBannerTone.success => OtbonIcons.checkCircle,
      OtbonBannerTone.warning => OtbonIcons.warningTriangle,
      OtbonBannerTone.danger => OtbonIcons.warning,
    };
    final lh = b.titleType.fontSize! * (b.titleType.height ?? 1);
    final body = Container(
      padding: EdgeInsets.all(b.padding),
      decoration: BoxDecoration(color: c.bg, borderRadius: BorderRadius.circular(b.radius)),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        spacing: b.gap,
        children: [
          if (hasIcon)
            SizedBox(
              height: lh,
              child: Center(
                child: IconTheme.merge(
                  data: IconThemeData(size: b.icon, color: c.icon),
                  child: icon ?? OtbonPathIcon(path),
                ),
              ),
            ),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              spacing: t.space.v2xs,
              children: [
                Text(title, style: b.titleType.copyWith(color: b.color.title)),
                if (description != null) Text(description!, style: b.descriptionType.copyWith(color: b.color.description)),
              ],
            ),
          ),
          if (action != null) ConstrainedBox(constraints: BoxConstraints(minHeight: lh), child: Center(child: action)),
          if (onClose != null)
            Transform.translate(
              offset: Offset(t.space.xs, -t.space.xs),
              child: OtbonIconButton(
                icon: const OtbonPathIcon(OtbonIcons.x),
                accessibilityLabel: '닫기',
                size: OtbonButtonSize.sm,
                onPress: onClose,
              ),
            ),
        ],
      ),
    );
    if (!isLive) return body;
    return _Live(message: description == null ? title : '$title, $description', child: body);
  }
}

/// Android는 liveRegion이 읽는다. iOS는 나타날 때 알림으로 읽힌다(Toast와 같음)
class _Live extends StatefulWidget {
  const _Live({required this.message, required this.child});
  final String message;
  final Widget child;

  @override
  State<_Live> createState() => _LiveState();
}

class _LiveState extends State<_Live> {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!mounted || defaultTargetPlatform != TargetPlatform.iOS) return;
      SemanticsService.sendAnnouncement(View.of(context), widget.message, Directionality.of(context));
    });
  }

  @override
  Widget build(BuildContext context) => Semantics(container: true, liveRegion: true, child: widget.child);
}
