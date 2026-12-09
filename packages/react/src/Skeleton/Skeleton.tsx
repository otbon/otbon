import type { CSSProperties } from 'react';
import { cx } from '../utils/cx';
import styles from './Skeleton.module.css';

export interface SkeletonProps {
  /** text: 글자 줄 · rect: 이미지·카드 · circle: Avatar */
  variant?: 'text' | 'rect' | 'circle';
  width?: number | string;
  height?: number | string;
  /** text의 줄 수. 마지막 줄은 60% */
  lines?: number;
  /** 대신하는 요소의 모서리(예: 'var(--ob-radius-thumbnail)') */
  radius?: string;
  className?: string;
}

const size = (v: number | string | undefined) => (typeof v === 'number' ? `${v}px` : v);

/**
 * 불러오는 동안 자리를 잡는 덩어리. 스크린리더에서는 숨기고,
 * 불러오는 영역 전체에 aria-busy="true"를 둔다. docs/specs/skeleton.md
 */
export function Skeleton({ variant = 'text', width, height, lines = 1, radius, className }: SkeletonProps) {
  const style: CSSProperties = { width: size(width) ?? (variant === 'text' ? '100%' : undefined), height: size(height), borderRadius: radius };
  if (variant === 'circle' && width !== undefined && height === undefined) style.height = size(width);
  const one = (key?: number) => <span key={key} className={cx(styles.root, className)} data-variant={variant} style={style} aria-hidden="true" />;
  if (variant === 'text' && lines > 1) {
    return (
      <span className={styles.lines} aria-hidden="true">
        {Array.from({ length: lines }, (_, i) => one(i))}
      </span>
    );
  }
  return one();
}
