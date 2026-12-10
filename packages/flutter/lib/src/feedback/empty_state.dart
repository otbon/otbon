import 'package:flutter/widgets.dart';

import '../theme.dart';

/// 보여 줄 내용이 없을 때. docs/specs/empty-state.md
class OtbonEmptyState extends StatelessWidget {
  const OtbonEmptyState({super.key, required this.title, this.description, this.icon, this.image, this.action});

  final String title;
  final String? description;

  /// 아이콘(회색, 토큰 크기). [image]가 있으면 무시
  final Widget? icon;

  /// 일러스트
  final Widget? image;

  /// 다음 행동 버튼 하나
  final Widget? action;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final e = t.emptyState;
    return Center(
      child: ConstrainedBox(
        constraints: BoxConstraints(maxWidth: e.maxWidth),
        child: Padding(
          padding: EdgeInsets.symmetric(vertical: e.paddingY, horizontal: t.space.lg),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              if (image != null)
                image!
              else if (icon != null)
                Padding(
                  padding: EdgeInsets.only(bottom: t.space.md),
                  child: ExcludeSemantics(
                    child: IconTheme.merge(
                      data: IconThemeData(size: e.icon, color: e.color.icon),
                      child: icon!,
                    ),
                  ),
                ),
              Semantics(
                header: true,
                child: Text(
                  title,
                  textAlign: TextAlign.center,
                  style: e.titleType.copyWith(color: e.color.title),
                ),
              ),
              if (description != null)
                Padding(
                  padding: EdgeInsets.only(top: e.gap),
                  child: Text(
                    description!,
                    textAlign: TextAlign.center,
                    style: e.bodyType.copyWith(color: e.color.body),
                  ),
                ),
              if (action != null)
                Padding(
                  padding: EdgeInsets.only(top: t.space.lg),
                  child: action,
                ),
            ],
          ),
        ),
      ),
    );
  }
}
