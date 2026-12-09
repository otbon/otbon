import { useState, type ReactNode, type Ref } from 'react';
import { Button as AriaButton } from 'react-aria-components/Button';
import { Group } from 'react-aria-components/Group';
import { Input, TextField as AriaTextField } from 'react-aria-components/TextField';
import { FieldFooter, FieldLabel, fieldStyles } from '../Field/Field';
import { EyeIcon, EyeSlashIcon, XIcon } from '../icons/internal';
import { cx } from '../utils/cx';
import styles from './TextField.module.css';

export interface TextFieldProps {
  /** 눈에 보이는 라벨(필수). 숨겨야 하면 isLabelHidden */
  label: string;
  isLabelHidden?: boolean;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** 예시 값만 쓴다. 설명은 description에 */
  placeholder?: string;
  description?: ReactNode;
  /** 있으면 오류 상태가 된다 */
  errorMessage?: string;
  isInvalid?: boolean;
  isRequired?: boolean;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  /** 값이 있고 포커스가 있을 때 지우기 버튼 */
  isClearable?: boolean;
  variant?: 'outline' | 'search';
  type?: 'text' | 'email' | 'password' | 'tel' | 'number' | 'url' | 'search';
  size?: 'md' | 'lg';
  iconStart?: ReactNode;
  /** 끝 아이콘이나 단위 글자("원"). type="password"면 보기 버튼이 기본으로 들어간다 */
  iconEnd?: ReactNode;
  /** 넘으면 더 입력되지 않고, 도움말 오른쪽에 글자 수를 보인다 */
  maxLength?: number;
  autoComplete?: string;
  inputMode?: 'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search';
  name?: string;
  autoFocus?: boolean;
  onBlur?: () => void;
  onFocus?: () => void;
  /** 키보드의 Enter(완료·이동) */
  onSubmit?: () => void;
  className?: string;
  ref?: Ref<HTMLInputElement>;
}

/** 한 줄 글자 입력. docs/specs/text-field.md */
export function TextField({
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
  isClearable,
  variant = 'outline',
  type = 'text',
  size = 'md',
  iconStart,
  iconEnd,
  maxLength,
  autoComplete,
  inputMode,
  name,
  autoFocus,
  onBlur,
  onFocus,
  onSubmit,
  className,
  ref,
}: TextFieldProps) {
  const [inner, setInner] = useState(defaultValue ?? '');
  const current = value ?? inner;
  const [isRevealed, setRevealed] = useState(false);
  const setValue = (next: string) => {
    if (value === undefined) setInner(next);
    onChange?.(next);
  };

  const invalid = isInvalid || !!errorMessage;
  const isPassword = type === 'password';

  return (
    <AriaTextField
      value={current}
      onChange={setValue}
      type={isPassword && isRevealed ? 'text' : type}
      isInvalid={invalid}
      isRequired={isRequired}
      isDisabled={isDisabled}
      isReadOnly={isReadOnly}
      maxLength={maxLength}
      autoComplete={autoComplete}
      inputMode={inputMode}
      name={name}
      autoFocus={autoFocus}
      onBlur={onBlur}
      onFocus={onFocus}
      onKeyDown={(e) => {
        if (e.key === 'Enter' && onSubmit) onSubmit();
      }}
      className={cx(fieldStyles.field, className)}
    >
      <FieldLabel isRequired={isRequired} isHidden={isLabelHidden}>
        {label}
      </FieldLabel>
      <Group
        className={styles.box}
        isInvalid={invalid}
        isDisabled={isDisabled}
        data-size={size}
        data-variant={variant}
        data-readonly={isReadOnly || undefined}
        data-has-value={current ? true : undefined}
      >
        {iconStart && <span className={styles.icon} aria-hidden="true">{iconStart}</span>}
        <Input ref={ref} className={styles.input} placeholder={placeholder} />
        {isClearable && !isReadOnly && !isDisabled && (
          <AriaButton className={styles.clear} aria-label="지우기" excludeFromTabOrder preventFocusOnPress onPress={() => setValue('')}>
            <XIcon />
          </AriaButton>
        )}
        {isPassword && !iconEnd ? (
          <AriaButton
            className={cx(styles.clear, styles.reveal)}
            aria-label={isRevealed ? '비밀번호 숨기기' : '비밀번호 보기'}
            aria-pressed={isRevealed}
            preventFocusOnPress
            isDisabled={isDisabled}
            onPress={() => setRevealed((v) => !v)}
          >
            {isRevealed ? <EyeSlashIcon /> : <EyeIcon />}
          </AriaButton>
        ) : (
          iconEnd && <span className={styles.end}>{iconEnd}</span>
        )}
      </Group>
      <FieldFooter
        description={description}
        errorMessage={errorMessage}
        count={
          maxLength !== undefined ? (
            <span className={fieldStyles.count} aria-hidden="true">
              {current.length}/{maxLength}
            </span>
          ) : undefined
        }
      />
    </AriaTextField>
  );
}
