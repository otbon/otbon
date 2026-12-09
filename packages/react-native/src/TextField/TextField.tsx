import { useId, useState, type ReactNode } from 'react';
import { Pressable, TextInput, View, type KeyboardTypeOptions, type TextInputProps } from 'react-native';
import { FieldFooter, FieldLabel } from '../Field/Field';
import { EyeIcon, EyeSlashIcon, XIcon } from '../icons/internal';
import { useOtbon } from '../theme';
import { withIcon } from '../utils/icon';
import { useControllable } from '../utils/useControllable';

export interface TextFieldProps {
  label: string;
  isLabelHidden?: boolean;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  description?: ReactNode;
  errorMessage?: string;
  isInvalid?: boolean;
  isRequired?: boolean;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  /** 값이 있으면 지우기 ✕ */
  isClearable?: boolean;
  /** search: 테두리 없는 회색 면 */
  variant?: 'outline' | 'search';
  type?: 'text' | 'email' | 'password' | 'tel' | 'number' | 'url' | 'search';
  size?: 'md' | 'lg';
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  maxLength?: number;
  autoComplete?: TextInputProps['autoComplete'];
  autoFocus?: boolean;
  onBlur?: () => void;
  onFocus?: () => void;
  onSubmit?: () => void;
}

const KEYBOARD: Record<NonNullable<TextFieldProps['type']>, KeyboardTypeOptions> = {
  text: 'default',
  email: 'email-address',
  password: 'default',
  tel: 'phone-pad',
  number: 'numeric',
  url: 'url',
  search: 'default',
};

/** 한 줄 입력. docs/specs/text-field.md */
export function TextField(props: TextFieldProps) {
  const { label, isLabelHidden, placeholder, description, errorMessage, isRequired, isDisabled, isReadOnly, isClearable, variant = 'outline', type = 'text', size = 'lg', iconStart, iconEnd, maxLength, autoComplete, autoFocus, onBlur, onFocus, onSubmit } = props;
  const { t, text } = useOtbon();
  const [value, setValue] = useControllable(props.value, props.defaultValue ?? '', props.onChange);
  const [focused, setFocused] = useState(false);
  const [reveal, setReveal] = useState(false);
  const labelId = useId();
  const invalid = props.isInvalid || !!errorMessage;
  const i = t.input;
  const search = variant === 'search';
  const height = i.size[size].height;
  const padX = size === 'lg' ? i.size.lg.paddingX : i.paddingX;
  // 포커스·오류는 안쪽 2px 테두리(웹과 같음). 두께가 바뀌어도 글자가 움직이지 않게 여백을 줄인다
  const borderW = focused || invalid ? 2 : search ? 0 : 1;
  const borderColor = isDisabled ? i.disabled.border : invalid ? i.default.borderError : focused ? i.default.borderFocus : i.default.border;
  const fg = isDisabled ? i.disabled.fg : i.default.fg;
  return (
    <View>
      <FieldLabel isRequired={isRequired} isHidden={isLabelHidden} nativeID={labelId}>
        {label}
      </FieldLabel>
      <View
        style={{
          height,
          flexDirection: 'row',
          alignItems: 'center',
          gap: t.space.sm,
          paddingHorizontal: padX - borderW,
          borderWidth: borderW,
          borderColor,
          borderRadius: search ? i.search.radius : i.size[size].radius,
          backgroundColor: isDisabled ? i.disabled.bg : search && !focused ? i.search.bg : search ? i.search.bgFocus : i.default.bg,
        }}
      >
        {withIcon(iconStart, i.icon, t.color.fg.tertiary)}
        <TextInput
          aria-label={isLabelHidden ? label : undefined}
          aria-labelledby={isLabelHidden ? undefined : labelId}
          aria-invalid={invalid || undefined}
          aria-required={isRequired || undefined}
          aria-disabled={isDisabled || undefined}
          editable={!isDisabled && !isReadOnly}
          value={value}
          onChangeText={setValue}
          placeholder={placeholder}
          placeholderTextColor={i.default.placeholder}
          secureTextEntry={type === 'password' && !reveal}
          keyboardType={KEYBOARD[type]}
          autoCapitalize={type === 'text' || type === 'search' ? 'sentences' : 'none'}
          autoComplete={autoComplete}
          autoFocus={autoFocus}
          returnKeyType={type === 'search' ? 'search' : 'done'}
          onSubmitEditing={onSubmit}
          onFocus={() => {
            setFocused(true);
            onFocus?.();
          }}
          onBlur={() => {
            setFocused(false);
            onBlur?.();
          }}
          // iOS 한 줄 TextInput에 lineHeight를 주면 글자가 아래로 내려간다. 한 줄 입력은 글자 크기만 주고 세로 가운데에 둔다
          style={[{ ...text(i.valueType), lineHeight: undefined }, { flex: 1, color: fg, paddingVertical: 0, height: '100%', textAlignVertical: 'center' }]}
        />
        {isClearable && !!value && !isDisabled && !isReadOnly && (
          <Pressable role="button" aria-label="지우기" hitSlop={12} onPress={() => setValue('')}>
            <XIcon size={18} color={t.color.fg.tertiary} />
          </Pressable>
        )}
        {type === 'password' && (
          <Pressable role="button" aria-label={reveal ? '비밀번호 숨기기' : '비밀번호 보기'} hitSlop={12} onPress={() => setReveal(!reveal)}>
            {reveal ? <EyeSlashIcon size={i.icon} color={t.color.fg.tertiary} /> : <EyeIcon size={i.icon} color={t.color.fg.tertiary} />}
          </Pressable>
        )}
        {withIcon(iconEnd, i.icon, t.color.fg.tertiary)}
      </View>
      <FieldFooter description={description} errorMessage={errorMessage} isInvalid={invalid} count={maxLength ? { value: value.length, max: maxLength } : undefined} />
    </View>
  );
}
