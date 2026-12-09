import type { ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './EmptyState.module.css';

export interface EmptyStateProps {
  /** Phosphor 아이콘(장식). 서비스 일러스트는 image로 */
  icon?: ReactNode;
  image?: ReactNode;
  /** 무슨 상황인지("아직 찜한 굿즈가 없어요") */
  title: string;
  /** 어떻게 하면 되는지 */
  description?: ReactNode;
  /** Button secondary 또는 TextButton 하나 */
  action?: ReactNode;
  /** 제목 요소 단계 */
  level?: 2 | 3 | 4;
  /** 검색 결과 없음처럼 상태가 바뀌어 나타나면 제목을 알린다 */
  announce?: boolean;
  className?: string;
}

/** 보여 줄 내용이 없을 때. docs/specs/empty-state.md */
export function EmptyState({ icon, image, title, description, action, level = 2, announce = false, className }: EmptyStateProps) {
  const H = `h${level}` as const;
  return (
    <div className={cx(styles.root, className)} role={announce ? 'status' : undefined}>
      {image ?? (icon && <span className={styles.icon} aria-hidden="true">{icon}</span>)}
      <H className={styles.title}>{title}</H>
      {description && <p className={styles.description}>{description}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
