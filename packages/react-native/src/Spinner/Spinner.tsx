import { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, Easing, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { useOtbon } from '../theme';

export interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  /** 기본은 글자색 */
  color?: string;
  /** 읽어 줄 말. 버튼 안처럼 장식이면 빈 문자열 */
  accessibilityLabel?: string;
}

/** 돌아가는 원. docs/specs/spinner.md */
export function Spinner({ size = 'md', color, accessibilityLabel = '불러오는 중' }: SpinnerProps) {
  const { t } = useOtbon();
  const px = t.spinner.size[size];
  const spin = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    let loop: Animated.CompositeAnimation | undefined;
    AccessibilityInfo.isReduceMotionEnabled?.().then((reduce) => {
      if (reduce) return;
      loop = Animated.loop(Animated.timing(spin, { toValue: 1, duration: t.spinner.duration, easing: Easing.linear, useNativeDriver: true }));
      loop.start();
    });
    return () => loop?.stop();
  }, [spin, t.spinner.duration]);
  const rotate = spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const stroke = Math.max(2, Math.round(px / 10));
  const r = (px - stroke) / 2;
  const c = 2 * Math.PI * r;
  const decorative = accessibilityLabel === '';
  return (
    <View accessible={!decorative} role={decorative ? undefined : 'progressbar'} aria-label={decorative ? undefined : accessibilityLabel} aria-busy={!decorative || undefined} importantForAccessibility={decorative ? 'no-hide-descendants' : undefined} accessibilityElementsHidden={decorative}>
      <Animated.View style={{ width: px, height: px, transform: [{ rotate }] }}>
        <Svg width={px} height={px}>
          <Circle cx={px / 2} cy={px / 2} r={r} stroke={color ?? t.spinner.color.track} strokeOpacity={color ? 0.24 : 1} strokeWidth={stroke} fill="none" />
          <Circle cx={px / 2} cy={px / 2} r={r} stroke={color ?? t.spinner.color.default} strokeWidth={stroke} fill="none" strokeLinecap="round" strokeDasharray={`${c * 0.3} ${c}`} />
        </Svg>
      </Animated.View>
    </View>
  );
}
