import { useEffect, type ReactNode, type Ref } from 'react';
import { Button as AriaButton } from 'react-aria-components/Button';
import { ToggleButton } from 'react-aria-components/ToggleButton';
import { Spinner } from '../Spinner/Spinner';
import type { ButtonSize, ButtonVariant } from '../Button/Button';
import { cx } from '../utils/cx';
import { isDev } from '../utils/env';
import styles from './IconButton.module.css';

export interface IconButtonProps {
  icon: ReactNode;
  /** 켠 상태의 아이콘(보통 채운 아이콘). 없으면 icon을 그대로 쓴다 */
  selectedIcon?: ReactNode;
  /** 행동 이름(필수). 아이콘 이름이 아니라 "닫기", "찜하기"처럼 쓴다 */
  accessibilityLabel: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** 주면 켜고 끄는 토글 버튼이 된다 */
  isSelected?: boolean;
  defaultSelected?: boolean;
  onChange?: (isSelected: boolean) => void;
  isDisabled?: boolean;
  isPending?: boolean;
  onPress?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  ref?: Ref<HTMLButtonElement>;
}

/** 아이콘만 있는 버튼. docs/specs/icon-button.md */
export function IconButton({
  icon,
  selectedIcon,
  accessibilityLabel,
  variant = 'ghost',
  size = 'md',
  isSelected,
  defaultSelected,
  onChange,
  isDisabled,
  isPending,
  onPress,
  type = 'button',
  className,
  ref,
}: IconButtonProps) {
  useEffect(() => {
    if (isDev() && !accessibilityLabel) {
      console.warn('[otbon] IconButton에는 accessibilityLabel이 필요하다');
    }
  }, [accessibilityLabel]);

  const common = {
    ref,
    type,
    isDisabled,
    onPress,
    'aria-label': accessibilityLabel,
    className: cx(styles.root, className),
    'data-variant': variant,
    'data-size': size,
  } as const;

  const isToggle = isSelected !== undefined || defaultSelected !== undefined || onChange !== undefined;
  if (isToggle) {
    return (
      <ToggleButton {...common} isSelected={isSelected} defaultSelected={defaultSelected} onChange={onChange}>
        {({ isSelected: on }) => (
          <span className={styles.icon} aria-hidden="true">
            {on && selectedIcon ? selectedIcon : icon}
          </span>
        )}
      </ToggleButton>
    );
  }
  return (
    <AriaButton {...common} isPending={isPending}>
      <span className={styles.icon} aria-hidden="true">{icon}</span>
      {isPending && <Spinner color="current" accessibilityLabel="처리 중" className={styles.spinner} />}
    </AriaButton>
  );
}
