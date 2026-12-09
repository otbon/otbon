import { createContext, useContext, type ReactNode } from 'react';
import { Text, View } from 'react-native';
import { FieldFooter, FieldLabel } from '../Field/Field';
import { CheckIcon, MinusIcon } from '../icons/internal';
import { useOtbon } from '../theme';
import { Press } from '../utils/Press';
import { useControllable } from '../utils/useControllable';

interface GroupCtx {
  value: string[];
  toggle: (v: string) => void;
  isDisabled?: boolean;
  isInvalid?: boolean;
}
const CheckboxGroupContext = createContext<GroupCtx | null>(null);

export interface CheckboxProps {
  children: string;
  description?: ReactNode;
  isSelected?: boolean;
  defaultSelected?: boolean;
  onChange?: (isSelected: boolean) => void;
  /** 일부만 고름(전체 선택 상자) */
  isIndeterminate?: boolean;
  isInvalid?: boolean;
  isDisabled?: boolean;
  /** CheckboxGroup 안에서 */
  value?: string;
}

/** 켜고 끄는 상자 + 라벨. 줄 전체를 누를 수 있다. docs/specs/checkbox.md */
export function Checkbox({ children, description, isSelected, defaultSelected, onChange, isIndeterminate, isInvalid, isDisabled, value }: CheckboxProps) {
  const { t, text } = useOtbon();
  const group = useContext(CheckboxGroupContext);
  const [own, setOwn] = useControllable(isSelected, !!defaultSelected, onChange);
  const checked = group && value !== undefined ? group.value.includes(value) : own;
  const disabled = isDisabled || group?.isDisabled;
  const invalid = isInvalid || group?.isInvalid;
  const s = t.selection;
  const filled = checked || isIndeterminate;
  return (
    <Press
      role="checkbox"
      aria-checked={isIndeterminate ? 'mixed' : checked}
      aria-disabled={disabled || undefined}
      aria-invalid={invalid || undefined}
      disabled={disabled}
      onPress={() => (group && value !== undefined ? group.toggle(value) : setOwn(!own))}
      style={{ flexDirection: 'row', alignItems: 'flex-start', gap: s.gap, minHeight: t.size.touchMin, paddingVertical: (t.size.touchMin - s.labelType.lineHeight) / 2 }}
    >
      {({ pressed, focusVisible }) => (
        <>
          <View
            style={{
              width: s.box,
              height: s.box,
              marginTop: (s.labelType.lineHeight - s.box) / 2,
              borderRadius: s.checkboxRadius,
              borderWidth: filled ? 0 : s.borderWidth,
              borderColor: invalid ? s.color.borderError : disabled ? s.color.disabled : s.color.border,
              backgroundColor: disabled ? s.color.bgDisabled : filled ? s.color.bgChecked : s.color.bg,
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            {pressed && !disabled && <View style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: t.color.state.pressed }} />}
            {isIndeterminate ? <MinusIcon size={14} color={disabled ? s.color.disabled : s.color.mark} /> : checked ? <CheckIcon size={14} color={disabled ? s.color.disabled : s.color.mark} /> : null}
            {focusVisible && <View style={{ position: 'absolute', top: -4, right: -4, bottom: -4, left: -4, borderRadius: s.checkboxRadius + 4, borderWidth: t.focusRing.width, borderColor: t.color.border.focus }} />}
          </View>
          <View style={{ flexShrink: 1 }}>
            <Text style={[text(s.labelType), { color: disabled ? t.color.fg.disabled : t.color.fg.default }]}>{children}</Text>
            {typeof description === 'string' ? <Text style={[text(t.type.bodyXs), { color: t.color.fg.tertiary }]}>{description}</Text> : description}
          </View>
        </>
      )}
    </Press>
  );
}

export interface CheckboxGroupProps {
  label: string;
  children: ReactNode;
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  description?: ReactNode;
  errorMessage?: string;
  isInvalid?: boolean;
  isRequired?: boolean;
  isDisabled?: boolean;
  orientation?: 'vertical' | 'horizontal';
}

/** 여러 개를 고르는 Checkbox 묶음 */
export function CheckboxGroup({ label, children, value, defaultValue = [], onChange, description, errorMessage, isInvalid, isRequired, isDisabled, orientation = 'vertical' }: CheckboxGroupProps) {
  const { t } = useOtbon();
  const [v, setV] = useControllable(value, defaultValue, onChange);
  const invalid = isInvalid || !!errorMessage;
  return (
    <View role="group" aria-label={label}>
      <FieldLabel isRequired={isRequired}>{label}</FieldLabel>
      <CheckboxGroupContext.Provider value={{ value: v, toggle: (x) => setV(v.includes(x) ? v.filter((y) => y !== x) : [...v, x]), isDisabled, isInvalid: invalid }}>
        <View style={{ flexDirection: orientation === 'horizontal' ? 'row' : 'column', flexWrap: 'wrap', columnGap: t.space.lg }}>{children}</View>
      </CheckboxGroupContext.Provider>
      <FieldFooter description={description} errorMessage={errorMessage} isInvalid={invalid} />
    </View>
  );
}
