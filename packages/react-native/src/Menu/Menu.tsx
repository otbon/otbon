import { cloneElement, isValidElement, useState, type ReactElement, type ReactNode } from 'react';
import { Text, View } from 'react-native';
import { BottomSheet } from '../BottomSheet/BottomSheet';
import { CheckIcon } from '../icons/internal';
import { useOtbon } from '../theme';
import { withIcon } from '../utils/icon';
import { Press } from '../utils/Press';

export interface MenuItemData {
  id: string;
  label: string;
  icon?: ReactNode;
  end?: string;
  isDanger?: boolean;
  isDisabled?: boolean;
}
export interface MenuSectionData {
  id: string;
  title?: string;
  items: MenuItemData[];
}

export interface MenuProps {
  /** 여는 버튼. onPress가 메뉴 열기로 바뀐다 */
  trigger: ReactElement<{ onPress?: () => void }>;
  label: string;
  title?: string;
  items: Array<MenuItemData | MenuSectionData>;
  onAction?: (id: string) => void;
  selectionMode?: 'none' | 'single' | 'multiple';
  selectedKeys?: Iterable<string>;
  onSelectionChange?: (keys: Set<string>) => void;
}

const isSection = (x: MenuItemData | MenuSectionData): x is MenuSectionData => 'items' in x;

/** 행동 목록. 앱에서는 늘 BottomSheet로 연다(웹은 넓은 화면에서 팝오버). docs/specs/menu.md */
export function Menu({ trigger, label, title, items, onAction, selectionMode = 'none', selectedKeys, onSelectionChange }: MenuProps) {
  const { t, text } = useOtbon();
  const [open, setOpen] = useState(false);
  const m = t.menu;
  const selected = new Set(selectedKeys ?? []);
  const press = (it: MenuItemData) => {
    if (selectionMode !== 'none') {
      const next = new Set(selectionMode === 'single' ? [] : selected);
      if (selected.has(it.id) && selectionMode === 'multiple') next.delete(it.id);
      else next.add(it.id);
      onSelectionChange?.(next);
    }
    onAction?.(it.id);
    if (selectionMode !== 'multiple') setOpen(false);
  };
  const Row = ({ it }: { it: MenuItemData }) => {
    const on = selected.has(it.id);
    const fg = it.isDisabled ? m.color.itemFgDisabled : it.isDanger ? m.color.itemFgDanger : m.color.itemFg;
    return (
      <Press
        role={selectionMode === 'none' ? 'menuitem' : selectionMode === 'single' ? 'radio' : 'checkbox'}
        aria-checked={selectionMode === 'none' ? undefined : on}
        aria-disabled={it.isDisabled || undefined}
        disabled={it.isDisabled}
        onPress={() => press(it)}
        style={({ pressed }) => ({ minHeight: m.itemHeight, marginHorizontal: -t.bottomSheet.paddingX, paddingHorizontal: t.bottomSheet.paddingX, flexDirection: 'row', alignItems: 'center', gap: m.itemGap, backgroundColor: pressed ? t.color.state.pressed : 'transparent' })}
      >
        {withIcon(it.icon, m.icon, fg)}
        <Text style={[text(m.itemType), { flex: 1, color: fg }]}>{it.label}</Text>
        {it.end && <Text style={[text(m.sectionType), { color: t.color.fg.tertiary }]}>{it.end}</Text>}
        {on && <CheckIcon size={m.icon} color={m.color.itemCheck} />}
      </Press>
    );
  };
  return (
    <>
      {isValidElement(trigger) ? cloneElement(trigger, { onPress: () => setOpen(true) }) : trigger}
      <BottomSheet isOpen={open} onOpenChange={setOpen} title={title} accessibilityLabel={label}>
        <View role="menu" aria-label={label}>
          {items.map((x, i) =>
            isSection(x) ? (
              <View key={x.id} role="group" aria-label={x.title} style={i > 0 ? { marginTop: m.paddingY, paddingTop: m.paddingY, borderTopWidth: t.borderWidth['1'], borderTopColor: t.color.border.subtle } : undefined}>
                {x.title && <Text style={[text(m.sectionType), { color: m.color.section, paddingVertical: t.space.xs }]}>{x.title}</Text>}
                {x.items.map((it) => (
                  <Row key={it.id} it={it} />
                ))}
              </View>
            ) : (
              <Row key={x.id} it={x} />
            ),
          )}
        </View>
      </BottomSheet>
    </>
  );
}
