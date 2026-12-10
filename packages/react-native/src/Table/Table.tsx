import type { ReactNode } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { CaretDownIcon, CaretUpIcon, CheckIcon } from '../icons/internal';
import { useOtbon } from '../theme';
import { Press } from '../utils/Press';

export interface TableColumn<T> {
  key: string;
  label: string;
  align?: 'start' | 'center' | 'end';
  /** 열 폭(px). 앱은 표가 가로로 밀리므로 폭을 준다. 기본 120 */
  width?: number;
  isSortable?: boolean;
  render?: (row: T) => ReactNode;
  isRowHeader?: boolean;
}

export interface TableSort {
  column: string;
  direction: 'ascending' | 'descending';
}

export interface TableProps<T extends { id: string }> {
  label: string;
  columns: TableColumn<T>[];
  rows: T[];
  sort?: TableSort;
  onSortChange?: (sort: TableSort) => void;
  selectionMode?: 'none' | 'multiple';
  selectedKeys?: string[];
  onSelectionChange?: (keys: string[]) => void;
  onRowAction?: (id: string) => void;
  emptyState?: ReactNode;
}

/** 여러 줄·여러 열의 데이터 표. 앱은 가로로 밀어 본다. 좁은 화면에서는 ListItem이 먼저다. docs/specs/table.md */
export function Table<T extends { id: string }>({ label, columns, rows, sort, onSortChange, selectionMode = 'none', selectedKeys = [], onSelectionChange, onRowAction, emptyState }: TableProps<T>) {
  const { t, text } = useOtbon();
  const tb = t.table;
  const s = t.selection;
  const multiple = selectionMode === 'multiple';
  const rowHeader = columns.find((c) => c.isRowHeader)?.key ?? columns[0]?.key;
  const all = rows.length > 0 && rows.every((r) => selectedKeys.includes(r.id));
  const some = !all && rows.some((r) => selectedKeys.includes(r.id));
  const checkW = s.box + tb.paddingX * 2;
  const justify = (a?: string) => (a === 'end' ? 'flex-end' : a === 'center' ? 'center' : 'flex-start');
  const textAlign = (a?: string) => (a === 'end' ? 'right' : a === 'center' ? 'center' : 'left');

  const box = (on: boolean, partial: boolean, name: string, onPress: () => void) => (
    <Press role="checkbox" aria-checked={partial ? 'mixed' : on} aria-label={name} hitSlop={tb.paddingX / 2} onPress={onPress} style={{ width: checkW, alignItems: 'center', justifyContent: 'center' }}>
      <View
        style={{
          width: s.box,
          height: s.box,
          borderRadius: s.checkboxRadius,
          borderWidth: on || partial ? 0 : s.borderWidth,
          borderColor: s.color.border,
          backgroundColor: on || partial ? s.color.bgChecked : s.color.bg,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {on && <CheckIcon size={s.box * 0.7} color={s.color.mark} />}
        {partial && <View style={{ width: s.box * 0.5, height: 2, backgroundColor: s.color.mark }} />}
      </View>
    </Press>
  );

  return (
    <View role="table" aria-label={label} style={{ borderWidth: 1, borderColor: tb.color.border, borderRadius: tb.radius, overflow: 'hidden', backgroundColor: tb.color.bg }}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ minWidth: '100%' }}>
        <View style={{ flexGrow: 1 }}>
          <View role="row" style={{ flexDirection: 'row', minHeight: tb.headHeight, borderBottomWidth: 1, borderBottomColor: tb.color.border }}>
            {multiple && box(all, some, '모두 고르기', () => onSelectionChange?.(all ? [] : rows.map((r) => r.id)))}
            {columns.map((c) => {
              const active = sort?.column === c.key ? sort.direction : undefined;
              const content = (
                <View style={{ flexDirection: c.align === 'end' ? 'row-reverse' : 'row', alignItems: 'center', gap: t.space['2xs'] }}>
                  <Text style={[text(tb.headType, String(t.fontWeight.semibold)), { color: tb.color.head }]}>{c.label}</Text>
                  {c.isSortable &&
                    (active === 'descending' ? <CaretDownIcon size={tb.sortIcon} color={tb.color.head} /> : <View style={{ opacity: active ? 1 : 0.4 }}><CaretUpIcon size={tb.sortIcon} color={tb.color.head} /></View>)}
                </View>
              );
              const cellStyle = { width: c.width ?? 120, flexGrow: c === columns[0] ? 1 : 0, paddingHorizontal: tb.paddingX, paddingVertical: tb.headPaddingY, justifyContent: 'center' as const, alignItems: justify(c.align) as 'flex-start' };
              return c.isSortable ? (
                <Press
                  key={c.key}
                  role="columnheader"
                  aria-sort={active ?? 'none'}
                  aria-label={`${c.label}${active ? (active === 'ascending' ? ', 오름차순' : ', 내림차순') : ''}`}
                  onPress={() => onSortChange?.({ column: c.key, direction: active === 'ascending' ? 'descending' : 'ascending' })}
                  style={({ pressed }) => [cellStyle, pressed ? { backgroundColor: t.color.state.pressed } : null]}
                >
                  {content}
                </Press>
              ) : (
                <View key={c.key} role="columnheader" style={cellStyle}>
                  {content}
                </View>
              );
            })}
          </View>
          {rows.length === 0 && !!emptyState && (
            <View style={{ padding: t.space['2xl'], alignItems: 'center' }}>{typeof emptyState === 'string' ? <Text style={[text(tb.cellType), { color: t.color.fg.tertiary }]}>{emptyState}</Text> : emptyState}</View>
          )}
          {rows.map((row, i) => {
            const selected = selectedKeys.includes(row.id);
            const cells = columns.map((c) => {
              const v = c.render ? c.render(row) : String((row as Record<string, unknown>)[c.key] ?? '');
              return (
                <View key={c.key} role={c.key === rowHeader ? 'rowheader' : 'cell'} style={{ width: c.width ?? 120, flexGrow: c === columns[0] ? 1 : 0, paddingHorizontal: tb.paddingX, paddingVertical: tb.cellPaddingY, justifyContent: 'center' }}>
                  {typeof v === 'string' ? <Text style={[text(tb.cellType), { color: tb.color.cell, textAlign: textAlign(c.align), fontVariant: c.align === 'end' ? ['tabular-nums'] : undefined }]}>{v}</Text> : v}
                </View>
              );
            });
            const rowStyle = [{ flexDirection: 'row' as const, borderTopWidth: i ? 1 : 0, borderTopColor: tb.color.divider }, selected ? { backgroundColor: tb.color.rowSelected } : null];
            return onRowAction ? (
              <Press key={row.id} role="row" onPress={() => onRowAction(row.id)} style={({ pressed }) => [rowStyle, pressed && !selected ? { backgroundColor: t.color.state.pressed } : null]}>
                {multiple && box(selected, false, '고르기', () => onSelectionChange?.(selected ? selectedKeys.filter((k) => k !== row.id) : [...selectedKeys, row.id]))}
                {cells}
              </Press>
            ) : (
              <View key={row.id} role="row" style={rowStyle}>
                {multiple && box(selected, false, '고르기', () => onSelectionChange?.(selected ? selectedKeys.filter((k) => k !== row.id) : [...selectedKeys, row.id]))}
                {cells}
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}
