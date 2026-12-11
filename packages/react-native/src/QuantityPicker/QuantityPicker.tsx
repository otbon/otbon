import { useState, type ReactNode } from 'react';
import { Text, View } from 'react-native';
import { FieldFooter, FieldLabel } from '../Field/Field';
import { MinusRegularIcon, PlusIcon } from '../icons/internal';
import { useOtbon } from '../theme';
import { Press } from '../utils/Press';

export interface QuantityPickerProps {
  /** 무엇의 수량인지("아메리카노 수량", "인원"). 숨겨도 스크린리더는 읽는다 */
  label: string;
  isLabelHidden?: boolean;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** 토스 NumericSpinner와 같은 기본값 0~999 */
  minValue?: number;
  maxValue?: number;
  step?: number;
  size?: 'sm' | 'md' | 'lg';
  description?: ReactNode;
  errorMessage?: string;
  isInvalid?: boolean;
  isDisabled?: boolean;
  /** 줄이기·늘리기 버튼 이름(기본 "줄이기", "늘리기"). 뒤에 label이 붙어 "줄이기 아메리카노 수량"으로 읽힌다 */
  decrementLabel?: string;
  incrementLabel?: string;
}

/** 수량을 −/+로 정하는 입력(주문 수량, 인원, 박 수). 바뀐 숫자는 스크린리더가 바로 읽는다. docs/specs/quantity-picker.md */
export function QuantityPicker({
  label,
  isLabelHidden,
  value,
  defaultValue = 0,
  onChange,
  minValue = 0,
  maxValue = 999,
  step = 1,
  size = 'md',
  description,
  errorMessage,
  isInvalid,
  isDisabled,
  decrementLabel = '줄이기',
  incrementLabel = '늘리기',
}: QuantityPickerProps) {
  const { t, text } = useOtbon();
  const q = t.quantityPicker;
  const s = q.size[size];
  const [inner, setInner] = useState(defaultValue);
  const current = value ?? inner;
  const invalid = isInvalid || !!errorMessage;
  const set = (next: number) => {
    const v = Math.min(maxValue, Math.max(minValue, next));
    if (v === current) return;
    if (value === undefined) setInner(v);
    onChange?.(v);
  };
  const button = (kind: 'dec' | 'inc') => {
    const off = isDisabled || (kind === 'dec' ? current <= minValue : current >= maxValue);
    const Icon = kind === 'dec' ? MinusRegularIcon : PlusIcon;
    return (
      <Press
        role="button"
        aria-label={`${kind === 'dec' ? decrementLabel : incrementLabel} ${label}`}
        aria-disabled={off || undefined}
        disabled={off}
        onPress={() => set(current + (kind === 'dec' ? -step : step))}
        style={({ pressed }) => ({
          width: s.height - 2,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: pressed && !off ? t.color.state.pressed : 'transparent',
        })}
      >
        <Icon size={s.icon} color={off ? q.color.disabled : q.color.icon} />
      </Press>
    );
  };
  return (
    <View style={{ alignSelf: 'flex-start' }}>
      <FieldLabel isHidden={isLabelHidden}>{label}</FieldLabel>
      <View
        style={{
          flexDirection: 'row',
          height: s.height,
          borderWidth: invalid ? 2 : 1,
          borderColor: invalid ? q.color.borderInvalid : q.color.border,
          borderRadius: s.radius,
          backgroundColor: q.color.bg,
          overflow: 'hidden',
        }}
      >
        {button('dec')}
        <View style={{ minWidth: q.valueMinWidth, paddingHorizontal: q.valuePaddingX, alignItems: 'center', justifyContent: 'center' }}>
          <Text
            accessibilityLiveRegion="polite"
            aria-live="polite"
            aria-label={`${label} ${current}`}
            style={[text(s.valueType), { color: isDisabled ? q.color.disabled : q.color.value, fontVariant: ['tabular-nums'] }]}
          >
            {current}
          </Text>
        </View>
        {button('inc')}
      </View>
      <FieldFooter description={description} errorMessage={errorMessage} isInvalid={invalid} />
    </View>
  );
}
