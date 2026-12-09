import type { ReactNode, Ref } from 'react';
import { Button as AriaButton } from 'react-aria-components/Button';
import { Spinner } from '../Spinner/Spinner';
import { cx } from '../utils/cx';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'neutral';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** 라벨 앞 아이콘. iconEnd와 함께 쓰지 않는다 */
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  isFullWidth?: boolean;
  isDisabled?: boolean;
  /** 처리 중: 다시 누를 수 없고, 스피너가 늦게 나타난다 */
  isPending?: boolean;
  onPress?: () => void;
  /** 라벨만으로 뜻이 부족할 때 스크린리더가 읽을 이름 */
  accessibilityLabel?: string;
  type?: 'button' | 'submit' | 'reset';
  /** 폼 밖에 있는 form과 연결할 때 */
  form?: string;
  /** 처음 열린 창에서 포커스를 받을 버튼 */
  autoFocus?: boolean;
  className?: string;
  ref?: Ref<HTMLButtonElement>;
}

/** 글자가 있는 버튼. docs/specs/button.md */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconStart,
  iconEnd,
  isFullWidth = false,
  isDisabled,
  isPending,
  onPress,
  accessibilityLabel,
  type = 'button',
  form,
  autoFocus,
  className,
  ref,
}: ButtonProps) {
  return (
    <AriaButton
      ref={ref}
      type={type}
      form={form}
      autoFocus={autoFocus}
      isDisabled={isDisabled}
      isPending={isPending}
      onPress={onPress}
      aria-label={accessibilityLabel}
      className={cx(styles.root, className)}
      data-variant={variant}
      data-size={size}
      data-full-width={isFullWidth || undefined}
    >
      {iconStart && <span className={styles.icon} aria-hidden="true">{iconStart}</span>}
      <span className={styles.label}>{children}</span>
      {iconEnd && <span className={styles.icon} aria-hidden="true">{iconEnd}</span>}
      {isPending && <Spinner color="current" accessibilityLabel="처리 중" className={styles.spinner} />}
    </AriaButton>
  );
}
