import { useId, useState, type ReactNode } from 'react';
import { TextInput, View } from 'react-native';
import { FieldFooter, FieldLabel } from '../Field/Field';
import { useOtbon } from '../theme';
import { useControllable } from '../utils/useControllable';

export interface TextAreaProps {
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
  /** 넘어도 입력은 받고 글자 수를 빨갛게(웹과 같음) */
  maxLength?: number;
  minRows?: number;
  maxRows?: number;
  onBlur?: () => void;
  onFocus?: () => void;
}

/** 여러 줄 입력. 내용만큼 늘어난다. docs/specs/text-area.md */
export function TextArea(props: TextAreaProps) {
  const { label, isLabelHidden, placeholder, description, errorMessage, isRequired, isDisabled, isReadOnly, maxLength, minRows, maxRows = 8, onBlur, onFocus } = props;
  const { t, text } = useOtbon();
  const [value, setValue] = useControllable(props.value, props.defaultValue ?? '', props.onChange);
  const [focused, setFocused] = useState(false);
  const labelId = useId();
  const i = t.input;
  const over = maxLength !== undefined && value.length > maxLength;
  const invalid = props.isInvalid || !!errorMessage || over;
  const borderW = focused || invalid ? 2 : 1;
  const lh = i.valueType.lineHeight;
  const minH = minRows ? minRows * lh + i.textarea.paddingY * 2 : i.textarea.minHeight;
  return (
    <View>
      <FieldLabel isRequired={isRequired} isHidden={isLabelHidden} nativeID={labelId}>
        {label}
      </FieldLabel>
      <TextInput
        multiline
        textAlignVertical="top"
        aria-label={isLabelHidden ? label : undefined}
        aria-labelledby={isLabelHidden ? undefined : labelId}
        aria-invalid={invalid || undefined}
        editable={!isDisabled && !isReadOnly}
        value={value}
        onChangeText={setValue}
        placeholder={placeholder}
        placeholderTextColor={i.default.placeholder}
        onFocus={() => {
          setFocused(true);
          onFocus?.();
        }}
        onBlur={() => {
          setFocused(false);
          onBlur?.();
        }}
        style={[
          text(i.valueType),
          {
            minHeight: minH,
            maxHeight: maxRows * lh + i.textarea.paddingY * 2,
            paddingHorizontal: i.size.lg.paddingX - borderW,
            paddingVertical: i.textarea.paddingY - borderW,
            borderWidth: borderW,
            borderRadius: i.size.lg.radius,
            borderColor: isDisabled ? i.disabled.border : invalid ? i.default.borderError : focused ? i.default.borderFocus : i.default.border,
            backgroundColor: isDisabled ? i.disabled.bg : i.default.bg,
            color: isDisabled ? i.disabled.fg : i.default.fg,
          },
        ]}
      />
      <FieldFooter description={description} errorMessage={errorMessage} isInvalid={invalid} count={maxLength ? { value: value.length, max: maxLength } : undefined} />
    </View>
  );
}
