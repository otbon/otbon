import type { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Badge } from '../Badge/Badge';
import { useOtbon } from '../theme';
import { withIcon } from '../utils/icon';
import { Press } from '../utils/Press';

export interface TabBarItem {
  id: string;
  label: string;
  icon: ReactNode;
  iconSelected?: ReactNode;
  badge?: number;
}

export interface TabBarProps {
  items: TabBarItem[];
  selectedId: string;
  onChange?: (id: string) => void;
  onReselect?: (id: string) => void;
}

/** 앱 맨 아래 주 메뉴. 라우터의 탭 막대 자리(Expo Router Tabs의 tabBar)에 넣는다. docs/specs/tab-bar.md */
export function TabBar({ items, selectedId, onChange, onReselect }: TabBarProps) {
  const { t, text } = useOtbon();
  const insets = useSafeAreaInsets();
  const tb = t.tabBar;
  return (
    <View role="tablist" style={{ flexDirection: 'row', height: tb.height + insets.bottom, paddingBottom: insets.bottom, borderTopWidth: t.borderWidth['1'], borderTopColor: tb.color.border, backgroundColor: tb.color.bg }}>
      {items.map((it, i) => {
        const on = it.id === selectedId;
        const fg = on ? tb.color.fgSelected : tb.color.fg;
        return (
          <Press
            key={it.id}
            role="tab"
            aria-selected={on}
            aria-label={it.badge ? `${it.label}, 새 소식 ${it.badge}개` : it.label}
            accessibilityHint={`${items.length}개 중 ${i + 1}번째`}
            onPress={() => (on ? onReselect?.(it.id) : onChange?.(it.id))}
            style={({ focusVisible }) => [{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: tb.gap }, focusVisible ? { outlineWidth: t.focusRing.width, outlineOffset: -t.focusRing.width, outlineColor: t.color.border.focus, outlineStyle: 'solid', borderRadius: t.radius.control } : null]}
          >
            {({ pressed }) => (
              <View style={{ alignItems: 'center', gap: tb.gap, opacity: pressed ? t.opacity['64'] : 1 }}>
                <View>
                  {withIcon(on ? (it.iconSelected ?? it.icon) : it.icon, tb.icon, fg)}
                  {!!it.badge && (
                    <View style={{ position: 'absolute', top: -t.space.xs, left: tb.icon - t.space.sm }}>
                      <Badge variant="count" count={it.badge} isOutlined />
                    </View>
                  )}
                </View>
                <Text numberOfLines={1} style={[text(tb.labelType, on ? String(t.fontWeight.semibold) : undefined), { color: fg }]}>
                  {it.label}
                </Text>
              </View>
            )}
          </Press>
        );
      })}
    </View>
  );
}
