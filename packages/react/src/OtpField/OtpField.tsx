import { useRef, useState, type ReactNode } from 'react';
import { Input, TextField as AriaTextField } from 'react-aria-components/TextField';
import { FieldFooter, FieldLabel, fieldStyles } from '../Field/Field';
import { cx } from '../utils/cx';
import styles from './OtpField.module.css';

export interface OtpFieldProps {
  /** "인증번호" */
  label: string;
  isLabelHidden?: boolean;
  /** 자릿수. 기본 6 */
  length?: number;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** 마지막 자리까지 채웠을 때 */
  onComplete?: (value: string) => void;
  description?: ReactNode;
  errorMessage?: string;
  isInvalid?: boolean;
  isDisabled?: boolean;
  autoFocus?: boolean;
  name?: string;
  className?: string;
}

/**
 * 문자·이메일로 받은 인증번호를 한 칸에 한 자씩 보여 주는 입력. docs/specs/otp-field.md
 * 실제 입력칸은 하나다(붙여넣기·문자 자동 채우기·지우기가 그대로 된다). 칸은 그 값을 나눠 그릴 뿐이다.
 */
export function OtpField({
  label,
  isLabelHidden,
  length = 6,
  value,
  defaultValue,
  onChange,
  onComplete,
  description,
  errorMessage,
  isInvalid,
  isDisabled,
  autoFocus,
  name,
  className,
}: OtpFieldProps) {
  const [inner, setInner] = useState(defaultValue ?? '');
  const current = (value ?? inner).slice(0, length);
  const [focused, setFocused] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const invalid = isInvalid || !!errorMessage;

  const set = (raw: string) => {
    const next = raw.replace(/\D/g, '').slice(0, length);
    if (next === current) return;
    if (value === undefined) setInner(next);
    onChange?.(next);
    if (next.length === length) onComplete?.(next);
  };
  // 커서는 항상 끝. 가운데를 고치려면 지우고 다시 친다(문자 자동 채우기와 같은 흐름)
  const toEnd = () => {
    const el = input.current;
    if (el) el.setSelectionRange(el.value.length, el.value.length);
  };
  const active = Math.min(current.length, length - 1);

  return (
    <AriaTextField
      value={current}
      onChange={set}
      isInvalid={invalid}
      isDisabled={isDisabled}
      autoFocus={autoFocus}
      name={name}
      inputMode="numeric"
      autoComplete="one-time-code"
      onFocus={() => {
        setFocused(true);
        requestAnimationFrame(toEnd);
      }}
      onBlur={() => setFocused(false)}
      className={cx(fieldStyles.field, className)}
    >
      <FieldLabel isHidden={isLabelHidden}>{label}</FieldLabel>
      <div className={styles.cells} data-invalid={invalid || undefined} data-disabled={isDisabled || undefined}>
        {Array.from({ length }, (_, i) => (
          <span key={i} className={styles.cell} data-active={focused && i === active ? true : undefined} data-filled={i < current.length || undefined} aria-hidden="true">
            {current[i] ?? ''}
            {focused && i === active && current.length < length && <span className={styles.caret} />}
          </span>
        ))}
        <Input ref={input} className={styles.input} pattern="[0-9]*" onSelect={toEnd} onClick={toEnd} />
      </div>
      <FieldFooter description={description} errorMessage={errorMessage} />
    </AriaTextField>
  );
}
