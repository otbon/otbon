import { createContext, useContext, type ReactNode } from 'react';
import { Text, View } from 'react-native';
import { FieldFooter, FieldLabel } from '../Field/Field';
import { useOtbon } from '../theme';
import { Press } from '../utils/Press';
import { useControllable } from '../utils/useControllable';

interface Ctx {
  value: string | null;
  select: (v: string) => void;
  isDisabled?: boolean;
  isInvalid?: boolean;
}
const RadioGroupContext = createContext<Ctx | null>(null);

export interface RadioGroupProps {
  label: string;
  children: ReactNode;
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string) => void;
  description?: ReactNode;
  errorMessage?: string;
  isInvalid?: boolean;
  isRequired?: boolean;
  isDisabled?: boolean;
  orientation?: 'vertical' | 'horizontal';
}

/** 하나만 고르는 묶음. docs/specs/radio.md */
export function RadioGroup({ label, children, value, defaultValue = null, onChange, description, errorMessage, isInvalid, isRequired, isDisabled, orientation = 'vertical' }: RadioGroupProps) {
  const { t } = useOtbon();
  const [v, setV] = useControllable<string | null>(value, defaultValue, onChange as (v: string | null) => void);
  const invalid = isInvalid || !!errorMessage;
  return (
    <View role="radiogroup" aria-label={label}>
      <FieldLabel isRequired={isRequired}>{label}</FieldLabel>
      <RadioGroupContext.Provider value={{ value: v, select: setV, isDisabled, isInvalid: invalid }}>
        <View style={{ flexDirection: orientation === 'horizontal' ? 'row' : 'column', flexWrap: 'wrap', columnGap: t.space.lg }}>{children}</View>
      </RadioGroupContext.Provider>
      <FieldFooter description={description} errorMessage={errorMessage} isInvalid={invalid} />
    </View>
  );
}

export interface RadioProps {
  value: string;
  children: string;
  description?: ReactNode;
  isDisabled?: boolean;
}

export function Radio({ value, children, description, isDisabled }: RadioProps) {
  const { t, text } = useOtbon();
  const g = useContext(RadioGroupContext);
  if (!g) throw new Error('[otbon] Radio는 RadioGroup 안에 둔다.');
  const checked = g.value === value;
  const disabled = isDisabled || g.isDisabled;
  const s = t.selection;
  return (
    <Press
      role="radio"
      aria-checked={checked}
      aria-disabled={disabled || undefined}
      disabled={disabled}
      onPress={() => g.select(value)}
      style={{ flexDirection: 'row', alignItems: 'flex-start', gap: s.gap, minHeight: t.size.touchMin, paddingVertical: (t.size.touchMin - s.labelType.lineHeight) / 2 }}
    >
      {({ pressed, focusVisible }) => (
        <>
          <View
            style={{
              width: s.box,
              height: s.box,
              marginTop: (s.labelType.lineHeight - s.box) / 2,
              borderRadius: s.box / 2,
              borderWidth: checked ? 0 : s.borderWidth,
              borderColor: g.isInvalid ? s.color.borderError : disabled ? s.color.disabled : s.color.border,
              backgroundColor: disabled ? s.color.bgDisabled : checked ? s.color.bgChecked : s.color.bg,
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            {pressed && !disabled && <View style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: t.color.state.pressed }} />}
            {checked && <View style={{ width: s.box * 0.4, height: s.box * 0.4, borderRadius: s.box, backgroundColor: disabled ? s.color.disabled : s.color.mark }} />}
            {focusVisible && <View style={{ position: 'absolute', top: -4, right: -4, bottom: -4, left: -4, borderRadius: s.box, borderWidth: t.focusRing.width, borderColor: t.color.border.focus }} />}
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
