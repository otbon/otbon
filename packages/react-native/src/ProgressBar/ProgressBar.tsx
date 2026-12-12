import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Easing, Text, View } from 'react-native';
import { useOtbon } from '../theme';

export interface ProgressBarProps {
  label: string;
  isLabelHidden?: boolean;
  /** minValue~maxValue. 없으면 끝을 모르는 진행 */
  value?: number;
  minValue?: number;
  maxValue?: number;
  /** 오른쪽 값 글자. 기본은 "40%" */
  valueLabel?: string;
  isValueHidden?: boolean;
  isIndeterminate?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/** 얼마나 진행됐는지 보이는 막대. docs/specs/progress-bar.md */
export function ProgressBar({ label, isLabelHidden, value, minValue = 0, maxValue = 100, valueLabel, isValueHidden, isIndeterminate, size = 'md' }: ProgressBarProps) {
  const { t, text } = useOtbon();
  const p = t.progressBar;
  const h = p.size[size];
  const indeterminate = isIndeterminate || value === undefined;
  const ratio = indeterminate ? 0 : Math.min(1, Math.max(0, (value! - minValue) / (maxValue - minValue || 1)));
  const pct = Math.round(ratio * 100);
  const valueText = valueLabel ?? `${pct}%`;
  const fill = useRef(new Animated.Value(ratio)).current;
  const slide = useRef(new Animated.Value(0)).current;
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    AccessibilityInfo.isReduceMotionEnabled?.().then(setReduce);
  }, []);
  useEffect(() => {
    if (indeterminate) return;
    Animated.timing(fill, { toValue: ratio, duration: reduce ? 0 : p.duration, easing: Easing.bezier(...(t.motion.easing.standard as [number, number, number, number])), useNativeDriver: false }).start();
  }, [ratio, indeterminate, reduce, fill, p.duration, t.motion.easing.standard]);
  useEffect(() => {
    if (!indeterminate || reduce) return;
    const loop = Animated.loop(Animated.timing(slide, { toValue: 1, duration: 1200, easing: Easing.bezier(...(t.motion.easing.standard as [number, number, number, number])), useNativeDriver: false }));
    loop.start();
    return () => loop.stop();
  }, [indeterminate, reduce, slide, t.motion.easing.standard]);
  const showHead = !isLabelHidden || (!isValueHidden && !indeterminate);
  return (
    <View
      accessible
      role="progressbar"
      aria-label={label}
      aria-valuemin={indeterminate ? undefined : minValue}
      aria-valuemax={indeterminate ? undefined : maxValue}
      aria-valuenow={indeterminate ? undefined : value}
      aria-valuetext={indeterminate ? undefined : valueText}
      aria-busy={indeterminate || undefined}
      style={{ gap: t.space.xs }}
    >
      {showHead && (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: t.space.sm }}>
          {!isLabelHidden && <Text style={[text(p.labelType), { color: p.color.label, flexShrink: 1 }]}>{label}</Text>}
          {!isValueHidden && !indeterminate && <Text style={[text(p.labelType), { color: p.color.label, fontVariant: ['tabular-nums'] }]}>{valueText}</Text>}
        </View>
      )}
      <View style={{ height: h, borderRadius: h, overflow: 'hidden', backgroundColor: p.color.track }}>
        {indeterminate ? (
          <Animated.View
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              width: '40%',
              borderRadius: h,
              backgroundColor: p.color.fill,
              opacity: reduce ? 0.4 : 1,
              left: reduce ? 0 : slide.interpolate({ inputRange: [0, 1], outputRange: ['-40%', '100%'] }),
              right: reduce ? 0 : undefined,
            }}
          />
        ) : (
          <Animated.View style={{ height: '100%', borderRadius: h, backgroundColor: p.color.fill, width: fill.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }} />
        )}
      </View>
    </View>
  );
}
