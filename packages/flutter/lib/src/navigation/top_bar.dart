import 'package:flutter/widgets.dart';

import '../actions/button.dart';
import '../actions/icon_button.dart';
import '../foundation/icons.dart';
import '../theme.dart';

enum OtbonTopBarVariant {
  /// 제목 가운데
  base,

  /// 막대 아래 큰 제목
  large,

  /// 배경 없음(스크롤되면 배경이 생긴다)
  transparent,
}

enum OtbonTopBarStart { none, back, close }

/// 화면 맨 위의 막대. 기기 위쪽 안전 영역(상태 표시줄)을 포함한다. docs/specs/top-bar.md
///
/// 시작 쪽은 [start](뒤로·닫기 버튼) 또는 [leading](직접 넣는 위젯) 중 하나.
class OtbonTopBar extends StatelessWidget implements PreferredSizeWidget {
  const OtbonTopBar({
    super.key,
    this.title,
    this.variant = OtbonTopBarVariant.base,
    this.start = OtbonTopBarStart.none,
    this.onBack,
    this.backLabel = '뒤로 가기',
    this.leading,
    this.actions = const [],
    this.isScrolled = false,
    this.withSafeArea = true,
  });

  final String? title;
  final OtbonTopBarVariant variant;
  final OtbonTopBarStart start;

  /// 뒤로·닫기. 없으면 [Navigator.maybePop]
  final VoidCallback? onBack;
  final String backLabel;
  final Widget? leading;

  /// 끝 쪽 버튼들(보통 IconButton)
  final List<Widget> actions;

  /// 스크롤되었으면 아래 경계선
  final bool isScrolled;

  /// 라우터 머리글 안처럼 이미 안전 영역 아래면 false
  final bool withSafeArea;

  /// 기본 토큰 높이(안전 영역 제외). 정확한 높이는 테마를 따른다
  @override
  Size get preferredSize => const Size.fromHeight(56);

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final tb = t.topBar;
    final top = withSafeArea ? MediaQuery.paddingOf(context).top : 0.0;
    void back() => onBack != null ? onBack!() : Navigator.maybePop(context);
    final startNode = switch (start) {
      OtbonTopBarStart.back => OtbonIconButton(
        icon: const OtbonPathIcon(OtbonIcons.caretLeft),
        semanticLabel: backLabel,
        size: OtbonButtonSize.lg,
        onPress: back,
      ),
      OtbonTopBarStart.close => OtbonIconButton(
        icon: const OtbonPathIcon(OtbonIcons.x),
        semanticLabel: '닫기',
        size: OtbonButtonSize.lg,
        onPress: back,
      ),
      OtbonTopBarStart.none => leading,
    };
    final showBg = variant != OtbonTopBarVariant.transparent || isScrolled;
    final title = this.title;
    return Semantics(
      container: true,
      explicitChildNodes: true,
      child: DecoratedBox(
        decoration: BoxDecoration(
          color: showBg ? tb.color.bg : const Color(0x00000000),
          border: Border(
            bottom: BorderSide(width: t.borderWidth.v1, color: isScrolled ? tb.color.border : const Color(0x00000000)),
          ),
        ),
        child: Padding(
          padding: EdgeInsets.only(top: top),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              SizedBox(
                height: tb.height,
                child: Padding(
                  padding: EdgeInsets.symmetric(horizontal: tb.paddingX),
                  child: NavigationToolbar(
                    // 아이콘 버튼이 아닌 것(글자 버튼)은 막대 끝에서 조금 더 띄운다(RN과 같음)
                    leading: startNode == null || startNode is OtbonIconButton
                        ? startNode
                        : Padding(
                            padding: EdgeInsets.symmetric(horizontal: t.layout.margin.mobile - tb.paddingX),
                            child: startNode,
                          ),
                    middle: title != null && variant != OtbonTopBarVariant.large
                        ? Semantics(
                            header: true,
                            child: Text(
                              title,
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: tb.titleType.copyWith(color: tb.color.fg),
                            ),
                          )
                        : null,
                    trailing: actions.isEmpty
                        ? null
                        : Padding(
                            padding: EdgeInsets.only(
                              right: actions.every((a) => a is OtbonIconButton) ? 0 : t.layout.margin.mobile - tb.paddingX,
                            ),
                            child: Row(mainAxisSize: MainAxisSize.min, children: actions),
                          ),
                    middleSpacing: t.space.sm,
                  ),
                ),
              ),
              if (variant == OtbonTopBarVariant.large && title != null)
                Padding(
                  padding: EdgeInsets.fromLTRB(t.layout.margin.mobile, t.space.xs, t.layout.margin.mobile, t.space.sm),
                  child: Semantics(
                    header: true,
                    child: Text(title, style: tb.largeTitleType.copyWith(color: tb.color.fg)),
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }
}
