import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:flutter/widgets.dart';

import '../theme.dart';

/// 옷본 입력칸 안쪽의 글자 편집 영역. Material TextField 없이 widgets 계층의 [EditableText]로 만든다(ADR-0014).
///
/// 누르기·두 번 누르기·길게 누르기 선택, 선택 손잡이, 복사·붙여넣기 메뉴(iOS는 시스템 메뉴)를 갖춘다.
class OtbonEditable extends StatefulWidget {
  const OtbonEditable({
    super.key,
    required this.controller,
    required this.focusNode,
    required this.style,
    this.accessibilityLabel,
    this.placeholder,
    this.placeholderColor,
    this.obscureText = false,
    this.readOnly = false,
    this.enabled = true,
    this.autofocus = false,
    this.keyboardType,
    this.textInputAction,
    this.textCapitalization = TextCapitalization.none,
    this.autocorrect = true,
    this.minLines,
    this.maxLines = 1,
    this.autofillHints,
    this.inputFormatters,
    this.isCursorHidden = false,
    this.onChange,
    this.onSubmit,
  });

  final TextEditingController controller;
  final FocusNode focusNode;
  final TextStyle style;

  /// 스크린리더가 읽을 입력칸 이름(보이는 라벨과 같게)
  final String? accessibilityLabel;
  final String? placeholder;
  final Color? placeholderColor;
  final bool obscureText;
  final bool readOnly;
  final bool enabled;
  final bool autofocus;
  final TextInputType? keyboardType;
  final TextInputAction? textInputAction;
  final TextCapitalization textCapitalization;
  final bool autocorrect;
  final int? minLines;
  final int? maxLines;
  final Iterable<String>? autofillHints;
  final List<TextInputFormatter>? inputFormatters;

  /// 커서·선택 영역을 그리지 않는다(OtpField처럼 글자를 따로 그릴 때)
  final bool isCursorHidden;
  final ValueChanged<String>? onChange;
  final ValueChanged<String>? onSubmit;

  @override
  State<OtbonEditable> createState() => _OtbonEditableState();
}

class _OtbonEditableState extends State<OtbonEditable> implements TextSelectionGestureDetectorBuilderDelegate {
  @override
  final GlobalKey<EditableTextState> editableTextKey = GlobalKey<EditableTextState>();

  @override
  bool get forcePressEnabled => defaultTargetPlatform == TargetPlatform.iOS;

  @override
  bool get selectionEnabled => widget.enabled;

  late final TextSelectionGestureDetectorBuilder _gestures = TextSelectionGestureDetectorBuilder(delegate: this);

  @override
  void initState() {
    super.initState();
    widget.controller.addListener(_onText);
  }

  @override
  void didUpdateWidget(OtbonEditable old) {
    super.didUpdateWidget(old);
    if (old.controller != widget.controller) {
      old.controller.removeListener(_onText);
      widget.controller.addListener(_onText);
    }
  }

  @override
  void dispose() {
    widget.controller.removeListener(_onText);
    super.dispose();
  }

  // 자리표시 글자를 보이고 숨기려고 다시 그린다
  void _onText() => setState(() {});

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final accent = t.input.base.borderFocus;
    final ios = switch (defaultTargetPlatform) {
      TargetPlatform.iOS || TargetPlatform.macOS => true,
      _ => false,
    };
    final editable = EditableText(
      key: editableTextKey,
      controller: widget.controller,
      focusNode: widget.focusNode,
      style: widget.style,
      strutStyle: StrutStyle.fromTextStyle(widget.style, forceStrutHeight: true),
      cursorColor: widget.isCursorHidden ? const Color(0x00000000) : accent,
      backgroundCursorColor: t.color.fg.disabled,
      selectionColor: widget.isCursorHidden ? const Color(0x00000000) : accent.withValues(alpha: 0.24),
      cursorWidth: 2,
      cursorRadius: const Radius.circular(1),
      cursorOpacityAnimates: ios,
      paintCursorAboveText: ios,
      cursorOffset: ios ? const Offset(-1, 0) : null,
      selectionControls: widget.enabled ? otbonTextSelectionControls : null,
      contextMenuBuilder: (context, state) => SystemContextMenu.isSupportedByField(state)
          ? SystemContextMenu.editableText(editableTextState: state)
          : OtbonTextContextMenu(anchors: state.contextMenuAnchors, items: state.contextMenuButtonItems),
      rendererIgnoresPointer: true,
      readOnly: widget.readOnly || !widget.enabled,
      obscureText: widget.obscureText,
      obscuringCharacter: '•',
      autofocus: widget.autofocus,
      keyboardType: widget.keyboardType,
      textInputAction: widget.textInputAction,
      textCapitalization: widget.textCapitalization,
      autocorrect: widget.autocorrect,
      enableSuggestions: !widget.obscureText,
      minLines: widget.minLines,
      maxLines: widget.maxLines,
      autofillHints: widget.autofillHints,
      inputFormatters: widget.inputFormatters,
      keyboardAppearance: OtbonTheme.brightnessOf(context),
      scrollPadding: EdgeInsets.all(t.space.lg),
      onChanged: widget.onChange,
      onSubmitted: widget.onSubmit,
    );
    final placeholder = widget.placeholder;
    return Semantics(
      label: widget.accessibilityLabel,
      hint: placeholder,
      enabled: widget.enabled,
      child: _gestures.buildGestureDetector(
        behavior: HitTestBehavior.translucent,
        child: Stack(
          alignment: widget.maxLines == 1 ? AlignmentDirectional.centerStart : AlignmentDirectional.topStart,
          children: [
            if (placeholder != null && widget.controller.text.isEmpty)
              ExcludeSemantics(
                child: Text(
                  placeholder,
                  maxLines: widget.maxLines,
                  overflow: TextOverflow.ellipsis,
                  style: widget.style.copyWith(color: widget.placeholderColor),
                ),
              ),
            editable,
          ],
        ),
      ),
    );
  }
}

/// 선택 손잡이. iOS처럼 막대 + 동그라미, 커서 손잡이는 Android에서만 보인다.
class _OtbonSelectionControls extends TextSelectionControls with TextSelectionHandleControls {
  static const double _r = 6;

  @override
  Size getHandleSize(double textLineHeight) => Size(_r * 2, textLineHeight + _r * 2);

  @override
  Offset getHandleAnchor(TextSelectionHandleType type, double textLineHeight) => switch (type) {
    TextSelectionHandleType.left => Offset(_r, textLineHeight + _r * 2),
    TextSelectionHandleType.right => Offset(_r, textLineHeight),
    TextSelectionHandleType.collapsed => const Offset(_r, 0),
  };

  @override
  Widget buildHandle(BuildContext context, TextSelectionHandleType type, double textLineHeight, [VoidCallback? onTap]) {
    final ios = defaultTargetPlatform == TargetPlatform.iOS;
    if (type == TextSelectionHandleType.collapsed && ios) return const SizedBox.shrink();
    final color = OtbonTheme.of(context).input.base.borderFocus;
    return GestureDetector(
      onTap: onTap,
      behavior: HitTestBehavior.translucent,
      child: CustomPaint(size: getHandleSize(textLineHeight), painter: _HandlePainter(type, textLineHeight, color)),
    );
  }
}

class _HandlePainter extends CustomPainter {
  _HandlePainter(this.type, this.lineHeight, this.color);

  final TextSelectionHandleType type;
  final double lineHeight;
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    const r = _OtbonSelectionControls._r;
    final p = Paint()..color = color;
    switch (type) {
      case TextSelectionHandleType.left:
        canvas.drawCircle(const Offset(r, r), r, p);
        canvas.drawRect(Rect.fromLTWH(r - 1, r * 2, 2, lineHeight), p);
      case TextSelectionHandleType.right:
        canvas.drawRect(Rect.fromLTWH(r - 1, 0, 2, lineHeight), p);
        canvas.drawCircle(Offset(r, lineHeight + r), r, p);
      case TextSelectionHandleType.collapsed:
        canvas.drawCircle(const Offset(r, r + 2), r, p);
    }
  }

  @override
  bool shouldRepaint(_HandlePainter old) => old.type != type || old.lineHeight != lineHeight || old.color != color;
}

/// 옷본 입력칸의 선택 손잡이
final TextSelectionControls otbonTextSelectionControls = _OtbonSelectionControls();

/// 복사·붙여넣기 메뉴. 시스템 메뉴를 못 쓰는 곳(Android·웹·데스크톱·읽기 전용)에서 선택 영역 위에 뜬다.
class OtbonTextContextMenu extends StatelessWidget {
  const OtbonTextContextMenu({super.key, required this.anchors, required this.items});

  final TextSelectionToolbarAnchors anchors;
  final List<ContextMenuButtonItem> items;

  static String labelOf(ContextMenuButtonItem item) =>
      item.label ??
      switch (item.type) {
        ContextMenuButtonType.cut => '잘라내기',
        ContextMenuButtonType.copy => '복사',
        ContextMenuButtonType.paste => '붙여넣기',
        ContextMenuButtonType.selectAll => '전체 선택',
        ContextMenuButtonType.delete => '삭제',
        ContextMenuButtonType.lookUp => '찾아보기',
        ContextMenuButtonType.searchWeb => '웹 검색',
        ContextMenuButtonType.share => '공유',
        ContextMenuButtonType.liveTextInput => '텍스트 인식',
        ContextMenuButtonType.custom => '',
      };

  @override
  Widget build(BuildContext context) {
    if (items.isEmpty) return const SizedBox.shrink();
    final t = OtbonTheme.of(context);
    final tip = t.tooltip;
    const gap = 8.0;
    final padding = MediaQuery.paddingOf(context);
    final above = anchors.primaryAnchor - const Offset(0, gap);
    final below = (anchors.secondaryAnchor ?? anchors.primaryAnchor) + const Offset(0, gap);
    return Padding(
      padding: EdgeInsets.fromLTRB(gap, padding.top + gap, gap, gap),
      child: CustomSingleChildLayout(
        delegate: TextSelectionToolbarLayoutDelegate(
          anchorAbove: above - Offset(gap, padding.top + gap),
          anchorBelow: below - Offset(gap, padding.top + gap),
        ),
        child: TextFieldTapRegion(
          child: DecoratedBox(
            decoration: BoxDecoration(color: tip.color.bg, borderRadius: BorderRadius.circular(tip.radius), boxShadow: t.menu.elevation),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                for (final item in items)
                  Semantics(
                    button: true,
                    label: labelOf(item),
                    excludeSemantics: true,
                    child: GestureDetector(
                      behavior: HitTestBehavior.opaque,
                      onTap: item.onPressed,
                      child: Padding(
                        padding: EdgeInsets.symmetric(horizontal: tip.paddingX, vertical: tip.paddingY + 4),
                        child: Text(labelOf(item), style: tip.type.copyWith(color: tip.color.fg)),
                      ),
                    ),
                  ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
