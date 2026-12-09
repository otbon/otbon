import { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, View, type DimensionValue } from 'react-native';
import { useOtbon } from '../theme';

export interface SkeletonProps {
  variant?: 'text' | 'rect' | 'circle';
  width?: DimensionValue;
  height?: number;
  /** text 줄 수. 마지막 줄은 60% */
  lines?: number;
  radius?: number;
}

/** 불러오는 동안 자리를 잡는 덩어리. 앱에서는 밝아졌다 어두워지기(띠 대신). 스크린리더에서는 숨긴다. docs/specs/skeleton.md */
export function Skeleton({ variant = 'text', width, height, lines = 1, radius }: SkeletonProps) {
  const { t } = useOtbon();
  const s = t.skeleton;
  const pulse = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    let loop: Animated.CompositeAnimation | undefined;
    AccessibilityInfo.isReduceMotionEnabled?.().then((reduce) => {
      if (reduce) return;
      loop = Animated.loop(
        Animated.sequence([
          Animated.timing(pulse, { toValue: 1, duration: s.duration / 2, useNativeDriver: true }),
          Animated.timing(pulse, { toValue: 0, duration: s.duration / 2, useNativeDriver: true }),
        ]),
      );
      loop.start();
    });
    return () => loop?.stop();
  }, [pulse, s.duration]);
  const lh = t.type.bodyMd.lineHeight;
  const one = (i: number, last: boolean) => (
    <Animated.View
      key={i}
      style={{
        width: variant === 'text' ? (last && lines > 1 ? '60%' : (width ?? '100%')) : width,
        height: variant === 'text' ? Math.round(lh * 0.72) : variant === 'circle' ? (typeof width === 'number' ? width : height) : height,
        marginVertical: variant === 'text' ? Math.round(lh * 0.14) : 0,
        borderRadius: variant === 'circle' ? 9999 : (radius ?? s.radius),
        backgroundColor: s.color.bg,
        opacity: pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 0.55] }),
      }}
    />
  );
  return (
    <View importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
      {Array.from({ length: variant === 'text' ? lines : 1 }, (_, i) => one(i, i === lines - 1))}
    </View>
  );
}
