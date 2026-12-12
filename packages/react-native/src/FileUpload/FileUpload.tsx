import { Image, Text, View } from 'react-native';
import { IconButton } from '../IconButton/IconButton';
import { FileIcon, PlusIcon, WarningIcon, XIcon } from '../icons/internal';
import { ProgressBar } from '../ProgressBar/ProgressBar';
import { useOtbon } from '../theme';
import { Press } from '../utils/Press';

export interface FileUploadItem {
  id: string;
  name: string;
  size?: number;
  /** 미리보기 주소(file://, https://) */
  previewUrl?: string;
  status?: 'uploading' | 'done' | 'error';
  progress?: number;
  errorMessage?: string;
}

export interface FileUploadProps {
  label: string;
  variant?: 'image' | 'file';
  items: FileUploadItem[];
  /** 추가를 눌렀을 때. 앱이 사진·파일 고르기를 연다(expo-image-picker, expo-document-picker 등) */
  onAdd?: () => void;
  onRemove?: (id: string) => void;
  maxCount?: number;
  description?: string;
  isDisabled?: boolean;
}

export function formatBytes(n: number) {
  if (n < 1024) return `${n}B`;
  if (n < 1024 * 1024) return `${Math.round(n / 1024)}KB`;
  return `${(n / 1024 / 1024).toFixed(1).replace(/\.0$/, '')}MB`;
}

/** 사진·파일 첨부. 고르기는 앱이 하고, 올라간 상태를 받아 보여 준다. docs/specs/file-upload.md */
export function FileUpload({ label, variant = 'image', items, onAdd, onRemove, maxCount, description, isDisabled }: FileUploadProps) {
  const { t, text } = useOtbon();
  const f = t.fileUpload;
  const full = maxCount !== undefined && items.length >= maxCount;
  const disabled = isDisabled || full;
  const iconColor = disabled ? t.color.fg.disabled : f.color.icon;

  return (
    <View role="group" aria-label={label} style={{ gap: t.input.label.gap }}>
      <Text aria-hidden style={[text(t.input.label.type), { color: t.input.label.fg }]}>
        {label}
      </Text>
      {variant === 'image' ? (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: f.gap }}>
          <Press
            role="button"
            aria-label={maxCount !== undefined ? `사진 추가, ${maxCount}장 중 ${items.length}장` : '사진 추가'}
            aria-disabled={disabled || undefined}
            disabled={disabled}
            onPress={onAdd}
            style={({ pressed }) => ({ width: f.tile, height: f.tile, borderRadius: f.radius, borderWidth: 1, borderColor: f.color.border, alignItems: 'center', justifyContent: 'center', gap: t.space['2xs'], backgroundColor: pressed ? t.color.state.pressed : 'transparent' })}
          >
            <PlusIcon size={f.icon} color={iconColor} />
            {maxCount !== undefined && (
              <Text style={[text(f.countType), { color: disabled ? t.color.fg.disabled : f.color.count, fontVariant: ['tabular-nums'] }]}>
                <Text style={{ color: disabled ? t.color.fg.disabled : t.color.fg.default }}>{items.length}</Text>/{maxCount}
              </Text>
            )}
          </Press>
          {items.map((item) => (
            <View key={item.id} style={{ width: f.tile, height: f.tile, borderRadius: f.radius, borderWidth: 1, borderColor: item.status === 'error' ? f.color.error : f.color.border, overflow: 'hidden', backgroundColor: f.color.thumbBg }}>
              {item.previewUrl ? <Image source={{ uri: item.previewUrl }} alt={item.name} style={{ width: '100%', height: '100%' }} /> : <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}><FileIcon size={f.icon} color={f.color.icon} /></View>}
              {item.status === 'uploading' && (
                <View style={{ position: 'absolute', left: t.space.sm, right: t.space.sm, bottom: t.space.sm }}>
                  <ProgressBar label={`${item.name} 올리는 중`} isLabelHidden isValueHidden value={item.progress} size="sm" />
                </View>
              )}
              {item.status === 'error' && (
                <View accessible role="img" aria-label={item.errorMessage ?? '올리지 못했어요'} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: t.color.bg.overlay }}>
                  <WarningIcon size={f.icon} color={f.color.removeFg} />
                </View>
              )}
              {onRemove && (
                <Press
                  role="button"
                  aria-label={`${item.name} 지우기`}
                  hitSlop={t.space.sm}
                  onPress={() => onRemove(item.id)}
                  style={{ position: 'absolute', top: t.space.xs, right: t.space.xs, width: f.remove, height: f.remove, borderRadius: f.remove / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: f.color.removeBg }}
                >
                  <XIcon size={t.size.icon.sm} color={f.color.removeFg} />
                </Press>
              )}
            </View>
          ))}
        </View>
      ) : (
        <View style={{ gap: f.gap }}>
          {items.map((item) => (
            <View key={item.id} style={{ minHeight: f.rowHeight, flexDirection: 'row', alignItems: 'center', gap: t.space.md, paddingLeft: f.rowPaddingX, paddingRight: t.space.xs, paddingVertical: t.space.sm, borderWidth: 1, borderColor: item.status === 'error' ? f.color.error : f.color.border, borderRadius: f.radius }}>
              <View style={{ width: f.thumb, height: f.thumb, borderRadius: f.thumbRadius, overflow: 'hidden', backgroundColor: f.color.thumbBg, alignItems: 'center', justifyContent: 'center' }}>
                {item.previewUrl ? <Image source={{ uri: item.previewUrl }} style={{ width: '100%', height: '100%' }} /> : <FileIcon size={t.size.icon.md} color={f.color.icon} />}
              </View>
              <View style={{ flex: 1, gap: t.space['2xs'] }}>
                <Text numberOfLines={1} style={[text(f.nameType), { color: f.color.name }]}>
                  {item.name}
                </Text>
                {item.status === 'uploading' ? (
                  <ProgressBar label={`${item.name} 올리는 중`} isLabelHidden isValueHidden value={item.progress} size="sm" />
                ) : (
                  <Text style={[text(f.metaType), { color: item.status === 'error' ? t.color.fg.danger : f.color.meta }]}>
                    {item.status === 'error' ? (item.errorMessage ?? '올리지 못했어요') : item.size !== undefined ? formatBytes(item.size) : ''}
                  </Text>
                )}
              </View>
              {onRemove && <IconButton icon={<XIcon />} accessibilityLabel={`${item.name} 지우기`} size="sm" onPress={() => onRemove(item.id)} />}
            </View>
          ))}
          <Press
            role="button"
            aria-label="파일 추가"
            aria-disabled={disabled || undefined}
            disabled={disabled}
            onPress={onAdd}
            style={({ pressed }) => ({ minHeight: f.rowHeight, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: t.space.sm, borderWidth: 1, borderStyle: 'dashed', borderColor: t.color.border.strong, borderRadius: f.radius, backgroundColor: pressed ? t.color.state.pressed : 'transparent' })}
          >
            <PlusIcon size={t.size.icon.md} color={iconColor} />
            <Text style={[text(f.dropzoneType, String(t.fontWeight.semibold)), { color: disabled ? t.color.fg.disabled : t.color.fg.secondary }]}>파일 추가</Text>
          </Press>
        </View>
      )}
      {!!description && <Text style={[text(t.input.description.type), { color: t.input.description.fg }]}>{description}</Text>}
    </View>
  );
}
