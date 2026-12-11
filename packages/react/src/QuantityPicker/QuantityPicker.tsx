import type { ReactNode } from 'react';
import { Button } from 'react-aria-components/Button';
import { Group } from 'react-aria-components/Group';
import { Input } from 'react-aria-components/Input';
import { NumberField } from 'react-aria-components/NumberField';
import { FieldFooter, FieldLabel, fieldStyles } from '../Field/Field';
import { MinusRegularIcon, PlusIcon } from '../icons/internal';
import { cx } from '../utils/cx';
import styles from './QuantityPicker.module.css';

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
  name?: string;
  className?: string;
}

/**
 * 수량을 −/+로 정하는 입력(주문 수량, 인원, 박 수). 숫자를 바로 치거나 위아래 화살표로도 바꾼다.
 * docs/specs/quantity-picker.md
 */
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
  decrementLabel,
  incrementLabel,
  name,
  className,
}: QuantityPickerProps) {
  const invalid = isInvalid || !!errorMessage;
  return (
    <NumberField
      value={value}
      defaultValue={value === undefined ? defaultValue : undefined}
      onChange={(v) => onChange?.(Number.isNaN(v) ? minValue : v)}
      minValue={minValue}
      maxValue={maxValue}
      step={step}
      isDisabled={isDisabled}
      isInvalid={invalid}
      name={name}
      formatOptions={{ maximumFractionDigits: 0, useGrouping: false }}
      className={cx(fieldStyles.field, styles.field, className)}
    >
      <FieldLabel isHidden={isLabelHidden}>{label}</FieldLabel>
      <Group className={styles.root} data-size={size}>
        <Button slot="decrement" className={styles.button} aria-label={decrementLabel ?? '줄이기'}>
          <MinusRegularIcon />
        </Button>
        <Input className={styles.value} inputMode="numeric" />
        <Button slot="increment" className={styles.button} aria-label={incrementLabel ?? '늘리기'}>
          <PlusIcon />
        </Button>
      </Group>
      <FieldFooter description={description} errorMessage={errorMessage} />
    </NumberField>
  );
}
