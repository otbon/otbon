import type { ReactNode, Ref } from 'react';
import { Button as AriaButton } from 'react-aria-components/Button';
import { Link } from 'react-aria-components/Link';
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
  /** 주면 버튼 모양의 링크(<a>)가 된다. 화면을 옮기는 행동이면 이걸 쓴다 */
  href?: string;
  /** href와 함께: 새 창으로 열고, 스크린리더에 그 사실을 알린다 */
  isExternal?: boolean;
  /** 라벨만으로 뜻이 부족할 때 스크린리더가 읽을 이름 */
  accessibilityLabel?: string;
  type?: 'button' | 'submit' | 'reset';
  /** 폼 밖에 있는 form과 연결할 때 */
  form?: string;
  /** 처음 열린 창에서 포커스를 받을 버튼 */
  autoFocus?: boolean;
  className?: string;
  /** @otbon/recipes 레시피 이름(띄어 써서 여러 개). 예: 'bounce' */
  'data-recipe'?: string;
  ref?: Ref<HTMLButtonElement | HTMLAnchorElement>;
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
  href,
  isExternal = false,
  accessibilityLabel,
  type = 'button',
  form,
  autoFocus,
  className,
  'data-recipe': recipe,
  ref,
}: ButtonProps) {
  const common = {
    'aria-label': accessibilityLabel,
    className: cx(styles.root, className),
    'data-variant': variant,
    'data-size': size,
    'data-full-width': isFullWidth || undefined,
    'data-recipe': recipe,
  };
  const inner = (
    <>
      {iconStart && <span className={styles.icon} aria-hidden="true">{iconStart}</span>}
      <span className={styles.label}>{children}</span>
      {iconEnd && <span className={styles.icon} aria-hidden="true">{iconEnd}</span>}
    </>
  );
  if (href !== undefined) {
    // 링크는 비활성·처리 중을 두지 않는다(TextButton과 같다)
    return (
      <Link
        {...common}
        ref={ref as Ref<HTMLAnchorElement>}
        href={href}
        onPress={onPress}
        autoFocus={autoFocus}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
      >
        {inner}
        {isExternal && <span className={styles.hidden}>(새 창에서 열림)</span>}
      </Link>
    );
  }
  return (
    <AriaButton
      {...common}
      ref={ref as Ref<HTMLButtonElement>}
      type={type}
      form={form}
      autoFocus={autoFocus}
      isDisabled={isDisabled}
      isPending={isPending}
      onPress={onPress}
    >
      {inner}
      {isPending && <Spinner color="current" accessibilityLabel="처리 중" className={styles.spinner} />}
    </AriaButton>
  );
}
