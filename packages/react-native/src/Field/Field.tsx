import type { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { WarningIcon } from '../icons/internal';
import { useOtbon } from '../theme';

/** 입력 라벨. 필수면 빨간 *(스크린리더는 "필수") */
export function FieldLabel({ children, isRequired, isHidden, nativeID }: { children: string; isRequired?: boolean; isHidden?: boolean; nativeID?: string }) {
  const { t, text } = useOtbon();
  if (isHidden) return null;
  return (
    <Text nativeID={nativeID} style={[text(t.input.label.type), { color: t.input.label.fg, marginBottom: t.input.label.gap }]}>
      {children}
      {isRequired && (
        <Text style={{ color: t.color.fg.danger }} aria-label="필수">
          {' *'}
        </Text>
      )}
    </Text>
  );
}

/** 도움말·오류·글자 수. 오류가 있으면 도움말 대신 오류(아이콘 + 빨간 글자) */
export function FieldFooter({ description, errorMessage, isInvalid, count }: { description?: ReactNode; errorMessage?: string; isInvalid?: boolean; count?: { value: number; max: number } }) {
  const { t, text } = useOtbon();
  const showError = isInvalid && !!errorMessage;
  if (!showError && !description && !count) return null;
  const type = text(t.input.description.type);
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: t.space.sm, marginTop: t.input.description.gap }}>
      <View style={{ flex: 1, flexDirection: 'row', gap: t.space.xs }}>
        {showError ? (
          <>
            <View style={{ paddingTop: (t.input.description.type.lineHeight - 14) / 2 }}>
              <WarningIcon size={14} color={t.input.description.fgError} />
            </View>
            <Text role="alert" style={[type, { color: t.input.description.fgError, flex: 1 }]}>
              {errorMessage}
            </Text>
          </>
        ) : typeof description === 'string' ? (
          <Text style={[type, { color: t.input.description.fg, flex: 1 }]}>{description}</Text>
        ) : (
          description
        )}
      </View>
      {count && (
        <Text style={[type, { color: count.value > count.max ? t.input.description.fgError : t.input.description.fg }]} aria-label={`${count.max}자 중 ${count.value}자`}>
          {count.value}/{count.max}
        </Text>
      )}
    </View>
  );
}
