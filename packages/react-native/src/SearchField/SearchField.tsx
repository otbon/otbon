import { useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { MagnifyingGlassIcon, XIcon } from '../icons/internal';
import { TextButton } from '../TextButton/TextButton';
import { useOtbon } from '../theme';
import { useControllable } from '../utils/useControllable';

export interface SearchFieldProps {
  /** 스크린리더가 읽는 이름 */
  label?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** 키보드의 '검색' */
  onSubmit?: (value: string) => void;
  onClear?: () => void;
  /** 있으면 포커스 중이거나 값이 있을 때 오른쪽에 '취소' */
  onCancel?: () => void;
  cancelLabel?: string;
  placeholder?: string;
  isDisabled?: boolean;
  autoFocus?: boolean;
}

/** 검색어 입력. 돋보기, 지우기, 선택으로 취소. docs/specs/search-field.md */
export function SearchField({ label = '검색', value, defaultValue, onChange, onSubmit, onClear, onCancel, cancelLabel = '취소', placeholder = '검색어를 입력하세요', isDisabled, autoFocus }: SearchFieldProps) {
  const { t, text } = useOtbon();
  const [v, setV] = useControllable(value, defaultValue ?? '', onChange);
  const [focused, setFocused] = useState(false);
  const s = t.searchField;
  const i = t.input;
  const borderW = focused ? 2 : 0;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: t.space.md }}>
      <View
        style={{
          flex: 1,
          height: s.height,
          flexDirection: 'row',
          alignItems: 'center',
          gap: s.gap,
          paddingLeft: s.paddingX - borderW,
          paddingRight: (v ? t.space.xs : s.paddingX) - borderW,
          borderRadius: s.radius,
          borderWidth: borderW,
          borderColor: i.default.borderFocus,
          backgroundColor: isDisabled ? i.disabled.bg : s.bg,
        }}
      >
        <MagnifyingGlassIcon size={s.icon} color={s.iconColor} />
        <TextInput
          role="searchbox"
          aria-label={label}
          aria-disabled={isDisabled || undefined}
          editable={!isDisabled}
          value={v}
          onChangeText={setV}
          placeholder={placeholder}
          placeholderTextColor={i.default.placeholder}
          returnKeyType="search"
          enterKeyHint="search"
          autoCapitalize="none"
          autoCorrect={false}
          autoFocus={autoFocus}
          onSubmitEditing={() => onSubmit?.(v)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          // 한 줄 입력은 lineHeight 없이 세로 가운데(TextField와 같은 이유)
          style={[{ ...text(s.valueType), lineHeight: undefined }, { flex: 1, color: isDisabled ? i.disabled.fg : i.default.fg, paddingVertical: 0, height: '100%' }]}
        />
        {!!v && !isDisabled && (
          <Pressable
            role="button"
            aria-label="지우기"
            hitSlop={6}
            onPress={() => {
              setV('');
              onClear?.();
            }}
            style={({ pressed }) => ({ width: t.size.control.sm, height: t.size.control.sm, borderRadius: t.size.control.sm / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: pressed ? t.color.state.pressed : 'transparent' })}
          >
            <XIcon size={t.size.icon.sm} color={s.iconColor} />
          </Pressable>
        )}
      </View>
      {!!onCancel && (focused || !!v) && (
        <TextButton variant="neutral" onPress={onCancel}>
          {cancelLabel}
        </TextButton>
      )}
    </View>
  );
}
