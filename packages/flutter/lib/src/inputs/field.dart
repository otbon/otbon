import 'package:flutter/widgets.dart';

import '../foundation/icons.dart';
import '../theme.dart';

/// 입력 라벨. 필수면 빨간 *(스크린리더는 "필수")
class OtbonFieldLabel extends StatelessWidget {
  const OtbonFieldLabel(this.label, {super.key, this.isRequired = false});

  final String label;
  final bool isRequired;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final l = t.input.label;
    return Padding(
      padding: EdgeInsets.only(bottom: l.gap),
      child: Semantics(
        label: isRequired ? '$label, 필수' : label,
        excludeSemantics: true,
        child: Text.rich(
          TextSpan(
            text: label,
            children: [
              if (isRequired)
                TextSpan(
                  text: ' *',
                  style: TextStyle(color: t.color.fg.danger),
                ),
            ],
          ),
          style: l.type.copyWith(color: l.fg),
        ),
      ),
    );
  }
}

/// 도움말·오류·글자 수. 오류가 있으면 도움말 대신 오류(아이콘 + 빨간 글자)
class OtbonFieldFooter extends StatelessWidget {
  const OtbonFieldFooter({super.key, this.description, this.errorMessage, this.isInvalid = false, this.count, this.maxCount});

  final String? description;
  final String? errorMessage;
  final bool isInvalid;
  final int? count;
  final int? maxCount;

  /// 보여 줄 것이 없으면 false
  static bool hasContent({String? description, String? errorMessage, bool isInvalid = false, int? maxCount}) =>
      (isInvalid && (errorMessage?.isNotEmpty ?? false)) || (description?.isNotEmpty ?? false) || maxCount != null;

  @override
  Widget build(BuildContext context) {
    if (!hasContent(description: description, errorMessage: errorMessage, isInvalid: isInvalid, maxCount: maxCount)) {
      return const SizedBox.shrink();
    }
    final t = OtbonTheme.of(context);
    final d = t.input.description;
    final type = d.type;
    final lineHeight = type.fontSize! * (type.height ?? 1);
    final showError = isInvalid && (errorMessage?.isNotEmpty ?? false);
    return Padding(
      padding: EdgeInsets.only(top: d.gap),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        spacing: t.space.sm,
        children: [
          Expanded(
            child: showError
                ? Semantics(
                    liveRegion: true,
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      spacing: t.space.xs,
                      children: [
                        Padding(
                          padding: EdgeInsets.only(top: (lineHeight - 14) / 2),
                          child: OtbonPathIcon(OtbonIcons.warning, size: 14, color: d.fgError),
                        ),
                        Expanded(
                          child: Text(errorMessage!, style: type.copyWith(color: d.fgError)),
                        ),
                      ],
                    ),
                  )
                : (description == null ? const SizedBox.shrink() : Text(description!, style: type.copyWith(color: d.fg))),
          ),
          if (maxCount != null)
            Semantics(
              label: '$maxCount자 중 $count자',
              excludeSemantics: true,
              child: Text('$count/$maxCount', style: type.copyWith(color: (count ?? 0) > maxCount! ? d.fgError : d.fg)),
            ),
        ],
      ),
    );
  }
}
