import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Animated, Easing, Text, View, type LayoutRectangle } from 'react-native';
import { useOtbon } from '../theme';
import { withIcon } from '../utils/icon';
import { Press } from '../utils/Press';
import { useControllable } from '../utils/useControllable';

export interface SegmentedControlItem {
  id: string;
  label: string;
  icon?: ReactNode;
  isDisabled?: boolean;
}

export interface SegmentedControlProps {
  label: string;
  items: SegmentedControlItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  size?: 'sm' | 'md' | 'lg';
  isFitContent?: boolean;
  isDisabled?: boolean;
}

/** 2~5개 중 하나를 바로 고르는 버튼 묶음. 흰 손잡이가 미끄러진다. docs/specs/segmented-control.md */
export function SegmentedControl({ label, items, value, defaultValue, onChange, size = 'md', isFitContent, isDisabled }: SegmentedControlProps) {
  const { t, text } = useOtbon();
  const sc = t.segmentedControl;
  const sz = sc.size[size];
  const pad = sc.padding;
  const [v, setV] = useControllable(value, defaultValue ?? items.find((i) => !i.isDisabled)?.id ?? '', onChange);
  const layouts = useRef<Record<string, LayoutRectangle>>({});
  const left = useRef(new Animated.Value(0)).current;
  const width = useRef(new Animated.Value(0)).current;
  const [ready, setReady] = useState(false);
  const reduce = useRef(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled?.().then((r) => (reduce.current = r));
  }, []);
  const move = (id: string, animate: boolean) => {
    const l = layouts.current[id];
    if (!l) return;
    if (!animate || reduce.current) {
      left.setValue(l.x);
      width.setValue(l.width);
      return;
    }
    const cfg = { duration: t.motion.duration.normal, easing: Easing.bezier(...(t.motion.easing.standard as [number, number, number, number])), useNativeDriver: false };
    Animated.parallel([Animated.timing(left, { toValue: l.x, ...cfg }), Animated.timing(width, { toValue: l.width, ...cfg })]).start();
  };
  useEffect(() => {
    if (ready) move(v, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [v, ready]);
  const innerRadius = Math.max(0, sz.radius - pad);
  return (
    <View
      role="radiogroup"
      aria-label={label}
      aria-disabled={isDisabled || undefined}
      style={{ flexDirection: 'row', alignSelf: isFitContent ? 'flex-start' : 'stretch', height: sz.height, padding: pad, borderRadius: sz.radius, backgroundColor: sc.color.track }}
    >
      <Animated.View
        pointerEvents="none"
        style={{ position: 'absolute', top: pad, bottom: pad, left, width, borderRadius: innerRadius, backgroundColor: sc.color.thumb, boxShadow: isDisabled ? undefined : sc.elevation, opacity: ready ? 1 : 0 }}
      />
      {items.map((it) => {
        const on = it.id === v;
        const disabled = isDisabled || it.isDisabled;
        const fg = disabled ? t.color.fg.disabled : on ? sc.color.fgSelected : sc.color.fg;
        return (
          <Press
            key={it.id}
            role="radio"
            aria-checked={on}
            aria-label={it.label}
            aria-disabled={disabled || undefined}
            disabled={disabled}
            onPress={() => setV(it.id)}
            onLayout={(e) => {
              layouts.current[it.id] = e.nativeEvent.layout;
              if (it.id === v) {
                move(v, false);
                setReady(true);
              }
            }}
            style={({ focusVisible }) => [
              { flex: isFitContent ? undefined : 1, paddingHorizontal: t.space.md, borderRadius: innerRadius, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: t.space.xs },
              focusVisible ? { outlineWidth: t.focusRing.width, outlineOffset: -t.focusRing.width, outlineColor: t.color.border.focus, outlineStyle: 'solid' } : null,
            ]}
          >
            {({ pressed }) => (
              <>
                {withIcon(it.icon, t.size.icon.sm, fg)}
                <Text numberOfLines={1} style={[text(sz.type, String(on ? t.fontWeight.semibold : t.fontWeight.medium)), { color: fg, opacity: pressed && !on ? t.opacity['64'] : 1 }]}>
                  {it.label}
                </Text>
              </>
            )}
          </Press>
        );
      })}
    </View>
  );
}
