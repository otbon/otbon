import { createContext, useContext, type ReactNode } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { XIcon } from '../icons/internal';
import { useOtbon } from '../theme';
import { withIcon } from '../utils/icon';
import { Press } from '../utils/Press';
import { useControllable } from '../utils/useControllable';

export type TagKey = string;

interface Ctx {
  mode: 'none' | 'single' | 'multiple';
  selected: Set<TagKey>;
  toggle: (k: TagKey) => void;
  onRemove?: (k: TagKey) => void;
}
const TagGroupContext = createContext<Ctx | null>(null);

export interface TagGroupProps {
  label: string;
  isLabelVisible?: boolean;
  children: ReactNode;
  selectionMode?: 'none' | 'single' | 'multiple';
  selectedKeys?: Set<TagKey>;
  defaultSelectedKeys?: Iterable<TagKey>;
  onSelectionChange?: (keys: Set<TagKey>) => void;
  onRemove?: (keys: Set<TagKey>) => void;
  /** false면 가로 스크롤(모바일 필터 줄). 앱 기본 */
  isWrapping?: boolean;
  disallowEmptySelection?: boolean;
}

/** 칩 묶음: 필터·입력값·해시태그. docs/specs/tag.md */
export function TagGroup({ label, isLabelVisible, children, selectionMode = 'none', selectedKeys, defaultSelectedKeys = [], onSelectionChange, onRemove, isWrapping = false, disallowEmptySelection }: TagGroupProps) {
  const { t, text } = useOtbon();
  const [sel, setSel] = useControllable<Set<TagKey>>(selectedKeys, new Set(defaultSelectedKeys), onSelectionChange);
  const toggle = (k: TagKey) => {
    if (selectionMode === 'none') return;
    const next = new Set(selectionMode === 'single' ? [] : sel);
    if (sel.has(k)) {
      if (disallowEmptySelection && sel.size === 1) return;
      next.delete(k);
    } else next.add(k);
    setSel(next);
  };
  const row = <View style={{ flexDirection: 'row', flexWrap: isWrapping ? 'wrap' : 'nowrap', gap: t.space.sm }}>{children}</View>;
  return (
    <View role={selectionMode === 'none' ? 'list' : 'group'} aria-label={label}>
      {isLabelVisible && <Text style={[text(t.input.label.type), { color: t.input.label.fg, marginBottom: t.input.label.gap }]}>{label}</Text>}
      <TagGroupContext.Provider value={{ mode: selectionMode, selected: sel, toggle, onRemove: onRemove ? (k) => onRemove(new Set([k])) : undefined }}>
        {isWrapping ? row : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: t.layout.margin.mobile }} style={{ marginHorizontal: -t.layout.margin.mobile }}>
            {row}
          </ScrollView>
        )}
      </TagGroupContext.Provider>
    </View>
  );
}

export interface TagProps {
  id: TagKey;
  children: string;
  icon?: ReactNode;
  isDisabled?: boolean;
  /** 고르지 않는 묶음에서 누르면(해시태그 → 목록) */
  onPress?: () => void;
}

export function Tag({ id, children, icon, isDisabled, onPress }: TagProps) {
  const { t, text } = useOtbon();
  const g = useContext(TagGroupContext);
  if (!g) throw new Error('[otbon] Tag는 TagGroup 안에 둔다.');
  const tg = t.tag;
  const selectable = g.mode !== 'none';
  const on = g.selected.has(id);
  const fg = isDisabled ? tg.color.fgDisabled : on ? tg.color.fgSelected : tg.color.fg;
  return (
    <Press
      pressScale={isDisabled ? undefined : t.motion.pressedScale}
      role={selectable ? (g.mode === 'single' ? 'radio' : 'checkbox') : onPress ? 'button' : undefined}
      aria-checked={selectable ? on : undefined}
      aria-disabled={isDisabled || undefined}
      disabled={isDisabled || (!selectable && !onPress)}
      onPress={() => (selectable ? g.toggle(id) : onPress?.())}
      hitSlop={(t.size.touchMin - tg.height) / 2}
      style={({ pressed, focusVisible }) => [
        {
          height: tg.height,
          paddingLeft: tg.paddingX,
          paddingRight: g.onRemove ? tg.paddingX / 2 : tg.paddingX,
          borderRadius: tg.radius,
          backgroundColor: on ? tg.color.bgSelected : tg.color.bg,
          flexDirection: 'row',
          alignItems: 'center',
          gap: tg.gap,
          overflow: 'hidden',
        },
        pressed && !isDisabled ? { opacity: 1 } : null,
        focusVisible ? { outlineWidth: t.focusRing.width, outlineOffset: t.focusRing.offset, outlineColor: t.color.border.focus, outlineStyle: 'solid' } : null,
      ]}
    >
      {({ pressed }) => (
        <>
          {pressed && !isDisabled && <View pointerEvents="none" style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: t.color.state.pressed }} />}
          {withIcon(icon, tg.icon, fg)}
          <Text style={[text(tg.type), { color: fg }]}>{children}</Text>
          {g.onRemove && (
            <Press role="button" aria-label="삭제" hitSlop={10} onPress={() => g.onRemove?.(id)} style={{ padding: 2 }}>
              <XIcon size={tg.icon} color={fg} />
            </Press>
          )}
        </>
      )}
    </Press>
  );
}
