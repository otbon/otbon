import type { ReactNode, Ref } from 'react';
import { CheckboxButton, CheckboxField } from 'react-aria-components/Checkbox';
import { CheckboxGroup as AriaCheckboxGroup } from 'react-aria-components/CheckboxGroup';
import { Text } from 'react-aria-components/Text';
import { FieldFooter, FieldLabel, fieldStyles } from '../Field/Field';
import { CheckIcon, MinusIcon } from '../icons/internal';
import { cx } from '../utils/cx';
import styles from './Selection.module.css';

export interface CheckboxProps {
  children: ReactNode;
  description?: ReactNode;
  isSelected?: boolean;
  defaultSelected?: boolean;
  onChange?: (isSelected: boolean) => void;
  /** 일부 선택(전체 선택 체크박스) */
  isIndeterminate?: boolean;
  isInvalid?: boolean;
  isRequired?: boolean;
  isDisabled?: boolean;
  /** CheckboxGroup 안에서 이 항목의 값 */
  value?: string;
  name?: string;
  className?: string;
  ref?: Ref<HTMLDivElement>;
}

/** 켜고 끄는 선택. 라벨까지 누를 수 있다. docs/specs/checkbox.md */
export function Checkbox({ children, description, className, ref, ...props }: CheckboxProps) {
  return (
    <CheckboxField {...props} ref={ref} className={cx(styles.field, className)}>
      <CheckboxButton className={styles.button}>
        {({ isSelected, isIndeterminate }) => (
          <>
            <span className={styles.box} aria-hidden="true">
              {isIndeterminate ? (
                <span className={styles.mark}><MinusIcon /></span>
              ) : (
                isSelected && <span className={styles.mark}><CheckIcon /></span>
              )}
            </span>
            <span>{children}</span>
          </>
        )}
      </CheckboxButton>
      {description && (
        <Text slot="description" className={styles.description}>
          {description}
        </Text>
      )}
    </CheckboxField>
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
  name?: string;
  className?: string;
}

/** 여러 체크박스 묶음. 묶음 라벨과 오류 문구를 가진다 */
export function CheckboxGroup({ label, children, description, errorMessage, isInvalid, orientation = 'vertical', className, ...props }: CheckboxGroupProps) {
  const invalid = isInvalid || !!errorMessage;
  return (
    <AriaCheckboxGroup {...props} isInvalid={invalid} className={cx(fieldStyles.field, styles.group, className)}>
      <FieldLabel isRequired={props.isRequired}>{label}</FieldLabel>
      <div className={styles.items} data-orientation={orientation}>
        {children}
      </div>
      <FieldFooter description={description} errorMessage={errorMessage} />
    </AriaCheckboxGroup>
  );
}
