import { useState, type Ref } from 'react';
import { Button as AriaButton } from 'react-aria-components/Button';
import { Group } from 'react-aria-components/Group';
import { SearchField as AriaSearchField } from 'react-aria-components/SearchField';
import { Input } from 'react-aria-components/Input';
import { MagnifyingGlassIcon, XIcon } from '../icons/internal';
import { TextButton } from '../TextButton/TextButton';
import { cx } from '../utils/cx';
import styles from './SearchField.module.css';

export interface SearchFieldProps {
  /** 스크린리더가 읽는 이름. 화면에는 보이지 않는다(돋보기가 대신한다) */
  label?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Enter(키보드의 '검색') */
  onSubmit?: (value: string) => void;
  /** 지우기 버튼이나 Esc로 지웠을 때 */
  onClear?: () => void;
  /** 있으면 포커스 중이거나 값이 있을 때 오른쪽에 '취소'. 검색 화면을 닫는 데 쓴다 */
  onCancel?: () => void;
  cancelLabel?: string;
  placeholder?: string;
  isDisabled?: boolean;
  autoFocus?: boolean;
  className?: string;
  ref?: Ref<HTMLInputElement>;
}

/** 검색어 입력. 돋보기, 지우기, 선택으로 취소. docs/specs/search-field.md */
export function SearchField({
  label = '검색',
  value,
  defaultValue,
  onChange,
  onSubmit,
  onClear,
  onCancel,
  cancelLabel = '취소',
  placeholder = '검색어를 입력하세요',
  isDisabled,
  autoFocus,
  className,
  ref,
}: SearchFieldProps) {
  const [inner, setInner] = useState(defaultValue ?? '');
  const current = value ?? inner;
  const [focused, setFocused] = useState(false);
  const setValue = (next: string) => {
    if (value === undefined) setInner(next);
    onChange?.(next);
  };
  const showCancel = !!onCancel && (focused || current.length > 0);
  return (
    // 포커스는 검색 영역 전체로 본다: 입력창에서 '취소'로 포커스가 옮겨 가도 취소가 사라지지 않는다
    <div
      role="search"
      className={cx(styles.root, className)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <AriaSearchField
        aria-label={label}
        value={current}
        onChange={setValue}
        onSubmit={onSubmit}
        onClear={onClear}
        isDisabled={isDisabled}
        autoFocus={autoFocus}
        className={styles.field}
      >
        <Group className={styles.box} isDisabled={isDisabled} data-has-value={current ? true : undefined}>
          <span className={styles.icon} aria-hidden>
            <MagnifyingGlassIcon />
          </span>
          <Input ref={ref} placeholder={placeholder} className={styles.input} enterKeyHint="search" />
          <AriaButton className={styles.clear} aria-label="지우기">
            <XIcon />
          </AriaButton>
        </Group>
      </AriaSearchField>
      {showCancel && (
        <span className={styles.cancel}>
          <TextButton variant="neutral" onPress={onCancel}>
            {cancelLabel}
          </TextButton>
        </span>
      )}
    </div>
  );
}
