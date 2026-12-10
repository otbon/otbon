import type { ReactNode } from 'react';
import { cx } from '../utils/cx';
import styles from './Timeline.module.css';

export interface TimelineItem {
  id: string;
  title: string;
  description?: ReactNode;
  /** "12월 10일 오후 2:14" */
  time?: string;
}

export interface TimelineProps {
  /** 일어난 순서의 기록. order에 맞춰 넘긴다 */
  items: TimelineItem[];
  /** newest: 최근이 위(배송 조회·거래 기록). oldest: 처음이 위 */
  order?: 'newest' | 'oldest';
  /** 스크린리더 이름 */
  label?: string;
  className?: string;
}

/** 시간 순서로 일어난 일의 기록(배송 조회, 처리 내역). 앞으로 남은 단계가 있으면 Stepper. docs/specs/timeline.md */
export function Timeline({ items, order = 'newest', label, className }: TimelineProps) {
  const latest = order === 'newest' ? 0 : items.length - 1;
  return (
    <ol className={cx(styles.root, className)} aria-label={label}>
      {items.map((item, i) => (
        <li key={item.id} className={styles.item} data-latest={i === latest || undefined} aria-current={i === latest ? 'step' : undefined}>
          <span className={styles.marker} aria-hidden="true">
            <span className={styles.dot} />
            {i < items.length - 1 && <span className={styles.line} />}
          </span>
          <div className={styles.body}>
            <span className={styles.title}>{item.title}</span>
            {item.description && <div className={styles.description}>{item.description}</div>}
            {item.time && <span className={styles.time}>{item.time}</span>}
          </div>
        </li>
      ))}
    </ol>
  );
}
