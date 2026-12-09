import type { ReactNode, Ref } from 'react';
import { Button as AriaButton } from 'react-aria-components/Button';
import { Link } from 'react-aria-components/Link';
import { cx } from '../utils/cx';
import styles from './TextButton.module.css';

export interface TextButtonProps {
  children: ReactNode;
  variant?: 'accent' | 'neutral';
  /** isInline이면 무시하고 주변 글자를 따른다 */
  size?: 'sm' | 'md';
  /** 주면 링크(<a>)가 된다 */
  href?: string;
  /** 새 창으로 열고, 스크린리더에 그 사실을 알린다 */
  isExternal?: boolean;
  /** 문장 안 링크: 주변 글자 크기, 밑줄 항상 */
  isInline?: boolean;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  /** 버튼일 때만. 링크는 비활성으로 두지 않는다 */
  isDisabled?: boolean;
  onPress?: () => void;
  className?: string;
  ref?: Ref<HTMLButtonElement | HTMLAnchorElement>;
}

/** 새 창 표시 아이콘(Phosphor ArrowUpRight) */
function ExternalIcon() {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
      <path d="M200 64v104a8 8 0 0 1-16 0V83.31L69.66 197.66a8 8 0 0 1-11.32-11.32L172.69 72H88a8 8 0 0 1 0-16h104a8 8 0 0 1 8 8Z" />
    </svg>
  );
}

/** 글자만 있는 버튼·링크. docs/specs/text-button.md */
export function TextButton({
  children,
  variant = 'accent',
  size = 'md',
  href,
  isExternal = false,
  isInline = false,
  iconStart,
  iconEnd,
  isDisabled,
  onPress,
  className,
  ref,
}: TextButtonProps) {
  const end = isExternal ? <ExternalIcon /> : iconEnd;
  const content = (
    <>
      {iconStart && <span className={styles.icon} aria-hidden="true">{iconStart}</span>}
      {children}
      {isExternal && <span className={styles.hidden}>(새 창에서 열림)</span>}
      {end && <span className={styles.icon} aria-hidden="true">{end}</span>}
    </>
  );
  const common = {
    className: cx(styles.root, className),
    'data-variant': variant,
    'data-size': isInline ? undefined : size,
    'data-inline': isInline || undefined,
  };

  if (href !== undefined) {
    return (
      <Link
        {...common}
        ref={ref as Ref<HTMLAnchorElement>}
        href={href}
        onPress={onPress}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
      >
        {content}
      </Link>
    );
  }
  return (
    <AriaButton {...common} ref={ref as Ref<HTMLButtonElement>} type="button" isDisabled={isDisabled} onPress={onPress}>
      {content}
    </AriaButton>
  );
}
