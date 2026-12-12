import 'package:flutter/widgets.dart';

import '../actions/button.dart';
import '../actions/icon_button.dart';
import '../feedback/progress_bar.dart';
import '../foundation/icons.dart';
import '../foundation/pressable.dart';
import '../foundation/touch_target.dart';
import '../theme.dart';

enum OtbonFileUploadStatus { uploading, done, error }

enum OtbonFileUploadVariant { image, file }

class OtbonFileUploadItem {
  const OtbonFileUploadItem({
    required this.id,
    required this.name,
    this.size,
    this.preview,
    this.status = OtbonFileUploadStatus.done,
    this.progress,
    this.errorMessage,
  });
  final String id;
  final String name;

  /// 바이트
  final int? size;

  /// 미리보기(Image.file, Image.network 등의 ImageProvider)
  final ImageProvider? preview;
  final OtbonFileUploadStatus status;

  /// 0~100
  final double? progress;
  final String? errorMessage;
}

/// 1,234,567 → "1.2MB"
String otbonFormatBytes(int n) {
  if (n < 1024) return '${n}B';
  if (n < 1024 * 1024) return '${(n / 1024).round()}KB';
  final mb = (n / 1024 / 1024).toStringAsFixed(1);
  return '${mb.endsWith('.0') ? mb.substring(0, mb.length - 2) : mb}MB';
}

/// 사진·파일 첨부. 고르기는 앱이 하고(image_picker, file_picker 등), 올라간 상태를 받아 보여 준다. docs/specs/file-upload.md
class OtbonFileUpload extends StatelessWidget {
  const OtbonFileUpload({
    super.key,
    required this.label,
    required this.items,
    this.variant = OtbonFileUploadVariant.image,
    this.onAdd,
    this.onRemove,
    this.maxCount,
    this.description,
    this.isDisabled = false,
  });

  final String label;
  final List<OtbonFileUploadItem> items;
  final OtbonFileUploadVariant variant;
  final VoidCallback? onAdd;
  final ValueChanged<String>? onRemove;
  final int? maxCount;
  final String? description;
  final bool isDisabled;

  @override
  Widget build(BuildContext context) {
    final t = OtbonTheme.of(context);
    final f = t.fileUpload;
    final full = maxCount != null && items.length >= maxCount!;
    final disabled = isDisabled || full;
    final iconColor = disabled ? t.color.fg.disabled : f.color.icon;
    final radius = BorderRadius.circular(f.radius);

    Widget addTile() => Semantics(
      button: true,
      enabled: !disabled,
      label: maxCount != null ? '사진 추가, $maxCount장 중 ${items.length}장' : '사진 추가',
      excludeSemantics: true,
      child: OtbonPressable(
        onPress: disabled ? null : onAdd,
        builder: (context, state) => Container(
          width: f.tile,
          height: f.tile,
          decoration: BoxDecoration(
            borderRadius: radius,
            border: Border.all(color: f.color.border),
            color: disabled ? null : state.layer(context),
          ),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            spacing: t.space.v2xs,
            children: [
              OtbonPathIcon(OtbonIcons.plus, size: f.icon, color: iconColor),
              if (maxCount != null)
                Text.rich(
                  TextSpan(
                    children: [
                      TextSpan(
                        text: '${items.length}',
                        style: TextStyle(color: disabled ? t.color.fg.disabled : t.color.fg.base),
                      ),
                      TextSpan(text: '/$maxCount'),
                    ],
                  ),
                  style: f.countType.copyWith(
                    color: disabled ? t.color.fg.disabled : f.color.count,
                    fontFeatures: const [FontFeature.tabularFigures()],
                  ),
                ),
            ],
          ),
        ),
      ),
    );

    Widget imageTile(OtbonFileUploadItem item) => Container(
      width: f.tile,
      height: f.tile,
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(color: f.color.thumbBg, borderRadius: radius),
      // 테두리는 사진·오류 덮개 위에 그린다. 아래에 두면 모서리에서 덮개에 가려 끊겨 보인다
      foregroundDecoration: BoxDecoration(
        borderRadius: radius,
        border: Border.all(color: item.status == OtbonFileUploadStatus.error ? f.color.error : f.color.border),
      ),
      child: Stack(
        fit: StackFit.expand,
        children: [
          if (item.preview != null)
            Semantics(
              label: item.name,
              image: true,
              child: Image(image: item.preview!, fit: BoxFit.cover),
            )
          else if (item.status != OtbonFileUploadStatus.error)
            Center(
              child: OtbonPathIcon(OtbonIcons.file, size: f.icon, color: f.color.icon),
            ),
          if (item.status == OtbonFileUploadStatus.uploading)
            Positioned(
              left: t.space.sm,
              right: t.space.sm,
              bottom: t.space.sm,
              child: OtbonProgressBar(
                label: '${item.name} 올리는 중',
                isLabelHidden: true,
                isValueHidden: true,
                value: item.progress,
                size: OtbonProgressBarSize.sm,
              ),
            ),
          if (item.status == OtbonFileUploadStatus.error)
            Semantics(
              label: item.errorMessage ?? '올리지 못했어요',
              child: ColoredBox(
                color: t.color.bg.overlay,
                child: Center(
                  child: OtbonPathIcon(OtbonIcons.warning, size: f.icon, color: f.color.removeFg),
                ),
              ),
            ),
          if (onRemove != null)
            Positioned(
              top: t.space.xs,
              right: t.space.xs,
              child: Semantics(
                button: true,
                label: '${item.name} 지우기',
                excludeSemantics: true,
                child: OtbonTouchTarget(
                  minSize: Size.square(f.remove + t.space.sm * 2),
                  child: OtbonPressable(
                    onPress: () => onRemove!(item.id),
                    builder: (context, state) => Container(
                      width: f.remove,
                      height: f.remove,
                      decoration: BoxDecoration(shape: BoxShape.circle, color: f.color.removeBg),
                      child: OtbonPathIcon(OtbonIcons.x, size: t.size.icon.sm, color: f.color.removeFg),
                    ),
                  ),
                ),
              ),
            ),
        ],
      ),
    );

    Widget fileRow(OtbonFileUploadItem item) => Container(
      constraints: BoxConstraints(minHeight: f.rowHeight),
      padding: EdgeInsets.fromLTRB(f.rowPaddingX, t.space.sm, t.space.xs, t.space.sm),
      decoration: BoxDecoration(
        borderRadius: radius,
        border: Border.all(color: item.status == OtbonFileUploadStatus.error ? f.color.error : f.color.border),
      ),
      child: Row(
        spacing: t.space.md,
        children: [
          Container(
            width: f.thumb,
            height: f.thumb,
            clipBehavior: Clip.antiAlias,
            decoration: BoxDecoration(color: f.color.thumbBg, borderRadius: BorderRadius.circular(f.thumbRadius)),
            child: item.preview != null
                ? Image(image: item.preview!, fit: BoxFit.cover)
                : Center(
                    child: OtbonPathIcon(OtbonIcons.file, size: t.size.icon.md, color: f.color.icon),
                  ),
          ),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              spacing: t.space.v2xs,
              children: [
                Text(
                  item.name,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: f.nameType.copyWith(color: f.color.name),
                ),
                if (item.status == OtbonFileUploadStatus.uploading)
                  OtbonProgressBar(
                    label: '${item.name} 올리는 중',
                    isLabelHidden: true,
                    isValueHidden: true,
                    value: item.progress,
                    size: OtbonProgressBarSize.sm,
                  )
                else
                  Text(
                    item.status == OtbonFileUploadStatus.error
                        ? (item.errorMessage ?? '올리지 못했어요')
                        : (item.size == null ? '' : otbonFormatBytes(item.size!)),
                    style: f.metaType.copyWith(color: item.status == OtbonFileUploadStatus.error ? t.color.fg.danger : f.color.meta),
                  ),
              ],
            ),
          ),
          if (onRemove != null)
            OtbonIconButton(
              icon: const OtbonPathIcon(OtbonIcons.x),
              accessibilityLabel: '${item.name} 지우기',
              size: OtbonButtonSize.sm,
              onPress: () => onRemove!(item.id),
            ),
        ],
      ),
    );

    Widget addRow() => Semantics(
      button: true,
      enabled: !disabled,
      label: '파일 추가',
      excludeSemantics: true,
      child: OtbonPressable(
        onPress: disabled ? null : onAdd,
        builder: (context, state) => Container(
          constraints: BoxConstraints(minHeight: f.rowHeight),
          decoration: BoxDecoration(
            borderRadius: radius,
            border: Border.all(color: t.color.border.strong),
            color: disabled ? null : state.layer(context),
          ),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.center,
            spacing: t.space.sm,
            children: [
              OtbonPathIcon(OtbonIcons.plus, size: t.size.icon.md, color: iconColor),
              Text(
                '파일 추가',
                style: f.dropzoneType.copyWith(color: disabled ? t.color.fg.disabled : t.color.fg.secondary, fontWeight: FontWeight.w600),
              ),
            ],
          ),
        ),
      ),
    );

    return Semantics(
      container: true,
      label: label,
      explicitChildNodes: true,
      child: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        spacing: t.input.label.gap,
        children: [
          ExcludeSemantics(
            child: Text(label, style: t.input.label.type.copyWith(color: t.input.label.fg)),
          ),
          if (variant == OtbonFileUploadVariant.image)
            Wrap(spacing: f.gap, runSpacing: f.gap, children: [addTile(), for (final item in items) imageTile(item)])
          else
            Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              spacing: f.gap,
              children: [for (final item in items) fileRow(item), addRow()],
            ),
          if (description != null) Text(description!, style: t.input.description.type.copyWith(color: t.input.description.fg)),
        ],
      ),
    );
  }
}
