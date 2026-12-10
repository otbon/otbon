import { useState } from 'react';
import { Text, View } from 'react-native';
import { CaretLeftIcon, CaretRightIcon } from '../icons/internal';
import { useOtbon } from '../theme';
import { Press } from '../utils/Press';

export interface PaginationProps {
  pageCount: number;
  /** 지금 쪽(1부터) */
  value?: number;
  defaultValue?: number;
  onChange?: (page: number) => void;
  /** 앱 기본은 compact("3 / 12") */
  variant?: 'pages' | 'compact';
  siblingCount?: number;
  label?: string;
}

/** 1 … 4 5 6 … 20처럼 보일 번호를 고른다(웹과 같은 규칙) */
export function pageItems(page: number, count: number, siblings = 1): (number | 'gap')[] {
  const total = siblings * 2 + 5;
  if (count <= total) return Array.from({ length: count }, (_, i) => i + 1);
  const left = Math.max(page - siblings, 1);
  const right = Math.min(page + siblings, count);
  const side = siblings * 2 + 3;
  if (left <= 3) return [...Array.from({ length: side }, (_, i) => i + 1), 'gap', count];
  if (right >= count - 2) return [1, 'gap', ...Array.from({ length: side }, (_, i) => count - side + 1 + i)];
  return [1, 'gap', ...Array.from({ length: right - left + 1 }, (_, i) => left + i), 'gap', count];
}

/** 목록을 쪽으로 나눠 넘긴다. 앱에서는 더 불러오기를 먼저 생각한다. docs/specs/pagination.md */
export function Pagination({ pageCount, value, defaultValue, onChange, variant = 'compact', siblingCount = 1, label = '페이지' }: PaginationProps) {
  const { t, text } = useOtbon();
  const p = t.pagination;
  const [inner, setInner] = useState(defaultValue ?? 1);
  const page = Math.min(Math.max(value ?? inner, 1), Math.max(pageCount, 1));
  const go = (n: number) => {
    const next = Math.min(Math.max(n, 1), pageCount);
    if (next === page) return;
    if (value === undefined) setInner(next);
    onChange?.(next);
  };
  const type = text(p.type);
  // 번호형이 폭에 들지 않으면 옆 번호를 줄이고, 그래도 안 되면 "3 / 12"로
  const [avail, setAvail] = useState(Infinity);
  const widthOf = (sib: number) => {
    const items = pageItems(page, pageCount, sib);
    const gaps = items.filter((n) => n === 'gap').length;
    return (items.length - gaps + 2) * p.item + gaps * t.space.lg + (items.length + 1) * p.gap;
  };
  let mode = variant;
  let siblings = siblingCount;
  if (mode === 'pages') {
    while (siblings > 0 && widthOf(siblings) > avail) siblings--;
    if (widthOf(siblings) > avail) mode = 'compact';
  }

  const item = (key: string, content: (fg: string) => React.ReactNode, a11y: { label: string; current?: boolean; disabled?: boolean }, onPress: () => void) => (
    <Press
      key={key}
      role="button"
      aria-label={a11y.label}
      aria-current={a11y.current ? 'page' : undefined}
      aria-selected={a11y.current || undefined}
      aria-disabled={a11y.disabled || undefined}
      disabled={a11y.disabled}
      onPress={onPress}
      style={({ pressed, hovered, focusVisible }) => [
        { minWidth: p.item, height: p.item, paddingHorizontal: t.space.xs, borderRadius: p.radius, alignItems: 'center', justifyContent: 'center' },
        a11y.current ? { backgroundColor: p.color.bgSelected } : pressed ? { backgroundColor: t.color.state.pressed } : hovered ? { backgroundColor: t.color.state.hover } : null,
        focusVisible ? { outlineWidth: t.focusRing.width, outlineOffset: t.focusRing.offset, outlineColor: t.color.border.focus, outlineStyle: 'solid' } : null,
      ]}
    >
      {content(a11y.disabled ? p.color.fgDisabled : a11y.current ? p.color.fgSelected : p.color.fg)}
    </Press>
  );

  return (
    <View role="navigation" aria-label={label} onLayout={(e) => setAvail(e.nativeEvent.layout.width)} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: p.gap }}>
      {item('prev', (fg) => <CaretLeftIcon size={p.icon} color={fg} />, { label: '이전 페이지', disabled: page <= 1 }, () => go(page - 1))}
      {mode === 'compact' ? (
        <Text aria-label={`${pageCount}쪽 중 ${page}쪽`} style={[type, { color: p.color.fg, minWidth: t.size.control.lg, textAlign: 'center', paddingHorizontal: t.space.sm, fontVariant: ['tabular-nums'] }]}>
          <Text style={{ color: p.color.fgSelected, fontWeight: String(t.fontWeight.semibold) as never }}>{page}</Text> / {pageCount}
        </Text>
      ) : (
        pageItems(page, pageCount, siblings).map((n, i) =>
          n === 'gap' ? (
            <Text key={`gap${i}`} aria-hidden style={[type, { color: p.color.fg, minWidth: t.space.lg, textAlign: 'center' }]}>
              …
            </Text>
          ) : (
            item(String(n), (fg) => <Text style={[text(p.type, n === page ? String(t.fontWeight.semibold) : undefined), { color: fg, fontVariant: ['tabular-nums'] }]}>{n}</Text>, { label: `${n}페이지`, current: n === page }, () => go(n))
          ),
        )
      )}
      {item('next', (fg) => <CaretRightIcon size={p.icon} color={fg} />, { label: '다음 페이지', disabled: page >= pageCount }, () => go(page + 1))}
    </View>
  );
}
