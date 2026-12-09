import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Group } from 'react-aria-components/Group';
import { TextArea as AriaTextArea, TextField as AriaTextField } from 'react-aria-components/TextField';
import { FieldFooter, FieldLabel, fieldStyles } from '../Field/Field';
import { cx } from '../utils/cx';
import styles from './TextArea.module.css';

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
  /** 넘어도 글자를 지우지 않고, 글자 수가 빨갛게 된다. 제출할 때 오류로 처리한다 */
  maxLength?: number;
  /** 처음 높이(줄). 기본 3 */
  minRows?: number;
  /** 이만큼 늘어난 뒤로는 안에서 스크롤. 기본 8 */
  maxRows?: number;
  name?: string;
  onBlur?: () => void;
  onFocus?: () => void;
  className?: string;
}

/** 여러 줄 글자 입력. 글이 길어지면 높이가 늘어난다. docs/specs/text-area.md */
export function TextArea({
  label,
  isLabelHidden,
  value,
  defaultValue,
  onChange,
  placeholder,
  description,
  errorMessage,
  isInvalid,
  isRequired,
  isDisabled,
  isReadOnly,
  maxLength,
  minRows = 3,
  maxRows = 8,
  name,
  onBlur,
  onFocus,
  className,
}: TextAreaProps) {
  const [inner, setInner] = useState(defaultValue ?? '');
  const current = value ?? inner;
  const ref = useRef<HTMLTextAreaElement>(null);
  const invalid = isInvalid || !!errorMessage;
  const isOver = maxLength !== undefined && current.length > maxLength;

  // field-sizing을 지원하지 않는 브라우저: 글 높이에 맞춘다
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || (typeof CSS !== 'undefined' && CSS.supports?.('field-sizing', 'content'))) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [current]);

  return (
    <AriaTextField
      value={current}
      onChange={(next) => {
        if (value === undefined) setInner(next);
        onChange?.(next);
      }}
      isInvalid={invalid}
      isRequired={isRequired}
      isDisabled={isDisabled}
      isReadOnly={isReadOnly}
      name={name}
      onBlur={onBlur}
      onFocus={onFocus}
      className={cx(fieldStyles.field, className)}
    >
      <FieldLabel isRequired={isRequired} isHidden={isLabelHidden}>
        {label}
      </FieldLabel>
      <Group className={styles.box} isInvalid={invalid} isDisabled={isDisabled} data-readonly={isReadOnly || undefined}>
        <AriaTextArea
          ref={ref}
          className={styles.textarea}
          placeholder={placeholder}
          rows={minRows}
          style={{ '--_rows': maxRows } as CSSProperties}
        />
      </Group>
      <FieldFooter
        description={description}
        errorMessage={errorMessage}
        count={
          maxLength !== undefined ? (
            <span className={fieldStyles.count} data-over={isOver || undefined} aria-hidden="true">
              {current.length}/{maxLength}
            </span>
          ) : undefined
        }
      />
    </AriaTextField>
  );
}
