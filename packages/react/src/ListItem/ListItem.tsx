import type { CSSProperties, ReactNode } from 'react';
import { Button } from 'react-aria-components/Button';
import { Link } from 'react-aria-components/Link';
import { cx } from '../utils/cx';
import styles from './ListItem.module.css';

/** 목록. 개수와 위치를 스크린리더가 읽는다 */
export function List({ children, className, 'aria-label': ariaLabel }: { children: ReactNode; className?: string; 'aria-label'?: string }) {
  return (
    <ul className={cx(styles.list, className)} aria-label={ariaLabel}>
      {children}
    </ul>
  );
}

/** 이동 표시(Phosphor CaretRight) */
function CaretRight() {
  return (
    <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
      <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
    </svg>
  );
}

export interface ListItemProps {
  title: ReactNode;
  description?: ReactNode;
  /** 아이콘(24)·Avatar(md)·썸네일(48) */
  start?: ReactNode;
  /** 끝 요소 하나: 값 글자, Badge, 시간. href면 기본으로 오른쪽 꺾쇠가 붙는다 */
  end?: ReactNode;
  /** 있으면 이동 링크 */
  href?: string;
  /** 있으면 버튼 */
  onPress?: () => void;
  /** 지금 보고 있는 항목(사이드 메뉴 등) */
  isSelected?: boolean;
  isDisabled?: boolean;
  /** 설명 최대 줄 수, 넘으면 말줄임 */
  descriptionLines?: number;
  className?: string;
}

/** 목록의 한 줄. List 안에 둔다. 켜고 끄는 줄은 Switch를 그대로 줄로 쓴다. docs/specs/list-item.md */
export function ListItem({ title, description, start, end, href, onPress, isSelected, isDisabled, descriptionLines = 2, className }: ListItemProps) {
  const inner = (
    <>
      {start && <span className={styles.start} aria-hidden="true">{start}</span>}
      <span className={styles.text}>
        <span className={styles.title}>{title}</span>
        {description && (
          <span className={styles.description} style={{ '--_lines': descriptionLines } as CSSProperties}>
            {description}
          </span>
        )}
      </span>
      {end !== undefined ? (
        <span className={styles.end}>{end}</span>
      ) : (
        href !== undefined && (
          <span className={styles.chevron} aria-hidden="true">
            <CaretRight />
          </span>
        )
      )}
    </>
  );
  const common = {
    className: styles.row,
    'data-selected': isSelected || undefined,
  };
  let row: ReactNode;
  if (href !== undefined) {
    row = (
      <Link {...common} href={href} onPress={onPress} isDisabled={isDisabled} aria-current={isSelected ? 'page' : undefined}>
        {inner}
      </Link>
    );
  } else if (onPress) {
    row = (
      <Button {...common} onPress={onPress} isDisabled={isDisabled}>
        {inner}
      </Button>
    );
  } else {
    row = (
      <div {...common} data-disabled={isDisabled || undefined}>
        {inner}
      </div>
    );
  }
  return <li className={cx(styles.item, className)}>{row}</li>;
}
