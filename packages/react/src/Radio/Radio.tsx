import type { ReactNode } from 'react';
import { RadioButton, RadioField, RadioGroup as AriaRadioGroup } from 'react-aria-components/RadioGroup';
import { Text } from 'react-aria-components/Text';
import { FieldFooter, FieldLabel, fieldStyles } from '../Field/Field';
import styles from '../Checkbox/Selection.module.css';
import { cx } from '../utils/cx';

export interface RadioGroupProps {
  /** 묶음 라벨(필수) */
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
  name?: string;
  className?: string;
}

/** 하나만 고르는 묶음. 방향키로 옮기면서 바로 고른다. docs/specs/radio.md */
export function RadioGroup({ label, children, description, errorMessage, isInvalid, orientation = 'vertical', className, ...props }: RadioGroupProps) {
  const invalid = isInvalid || !!errorMessage;
  return (
    <AriaRadioGroup {...props} orientation={orientation} isInvalid={invalid} className={cx(fieldStyles.field, styles.group, className)}>
      <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>
      <div className={styles.items} data-orientation={orientation}>
        {children}
      </div>
      <FieldFooter description={description} errorMessage={errorMessage} />
    </AriaRadioGroup>
  );
}

export interface RadioProps {
  value: string;
  children: ReactNode;
  description?: ReactNode;
  isDisabled?: boolean;
  className?: string;
}

export function Radio({ value, children, description, isDisabled, className }: RadioProps) {
  return (
    <RadioField value={value} isDisabled={isDisabled} className={cx(styles.field, className)}>
      <RadioButton className={styles.button}>
        {({ isSelected }) => (
          <>
            <span className={styles.box} data-shape="radio" aria-hidden="true">
              {isSelected && <span className={styles.dot} />}
            </span>
            <span>{children}</span>
          </>
        )}
      </RadioButton>
      {description && (
        <Text slot="description" className={styles.description}>
          {description}
        </Text>
      )}
    </RadioField>
  );
}
