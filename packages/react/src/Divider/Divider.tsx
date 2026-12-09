import { cx } from '../utils/cx';
import styles from './Divider.module.css';

export interface DividerProps {
  /** line 1px · thick 8px 띠(앱의 큰 구역 사이) */
  variant?: 'line' | 'thick';
  orientation?: 'horizontal' | 'vertical';
  /** 왼쪽을 비운다. list-icon·list-avatar는 ListItem 시작 요소 뒤부터 */
  inset?: 'sm' | 'md' | 'lg' | 'list-icon' | 'list-avatar';
  /** 내용 구역을 나누는 의미가 있으면 구분선으로 읽힌다. 기본은 장식(숨김) */
  isSemantic?: boolean;
  className?: string;
}

/** 구분선. docs/specs/divider.md */
export function Divider({ variant = 'line', orientation = 'horizontal', inset, isSemantic = false, className }: DividerProps) {
  const props = {
    className: cx(styles.root, className),
    'data-variant': variant,
    'data-orientation': orientation,
    'data-inset': inset,
  };
  if (isSemantic) {
    return orientation === 'horizontal' ? <hr {...props} /> : <div {...props} role="separator" aria-orientation="vertical" />;
  }
  return <div {...props} aria-hidden="true" />;
}
