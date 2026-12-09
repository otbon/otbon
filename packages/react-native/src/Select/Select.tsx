import { useId, useState, type ReactNode } from 'react';
import { Text, View } from 'react-native';
import { BottomSheet } from '../BottomSheet/BottomSheet';
import { FieldFooter, FieldLabel } from '../Field/Field';
import { CaretDownIcon, CheckIcon } from '../icons/internal';
import { useOtbon } from '../theme';
import { Press } from '../utils/Press';
import { useControllable } from '../utils/useControllable';

export interface SelectOption {
  value: string;
  label: string;
  isDisabled?: boolean;
}
export interface SelectSection {
  title: string;
  options: SelectOption[];
}

export interface SelectProps {
  label: string;
  isLabelHidden?: boolean;
  options: Array<SelectOption | SelectSection>;
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
  placeholder?: string;
  description?: ReactNode;
  errorMessage?: string;
  isInvalid?: boolean;
  isRequired?: boolean;
  isDisabled?: boolean;
  /** 맨 위에 '선택 안 함' */
  allowEmpty?: boolean;
  size?: 'md' | 'lg';
}

const isSection = (x: SelectOption | SelectSection): x is SelectSection => 'options' in x;

/** 정해진 값 중 하나를 고르기. 앱에서는 BottomSheet 목록으로 연다. docs/specs/select.md */
export function Select({ label, isLabelHidden, options, value, defaultValue = null, onChange, placeholder = '선택', description, errorMessage, isInvalid, isRequired, isDisabled, allowEmpty, size = 'lg' }: SelectProps) {
  const { t, text } = useOtbon();
  const [v, setV] = useControllable<string | null>(value, defaultValue, onChange);
  const [open, setOpen] = useState(false);
  const labelId = useId();
  const all = options.flatMap((o) => (isSection(o) ? o.options : [o]));
  const current = all.find((o) => o.value === v);
  const invalid = isInvalid || !!errorMessage;
  const i = t.input;
  const m = t.menu;
  const borderW = open || invalid ? 2 : 1;
  const padX = size === 'lg' ? i.size.lg.paddingX : i.paddingX;

  const Row = ({ opt, empty }: { opt: SelectOption; empty?: boolean }) => {
    const selected = empty ? v === null : opt.value === v;
    return (
      <Press
        role="radio"
        aria-checked={selected}
        aria-disabled={opt.isDisabled || undefined}
        disabled={opt.isDisabled}
        onPress={() => {
          setV(empty ? null : opt.value);
          setOpen(false);
        }}
        style={({ pressed }) => ({
          minHeight: m.itemHeight,
          marginHorizontal: -t.bottomSheet.paddingX,
          paddingHorizontal: t.bottomSheet.paddingX,
          flexDirection: 'row',
          alignItems: 'center',
          gap: m.itemGap,
          backgroundColor: pressed ? t.color.state.pressed : 'transparent',
        })}
      >
        <Text style={[text(m.itemType, selected ? String(t.fontWeight.semibold) : undefined), { flex: 1, color: opt.isDisabled ? m.color.itemFgDisabled : empty ? t.color.fg.tertiary : m.color.itemFg }]}>{opt.label}</Text>
        {selected && <CheckIcon size={m.icon} color={m.color.itemCheck} />}
      </Press>
    );
  };

  return (
    <View>
      <FieldLabel isRequired={isRequired} isHidden={isLabelHidden} nativeID={labelId}>
        {label}
      </FieldLabel>
      <Press
        role="combobox"
        aria-expanded={open}
        aria-label={isLabelHidden ? label : undefined}
        aria-labelledby={isLabelHidden ? undefined : labelId}
        aria-invalid={invalid || undefined}
        aria-disabled={isDisabled || undefined}
        disabled={isDisabled}
        onPress={() => setOpen(true)}
        style={({ pressed }) => ({
          height: i.size[size].height,
          flexDirection: 'row',
          alignItems: 'center',
          gap: t.space.sm,
          paddingHorizontal: padX - borderW,
          borderWidth: borderW,
          borderRadius: i.size[size].radius,
          borderColor: isDisabled ? i.disabled.border : invalid ? i.default.borderError : open ? i.default.borderFocus : pressed ? i.default.borderHover : i.default.border,
          backgroundColor: isDisabled ? i.disabled.bg : i.default.bg,
        })}
      >
        <Text numberOfLines={1} style={[text(i.valueType), { flex: 1, color: isDisabled ? i.disabled.fg : current ? i.default.fg : i.default.placeholder }]}>
          {current?.label ?? placeholder}
        </Text>
        <CaretDownIcon size={i.icon} color={t.color.fg.tertiary} />
      </Press>
      <FieldFooter description={description} errorMessage={errorMessage} isInvalid={invalid} />
      <BottomSheet isOpen={open} onOpenChange={setOpen} title={label}>
        <View role="radiogroup" aria-label={label}>
          {allowEmpty && <Row empty opt={{ value: '', label: '선택 안 함' }} />}
          {options.map((o) =>
            isSection(o) ? (
              <View key={o.title} role="group" aria-label={o.title}>
                <Text style={[text(m.sectionType), { color: m.color.section, paddingTop: t.space.md, paddingBottom: t.space.xs }]}>{o.title}</Text>
                {o.options.map((x) => (
                  <Row key={x.value} opt={x} />
                ))}
              </View>
            ) : (
              <Row key={o.value} opt={o} />
            ),
          )}
        </View>
      </BottomSheet>
    </View>
  );
}
