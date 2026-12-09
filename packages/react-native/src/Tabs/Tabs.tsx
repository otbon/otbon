import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { Animated, ScrollView, Text, View, type LayoutRectangle } from 'react-native';
import { useOtbon } from '../theme';
import { Press } from '../utils/Press';
import { useControllable } from '../utils/useControllable';

export interface TabsItem {
  id: string;
  label: string;
  count?: number;
  isDisabled?: boolean;
}

export interface TabsProps {
  items: TabsItem[];
  selectedId?: string;
  defaultSelectedId?: string;
  onChange?: (id: string) => void;
  variant?: 'fixed' | 'scrollable';
  size?: 'md' | 'sm';
  accessibilityLabel?: string;
  children?: ReactNode;
}

const TabsContext = createContext<string>('');

/** 한 화면 안의 탭. 모든 탭을 굵게 두고 색으로 선택, 표시줄은 미끄러진다. docs/specs/tabs.md */
export function Tabs({ items, selectedId, defaultSelectedId, onChange, variant = 'fixed', size = 'md', accessibilityLabel, children }: TabsProps) {
  const { t, text } = useOtbon();
  const tb = t.tabs;
  const [sel, setSel] = useControllable(selectedId, defaultSelectedId ?? items.find((i) => !i.isDisabled)?.id ?? '', onChange);
  const layouts = useRef<Record<string, LayoutRectangle>>({});
  const x = useRef(new Animated.Value(0)).current;
  const w = useRef(new Animated.Value(0)).current;
  const [ready, setReady] = useState(false);
  const inset = variant === 'fixed' ? tb.paddingX : 0;
  const move = (id: string, animate: boolean) => {
    const l = layouts.current[id];
    if (!l) return;
    const to = { x: l.x + inset, w: l.width - inset * 2 };
    if (!animate) {
      x.setValue(to.x);
      w.setValue(to.w);
      return;
    }
    Animated.parallel([Animated.timing(x, { toValue: to.x, duration: t.motion.duration.normal, useNativeDriver: false }), Animated.timing(w, { toValue: to.w, duration: t.motion.duration.normal, useNativeDriver: false })]).start();
  };
  useEffect(() => {
    if (ready) move(sel, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sel, ready]);
  const type = size === 'sm' ? tb.typeSm : tb.type;
  const row = (
    <View role="tablist" aria-label={accessibilityLabel} style={{ flexDirection: 'row', paddingHorizontal: variant === 'scrollable' ? tb.listPaddingX : 0 }}>
      {items.map((it) => {
        const on = it.id === sel;
        return (
          <Press
            key={it.id}
            role="tab"
            aria-selected={on}
            aria-disabled={it.isDisabled || undefined}
            aria-label={it.count !== undefined ? `${it.label} ${it.count}` : undefined}
            disabled={it.isDisabled}
            onLayout={(e) => {
              layouts.current[it.id] = e.nativeEvent.layout;
              if (it.id === sel) {
                move(sel, false);
                setReady(true);
              }
            }}
            onPress={() => setSel(it.id)}
            style={({ focusVisible }) => [{ flex: variant === 'fixed' ? 1 : undefined, minHeight: size === 'sm' ? tb.heightSm : tb.height, paddingHorizontal: tb.paddingX, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: t.space.xs }, focusVisible ? { outlineWidth: t.focusRing.width, outlineOffset: -t.focusRing.width, outlineColor: t.color.border.focus, outlineStyle: 'solid' } : null]}
          >
            {({ pressed }) => (
              <>
                <Text numberOfLines={1} style={[text(type), { color: it.isDisabled ? t.color.fg.disabled : on ? tb.color.fgSelected : tb.color.fg, opacity: pressed ? t.opacity['64'] : 1 }]}>
                  {it.label}
                </Text>
                {it.count !== undefined && <Text style={[text(type), { color: t.color.fg.tertiary }]}>{it.count.toLocaleString('ko-KR')}</Text>}
              </>
            )}
          </Press>
        );
      })}
      <Animated.View pointerEvents="none" style={{ position: 'absolute', bottom: 0, height: tb.indicator, left: x, width: w, backgroundColor: tb.color.indicator, opacity: ready ? 1 : 0 }} />
    </View>
  );
  return (
    <TabsContext.Provider value={sel}>
      <View style={{ borderBottomWidth: t.borderWidth['1'], borderBottomColor: tb.color.border }}>
        {variant === 'scrollable' ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {row}
          </ScrollView>
        ) : (
          row
        )}
      </View>
      {children}
    </TabsContext.Provider>
  );
}

/** 선택된 탭의 내용만 그린다 */
export function TabPanel({ id, children }: { id: string; children?: ReactNode }) {
  const sel = useContext(TabsContext);
  if (sel !== id) return null;
  return <View role="tabpanel">{children}</View>;
}
