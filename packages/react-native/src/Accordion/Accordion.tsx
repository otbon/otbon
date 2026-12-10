import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Animated, Easing, Text, View } from 'react-native';
import { CaretDownIcon } from '../icons/internal';
import { useOtbon } from '../theme';
import { Press } from '../utils/Press';

export interface AccordionItem {
  id: string;
  title: string;
  description?: string;
  content: ReactNode;
  isDisabled?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  /** 여러 개를 함께 펼칠 수 있다. 기본은 하나만 */
  allowsMultipleExpanded?: boolean;
  expandedKeys?: string[];
  defaultExpandedKeys?: string[];
  onExpandedChange?: (keys: string[]) => void;
  variant?: 'inline' | 'separated';
}

/** 제목을 누르면 내용이 펼쳐지는 목록(자주 묻는 질문, 약관). docs/specs/accordion.md */
export function Accordion({ items, allowsMultipleExpanded, expandedKeys, defaultExpandedKeys, onExpandedChange, variant = 'inline' }: AccordionProps) {
  const { t } = useOtbon();
  const [inner, setInner] = useState<string[]>(defaultExpandedKeys ?? []);
  const keys = expandedKeys ?? inner;
  const toggle = (id: string) => {
    const open = keys.includes(id);
    const next = open ? keys.filter((k) => k !== id) : allowsMultipleExpanded ? [...keys, id] : [id];
    if (expandedKeys === undefined) setInner(next);
    onExpandedChange?.(next);
  };
  const a = t.accordion;
  const separated = variant === 'separated';
  return (
    <View style={{ gap: separated ? a.separatedGap : 0 }}>
      {items.map((item, i) => (
        <View
          key={item.id}
          style={
            separated
              ? { borderWidth: 1, borderColor: a.color.border, borderRadius: a.separatedRadius, overflow: 'hidden' }
              : i > 0
                ? { borderTopWidth: 1, borderTopColor: a.color.divider }
                : undefined
          }
        >
          <Row item={item} isExpanded={keys.includes(item.id)} onToggle={() => toggle(item.id)} />
        </View>
      ))}
    </View>
  );
}

function Row({ item, isExpanded, onToggle }: { item: AccordionItem; isExpanded: boolean; onToggle: () => void }) {
  const { t, text } = useOtbon();
  const a = t.accordion;
  const [h, setH] = useState(0);
  const anim = useRef(new Animated.Value(isExpanded ? 1 : 0)).current;
  const reduce = useRef(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled?.().then((r) => (reduce.current = r));
  }, []);
  useEffect(() => {
    Animated.timing(anim, { toValue: isExpanded ? 1 : 0, duration: reduce.current ? 0 : a.duration, easing: Easing.bezier(...(t.motion.easing.standard as [number, number, number, number])), useNativeDriver: false }).start();
  }, [isExpanded, anim, a.duration, t.motion.easing.standard]);
  const disabled = item.isDisabled;
  const fg = disabled ? t.color.fg.disabled : a.color.title;
  return (
    <>
      <Press
        role="button"
        aria-expanded={isExpanded}
        aria-disabled={disabled || undefined}
        disabled={disabled}
        onPress={onToggle}
        style={({ pressed, hovered, focusVisible }) => [
          { flexDirection: 'row', alignItems: 'center', gap: a.gap, minHeight: t.size.touchMin, paddingHorizontal: a.paddingX, paddingVertical: a.paddingY },
          pressed ? { backgroundColor: t.color.state.pressed } : hovered ? { backgroundColor: t.color.state.hover } : null,
          focusVisible ? { outlineWidth: t.focusRing.width, outlineOffset: -t.focusRing.width, outlineColor: t.color.border.focus, outlineStyle: 'solid' } : null,
        ]}
      >
        <View role="heading" style={{ flex: 1, gap: t.space['2xs'] }}>
          <Text style={[text(a.titleType), { color: fg }]}>{item.title}</Text>
          {!!item.description && <Text style={[text(a.descriptionType), { color: disabled ? t.color.fg.disabled : a.color.description }]}>{item.description}</Text>}
        </View>
        <Animated.View style={{ transform: [{ rotate: anim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] }) }] }}>
          <CaretDownIcon size={a.icon} color={disabled ? t.color.fg.disabled : a.color.icon} />
        </Animated.View>
      </Press>
      <Animated.View
        style={{ height: anim.interpolate({ inputRange: [0, 1], outputRange: [0, h] }), overflow: 'hidden' }}
        importantForAccessibility={isExpanded ? 'auto' : 'no-hide-descendants'}
        accessibilityElementsHidden={!isExpanded}
      >
        {/* 펼친 높이를 재려고 안쪽은 늘 제 높이로 그린다 */}
        <View onLayout={(e) => setH(e.nativeEvent.layout.height)} style={{ position: 'absolute', top: 0, left: 0, right: 0, paddingHorizontal: a.paddingX, paddingBottom: a.paddingY }}>
          {typeof item.content === 'string' ? <Text style={[text(a.contentType), { color: a.color.content }]}>{item.content}</Text> : item.content}
        </View>
      </Animated.View>
    </>
  );
}
