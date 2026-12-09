import type { ReactNode } from 'react';

/** 항목 식별자(React Aria의 Key와 같다) */
export type TagKey = string | number;
import { Button, Label, Tag as AriaTag, TagGroup as AriaTagGroup, TagList } from 'react-aria-components/TagGroup';
import { fieldStyles } from '../Field/Field';
import { XIcon } from '../icons/internal';
import { cx } from '../utils/cx';
import styles from './Tag.module.css';

export interface TagGroupProps {
  /** 묶음 이름. 기본은 스크린리더만 읽는다 */
  label: string;
  isLabelVisible?: boolean;
  children: ReactNode;
  /** 필터: single(하나만) · multiple(여럿). 없으면 고르지 않는 묶음(입력값·이동) */
  selectionMode?: 'none' | 'single' | 'multiple';
  selectedKeys?: Iterable<TagKey>;
  defaultSelectedKeys?: Iterable<TagKey>;
  onSelectionChange?: (keys: Set<TagKey>) => void;
  /** 주면 각 Tag에 지우기 버튼이 생긴다 */
  onRemove?: (keys: Set<TagKey>) => void;
  /** 웹 줄바꿈(기본). false면 가로 스크롤(모바일 필터 줄) */
  isWrapping?: boolean;
  /** 하나만 고르는 필터에서 고른 것을 다시 눌러도 해제되지 않게 */
  disallowEmptySelection?: boolean;
  className?: string;
}

/** 누르거나 고를 수 있는 알약 묶음. docs/specs/tag.md */
export function TagGroup({
  label,
  isLabelVisible,
  children,
  selectionMode = 'none',
  selectedKeys,
  defaultSelectedKeys,
  onSelectionChange,
  onRemove,
  isWrapping = true,
  disallowEmptySelection,
  className,
}: TagGroupProps) {
  return (
    <AriaTagGroup
      selectionMode={selectionMode}
      selectedKeys={selectedKeys}
      defaultSelectedKeys={defaultSelectedKeys}
      onSelectionChange={onSelectionChange ? (keys) => onSelectionChange(new Set(keys === 'all' ? [] : keys)) : undefined}
      onRemove={onRemove}
      disallowEmptySelection={disallowEmptySelection}
      className={cx(styles.group, className)}
    >
      <Label className={isLabelVisible ? fieldStyles.label : fieldStyles.hidden}>{label}</Label>
      <TagList className={styles.list} data-wrap={String(isWrapping)}>
        {children}
      </TagList>
    </AriaTagGroup>
  );
}

export interface TagProps {
  id: TagKey;
  children: string;
  icon?: ReactNode;
  /** 주면 링크(해시태그 → 목록) */
  href?: string;
  isDisabled?: boolean;
  className?: string;
}

export function Tag({ id, children, icon, href, isDisabled, className }: TagProps) {
  return (
    <AriaTag id={id} textValue={children} href={href} isDisabled={isDisabled} className={cx(styles.tag, className)}>
      {({ allowsRemoving }) => (
        <>
          {icon && <span className={styles.icon} aria-hidden="true">{icon}</span>}
          {children}
          {allowsRemoving && (
            <Button slot="remove" className={styles.remove} aria-label="삭제">
              <XIcon />
            </Button>
          )}
        </>
      )}
    </AriaTag>
  );
}
