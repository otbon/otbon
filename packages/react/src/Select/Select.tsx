import type { ReactNode } from 'react';
import { Header, ListBox, ListBoxItem, ListBoxSection } from 'react-aria-components/ListBox';
import { Button, Popover, Select as AriaSelect, SelectValue } from 'react-aria-components/Select';
import { FieldFooter, FieldLabel, fieldStyles } from '../Field/Field';
import { CaretDownIcon, CheckIcon } from '../icons/internal';
import { cx } from '../utils/cx';
import styles from './Select.module.css';

export interface SelectOption {
  value: string;
  label: string;
  isDisabled?: boolean;
}
export interface SelectSection {
  section: string;
  options: SelectOption[];
}

export interface SelectProps {
  label: string;
  isLabelHidden?: boolean;
  /** 항목 목록. 묶음이 필요하면 { section, options }[] */
  options: Array<SelectOption | SelectSection>;
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
  /** 기본 "선택해 주세요" */
  placeholder?: string;
  description?: ReactNode;
  errorMessage?: string;
  isInvalid?: boolean;
  isRequired?: boolean;
  isDisabled?: boolean;
  /** 맨 위에 "선택 안 함" 항목 */
  allowEmpty?: boolean;
  size?: 'md' | 'lg';
  name?: string;
  className?: string;
}

const EMPTY = '__otbon_empty__';
const isSection = (o: SelectOption | SelectSection): o is SelectSection => 'section' in o;

function Item({ option }: { option: SelectOption }) {
  return (
    <ListBoxItem id={option.value} textValue={option.label} isDisabled={option.isDisabled} className={styles.item}>
      {({ isSelected }) => (
        <>
          <span className={styles.itemLabel}>{option.label}</span>
          {isSelected && (
            <span className={styles.check} aria-hidden="true">
              <CheckIcon />
            </span>
          )}
        </>
      )}
    </ListBoxItem>
  );
}

/** 여러 값 중 하나 고르기. 웹은 입력창 아래 팝오버. docs/specs/select.md */
export function Select({
  label,
  isLabelHidden,
  options,
  value,
  defaultValue,
  onChange,
  placeholder = '선택해 주세요',
  description,
  errorMessage,
  isInvalid,
  isRequired,
  isDisabled,
  allowEmpty,
  size = 'md',
  name,
  className,
}: SelectProps) {
  const invalid = isInvalid || !!errorMessage;
  const toKey = (v: string | null | undefined) => (v === undefined ? undefined : v === null ? null : v);
  return (
    <AriaSelect
      selectedKey={toKey(value)}
      defaultSelectedKey={toKey(defaultValue)}
      onSelectionChange={(key) => onChange?.(key === null || key === EMPTY ? null : String(key))}
      placeholder={placeholder}
      isInvalid={invalid}
      isRequired={isRequired}
      isDisabled={isDisabled}
      name={name}
      className={cx(fieldStyles.field, styles.root, className)}
    >
      <FieldLabel isRequired={isRequired} isHidden={isLabelHidden}>
        {label}
      </FieldLabel>
      <Button className={styles.trigger} data-size={size}>
        <SelectValue className={styles.value} />
        <span className={styles.chevron} aria-hidden="true">
          <CaretDownIcon />
        </span>
      </Button>
      <FieldFooter description={description} errorMessage={errorMessage} />
      <Popover className={styles.popover} offset={4}>
        <ListBox className={styles.listbox}>
          {allowEmpty && <Item option={{ value: EMPTY, label: '선택 안 함' }} />}
          {options.map((o) =>
            isSection(o) ? (
              <ListBoxSection key={o.section} className={styles.section}>
                <Header className={styles.sectionTitle}>{o.section}</Header>
                {o.options.map((opt) => (
                  <Item key={opt.value} option={opt} />
                ))}
              </ListBoxSection>
            ) : (
              <Item key={o.value} option={o} />
            ),
          )}
        </ListBox>
      </Popover>
    </AriaSelect>
  );
}
