import { useState } from 'react';
import { Button } from 'react-aria-components/Button';
import { CaretLeftIcon, CaretRightIcon } from '../icons/internal';
import { cx } from '../utils/cx';
import styles from './Pagination.module.css';

export interface PaginationProps {
  /** 전체 쪽 수 */
  pageCount: number;
  /** 지금 쪽(1부터) */
  value?: number;
  defaultValue?: number;
  onChange?: (page: number) => void;
  /** pages: 쪽 번호를 늘어놓는다(웹). compact: "3 / 12"와 이전·다음만(좁은 화면) */
  variant?: 'pages' | 'compact';
  /** 지금 쪽 양옆에 보일 번호 수. 기본 1 */
  siblingCount?: number;
  /** 스크린리더 이름. 기본 '페이지' */
  label?: string;
  className?: string;
}

/** 1 … 4 5 6 … 20처럼 보일 번호를 고른다. 첫·끝 쪽은 늘 보인다 */
export function pageItems(page: number, count: number, siblings = 1): (number | 'gap')[] {
  const total = siblings * 2 + 5; // 첫, 끝, 지금, 양옆, 줄임 둘
  if (count <= total) return Array.from({ length: count }, (_, i) => i + 1);
  const left = Math.max(page - siblings, 1);
  const right = Math.min(page + siblings, count);
  const showLeftGap = left > 3;
  const showRightGap = right < count - 2;
  const side = siblings * 2 + 3;
  if (!showLeftGap) return [...Array.from({ length: side }, (_, i) => i + 1), 'gap', count];
  if (!showRightGap) return [1, 'gap', ...Array.from({ length: side }, (_, i) => count - side + 1 + i)];
  return [1, 'gap', ...Array.from({ length: right - left + 1 }, (_, i) => left + i), 'gap', count];
}

/** 목록을 쪽으로 나눠 넘긴다. 앱에서는 더 불러오기(무한 스크롤)를 먼저 생각한다. docs/specs/pagination.md */
export function Pagination({ pageCount, value, defaultValue, onChange, variant = 'pages', siblingCount = 1, label = '페이지', className }: PaginationProps) {
  const [inner, setInner] = useState(defaultValue ?? 1);
  const page = Math.min(Math.max(value ?? inner, 1), Math.max(pageCount, 1));
  const go = (p: number) => {
    const next = Math.min(Math.max(p, 1), pageCount);
    if (next === page) return;
    if (value === undefined) setInner(next);
    onChange?.(next);
  };
  return (
    <nav aria-label={label} className={cx(styles.root, className)} data-variant={variant}>
      <Button className={styles.item} aria-label="이전 페이지" isDisabled={page <= 1} onPress={() => go(page - 1)}>
        <CaretLeftIcon />
      </Button>
      {variant === 'compact' ? (
        <span className={styles.count} aria-live="polite">
          <span className={styles.current}>{page}</span>
          <span aria-hidden="true"> / </span>
          <span className={styles.hidden}>쪽, 전체 </span>
          {pageCount}
          <span className={styles.hidden}>쪽</span>
        </span>
      ) : (
        <ol className={styles.list}>
          {pageItems(page, pageCount, siblingCount).map((p, i) =>
            p === 'gap' ? (
              <li key={`gap${i}`} className={styles.gap} aria-hidden="true">
                …
              </li>
            ) : (
              <li key={p}>
                <Button className={styles.item} aria-label={`${p}페이지`} aria-current={p === page ? 'page' : undefined} data-selected={p === page || undefined} onPress={() => go(p)}>
                  {p}
                </Button>
              </li>
            ),
          )}
        </ol>
      )}
      <Button className={styles.item} aria-label="다음 페이지" isDisabled={page >= pageCount} onPress={() => go(page + 1)}>
        <CaretRightIcon />
      </Button>
    </nav>
  );
}
