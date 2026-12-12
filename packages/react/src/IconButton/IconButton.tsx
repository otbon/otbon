import { useEffect, type ReactNode, type Ref } from 'react';
import { Button as AriaButton } from 'react-aria-components/Button';
import { Link } from 'react-aria-components/Link';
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
  /** 주면 아이콘 링크(<a>)가 된다(머리글의 검색·찜 같은 화면 이동). 토글과 함께 쓰지 않는다 */
  href?: string;
  /** href와 함께: 새 창으로 열고, 읽는 이름에 그 사실을 더한다 */
  isExternal?: boolean;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  /** @otbon/recipes 레시피 이름(띄어 써서 여러 개). 예: 'bounce' */
  'data-recipe'?: string;
  ref?: Ref<HTMLButtonElement | HTMLAnchorElement>;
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
  href,
  isExternal = false,
  type = 'button',
  className,
  'data-recipe': recipe,
  ref,
}: IconButtonProps) {
  useEffect(() => {
    if (isDev() && !accessibilityLabel) {
      console.warn('[otbon] IconButton에는 accessibilityLabel이 필요하다');
    }
  }, [accessibilityLabel]);

  const look = {
    className: cx(styles.root, className),
    'data-variant': variant,
    'data-size': size,
    'data-recipe': recipe,
  } as const;
  if (href !== undefined) {
    return (
      <Link
        {...look}
        ref={ref as Ref<HTMLAnchorElement>}
        href={href}
        onPress={onPress}
        aria-label={isExternal ? `${accessibilityLabel} (새 창에서 열림)` : accessibilityLabel}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
      >
        <span className={styles.icon} aria-hidden="true">{icon}</span>
      </Link>
    );
  }
  const common = {
    ...look,
    ref: ref as Ref<HTMLButtonElement>,
    type,
    isDisabled,
    onPress,
    'aria-label': accessibilityLabel,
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
