import type { ReactNode } from 'react';
import { Cell, Column, Row, Table as AriaTable, TableBody, TableHeader } from 'react-aria-components/Table';
import { Checkbox } from 'react-aria-components/Checkbox';
import type { Selection, SortDescriptor } from 'react-aria-components/Table';
import { CaretDownIcon, CaretUpIcon, CheckIcon, MinusIcon } from '../icons/internal';
import { cx } from '../utils/cx';
import styles from './Table.module.css';

/** 폭을 정하지 않은 열의 최소 폭. 앱(RN·Flutter)의 기본 열 폭과 같다 */
const MIN_COL = 120;

export interface TableColumn<T> {
  key: string;
  label: string;
  /** 숫자·금액은 end */
  align?: 'start' | 'center' | 'end';
  /** px 또는 '30%'. 없으면 나눠 갖는다 */
  width?: number | string;
  isSortable?: boolean;
  /** 칸 내용. 없으면 row[key] */
  render?: (row: T) => ReactNode;
  /** 첫 열처럼 줄의 이름이 되는 열(스크린리더가 줄 이름으로 읽는다) */
  isRowHeader?: boolean;
}

export interface TableSort {
  column: string;
  direction: 'ascending' | 'descending';
}

export interface TableProps<T extends { id: string }> {
  /** 표 이름(스크린리더). 화면 제목이 있으면 그 글자 */
  label: string;
  columns: TableColumn<T>[];
  rows: T[];
  /** 정렬 상태. 정렬은 쓰는 쪽이 해서 rows로 넘긴다 */
  sort?: TableSort;
  onSortChange?: (sort: TableSort) => void;
  /** multiple: 줄 앞 체크박스 */
  selectionMode?: 'none' | 'multiple';
  selectedKeys?: string[];
  onSelectionChange?: (keys: string[]) => void;
  /** 줄을 눌러 들어가기 */
  onRowAction?: (id: string) => void;
  /** 줄이 없을 때 */
  emptyState?: ReactNode;
  className?: string;
}

/** 여러 줄·여러 열의 데이터 표(주문 목록, 정산 내역). 앱의 좁은 화면에서는 ListItem이 먼저다. docs/specs/table.md */
export function Table<T extends { id: string }>({
  label,
  columns,
  rows,
  sort,
  onSortChange,
  selectionMode = 'none',
  selectedKeys,
  onSelectionChange,
  onRowAction,
  emptyState,
  className,
}: TableProps<T>) {
  const multiple = selectionMode === 'multiple';
  const rowHeader = columns.find((c) => c.isRowHeader)?.key ?? columns[0]?.key;
  return (
    <div className={cx(styles.wrap, className)}>
      <AriaTable
        aria-label={label}
        className={styles.table}
        selectionMode={multiple ? 'multiple' : 'none'}
        selectionBehavior="toggle"
        selectedKeys={selectedKeys}
        onSelectionChange={onSelectionChange ? (keys: Selection) => onSelectionChange(keys === 'all' ? rows.map((r) => r.id) : [...keys].map(String)) : undefined}
        sortDescriptor={sort ? ({ column: sort.column, direction: sort.direction } as SortDescriptor) : undefined}
        onSortChange={onSortChange ? (d) => onSortChange({ column: String(d.column), direction: d.direction }) : undefined}
        onRowAction={onRowAction ? (key) => onRowAction(String(key)) : undefined}
      >
        <TableHeader className={styles.head}>
          {multiple && (
            <Column className={cx(styles.th, styles.check)}>
              <Box slot="selection" />
            </Column>
          )}
          {columns.map((c) => (
            <Column
              key={c.key}
              id={c.key}
              isRowHeader={c.key === rowHeader}
              allowsSorting={c.isSortable}
              className={styles.th}
              data-align={c.align ?? 'start'}
              // 좁은 화면에서 열이 글자 하나 폭까지 줄지 않게, 폭을 정하지 않은 열도 120은 지킨다(넘치면 표 안에서 가로 스크롤)
              style={{ width: c.width, minWidth: typeof c.width === 'number' ? c.width : MIN_COL }}
            >
              {({ sortDirection }) => (
                <span className={styles.headInner}>
                  {c.label}
                  {c.isSortable && (
                    <span className={styles.sort} data-active={sortDirection ? true : undefined} aria-hidden="true">
                      {sortDirection === 'descending' ? <CaretDownIcon /> : <CaretUpIcon />}
                    </span>
                  )}
                </span>
              )}
            </Column>
          ))}
        </TableHeader>
        <TableBody className={styles.body} items={rows} renderEmptyState={emptyState ? () => <div className={styles.empty}>{emptyState}</div> : undefined}>
          {(row) => (
            <Row id={row.id} className={styles.tr} data-action={onRowAction ? true : undefined}>
              {multiple && (
                <Cell className={cx(styles.td, styles.check)}>
                  <Box slot="selection" />
                </Cell>
              )}
              {columns.map((c) => (
                <Cell key={c.key} className={styles.td} data-align={c.align ?? 'start'}>
                  {c.render ? c.render(row) : String((row as Record<string, unknown>)[c.key] ?? '')}
                </Cell>
              ))}
            </Row>
          )}
        </TableBody>
      </AriaTable>
    </div>
  );
}

/** 표 안 체크박스(줄 고르기·모두 고르기) */
function Box({ slot }: { slot: string }) {
  return (
    <Checkbox slot={slot} className={styles.box}>
      {({ isSelected, isIndeterminate }) => (
        <span className={styles.boxMark} data-on={isSelected || isIndeterminate || undefined} aria-hidden="true">
          {isIndeterminate ? <MinusIcon /> : isSelected ? <CheckIcon /> : null}
        </span>
      )}
    </Checkbox>
  );
}
