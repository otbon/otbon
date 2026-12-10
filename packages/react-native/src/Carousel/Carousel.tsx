import { Children, useEffect, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, ScrollView, Text, View, type NativeScrollEvent, type NativeSyntheticEvent, type ScrollViewInstance } from 'react-native';
import { useOtbon } from '../theme';
import { Press } from '../utils/Press';

export interface CarouselProps {
  /** 무엇을 넘겨 보는지. 스크린리더 이름 */
  label: string;
  children: ReactNode;
  value?: number;
  defaultValue?: number;
  onChange?: (index: number) => void;
  indicator?: 'dots' | 'counter' | 'none';
  /** 다음 장이 조금 보이게 */
  isPeek?: boolean;
}

/** 가로로 넘겨 보는 슬라이드. 한 장씩 멈춘다. 자동 넘김은 없다. docs/specs/carousel.md */
export function Carousel({ label, children, value, defaultValue, onChange, indicator = 'dots', isPeek }: CarouselProps) {
  const { t, text } = useOtbon();
  const c = t.carousel;
  const slides = Children.toArray(children);
  const count = slides.length;
  const [width, setWidth] = useState(0);
  const [inner, setInner] = useState(defaultValue ?? 0);
  const index = Math.min(Math.max(value ?? inner, 0), Math.max(count - 1, 0));
  const scroll = useRef<ScrollViewInstance>(null);
  const reduce = useRef(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled?.().then((r) => (reduce.current = r));
  }, []);
  const slideW = isPeek ? width - c.peek - c.gap : width;
  const step = slideW + c.gap;

  const set = (i: number) => {
    const next = Math.min(Math.max(i, 0), count - 1);
    if (next === index) return;
    if (value === undefined) setInner(next);
    onChange?.(next);
  };
  const go = (i: number) => {
    const next = Math.min(Math.max(i, 0), count - 1);
    scroll.current?.scrollTo({ x: next * step, animated: !reduce.current });
    set(next);
  };
  // 바깥에서 value를 바꾸면 그 장으로
  useEffect(() => {
    if (width) scroll.current?.scrollTo({ x: index * step, animated: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width]);
  const onEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => set(Math.round(e.nativeEvent.contentOffset.x / (step || 1)));

  return (
    <View aria-label={label} style={{ gap: t.space.md }}>
      <View onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
        {width > 0 && (
          <ScrollView
            ref={scroll}
            horizontal
            showsHorizontalScrollIndicator={false}
            decelerationRate="fast"
            snapToInterval={step}
            snapToAlignment="start"
            disableIntervalMomentum
            onMomentumScrollEnd={onEnd}
            contentContainerStyle={{ gap: c.gap }}
          >
            {slides.map((slide, i) => (
              <View
                key={i}
                role="group"
                aria-label={`${label} ${i + 1} / ${count}`}
                importantForAccessibility={i === index ? 'auto' : 'no-hide-descendants'}
                accessibilityElementsHidden={i !== index}
                style={{ width: slideW, borderRadius: c.radius, overflow: 'hidden' }}
              >
                {slide}
              </View>
            ))}
          </ScrollView>
        )}
        {indicator === 'counter' && count > 1 && (
          <View pointerEvents="none" aria-hidden style={{ position: 'absolute', right: t.space.md, bottom: t.space.md, paddingHorizontal: c.counterPaddingX, paddingVertical: c.counterPaddingY, borderRadius: 999, backgroundColor: c.color.counterBg }}>
            <Text style={[text(c.counterType), { color: c.color.counterFg, fontVariant: ['tabular-nums'] }]}>
              {index + 1}/{count}
            </Text>
          </View>
        )}
      </View>
      {indicator === 'dots' && count > 1 && (
        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: c.dotGap }}>
          {slides.map((_, i) => (
            <Press
              key={i}
              role="button"
              aria-label={`${i + 1}번째 슬라이드`}
              aria-selected={i === index}
              hitSlop={{ top: t.space.sm, bottom: t.space.sm, left: c.dotGap / 2, right: c.dotGap / 2 }}
              onPress={() => go(i)}
              style={{ width: i === index ? c.dotActive : c.dot, height: c.dot, borderRadius: c.dot / 2, backgroundColor: i === index ? c.color.dotActive : c.color.dot }}
            />
          ))}
        </View>
      )}
    </View>
  );
}
