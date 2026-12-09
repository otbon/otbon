import type { ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Badge.module.css';

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info';

export interface BadgeProps {
  /** label: 연한 면 + 글자 · count: 빨간 숫자 · dot: 점 */
  variant?: 'label' | 'count' | 'dot';
  /** label의 색 */
  tone?: BadgeTone;
  /** count의 숫자. 0이면 그리지 않는다 */
  count?: number;
  /** 넘으면 "99+" */
  max?: number;
  children?: ReactNode;
  /** 아이콘·Avatar 위에 붙일 때 바탕색 테두리 */
  isOutlined?: boolean;
  className?: string;
}

/**
 * 누를 수 없는 작은 표시. docs/specs/badge.md
 * count·dot은 눈에만 보이므로, 붙은 요소의 이름에 "새 알림 3개"처럼 넣는다.
 */
export function Badge({ variant = 'label', tone = 'neutral', count, max = 99, children, isOutlined, className }: BadgeProps) {
  if (variant === 'count' && (!count || count <= 0)) return null;
  const content = variant === 'count' ? (count! > max ? `${max}+` : String(count)) : variant === 'dot' ? null : children;
  return (
    <span
      className={cx(styles.root, className)}
      data-variant={variant}
      data-tone={variant === 'label' ? tone : undefined}
      data-outlined={isOutlined || undefined}
      aria-hidden={variant === 'label' ? undefined : true}
    >
      {content}
    </span>
  );
}
