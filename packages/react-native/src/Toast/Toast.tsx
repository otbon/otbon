import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { AccessibilityInfo, Animated, Keyboard, Platform, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { WarningIcon } from '../icons/internal';
import { useOtbon } from '../theme';

export interface ToastOptions {
  message: string;
  icon?: 'success' | 'error' | ReactNode;
  action?: { label: string; onPress: () => void };
  /** ms. 기본 4000, 행동이 있으면 6000 */
  duration?: number;
}

type Item = ToastOptions & { key: number };
let current: Item | null = null;
let seq = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

/** Toast 띄우기. 앱 최상단에 ToastProvider가 있어야 한다(웹과 같은 API) */
export const toast = {
  show(options: ToastOptions): number {
    current = { ...options, key: ++seq };
    emit();
    // 화면을 보지 않는 사용자에게도 알린다
    AccessibilityInfo.announceForAccessibility?.(options.message);
    return current.key;
  },
  dismiss(key?: number) {
    if (!key || current?.key === key) {
      current = null;
      emit();
    }
  },
};

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/** 앱 최상단에 한 번. 화면 아래 가운데에 하나씩 뜬다. docs/specs/toast.md */
export function ToastProvider({ children, bottomOffset = 0 }: { children?: ReactNode; /** TabBar·하단 고정 버튼 높이 */ bottomOffset?: number }) {
  const item = useSyncExternalStore(subscribe, () => current, () => null);
  return (
    <>
      {children}
      {item && <ToastView key={item.key} item={item} bottomOffset={bottomOffset} />}
    </>
  );
}

function ToastView({ item, bottomOffset }: { item: Item; bottomOffset: number }) {
  const { t, text } = useOtbon();
  const insets = useSafeAreaInsets();
  const a = useRef(new Animated.Value(0)).current;
  const [leaving, setLeaving] = useState(false);
  const tt = t.toast;
  const keyboard = useKeyboardHeight();
  useEffect(() => {
    Animated.timing(a, { toValue: 1, duration: t.motion.duration.normal, useNativeDriver: true }).start();
    const ms = item.duration ?? (item.action ? tt.durationAction : tt.duration);
    const timer = setTimeout(() => setLeaving(true), ms);
    return () => clearTimeout(timer);
  }, [a, item, tt, t.motion.duration.normal]);
  useEffect(() => {
    if (leaving) Animated.timing(a, { toValue: 0, duration: t.motion.duration.fast, useNativeDriver: true }).start(() => toast.dismiss(item.key));
  }, [leaving, a, item.key, t.motion.duration.fast]);
  const icon =
    item.icon === 'success' ? (
      <Svg viewBox="0 0 256 256" width={t.size.icon.md} height={t.size.icon.md} fill={tt.color.fg}>
        <Path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm45.66,85.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z" />
      </Svg>
    ) : item.icon === 'error' ? (
      <WarningIcon size={t.size.icon.md} color={tt.color.fg} />
    ) : (
      item.icon
    );
  return (
    <View pointerEvents="box-none" style={{ position: 'absolute', left: 0, right: 0, bottom: tt.offset + Math.max(insets.bottom + bottomOffset, keyboard), alignItems: 'center', paddingHorizontal: t.layout.margin.mobile, zIndex: t.z.toast }}>
      <Animated.View
        role={item.icon === 'error' ? 'alert' : undefined}
        aria-live="polite"
        style={{
          maxWidth: tt.maxWidth,
          width: '100%',
          minHeight: t.size.touchMin,
          flexDirection: 'row',
          alignItems: 'center',
          gap: tt.gap,
          paddingHorizontal: tt.paddingX,
          paddingVertical: tt.paddingY,
          borderRadius: tt.radius,
          backgroundColor: tt.color.bg,
          boxShadow: tt.elevation,
          opacity: a,
          transform: [{ translateY: a.interpolate({ inputRange: [0, 1], outputRange: [t.space.lg, 0] }) }],
        }}
      >
        {icon}
        <Text style={[text(tt.type), { color: tt.color.fg, flex: 1 }]}>{item.message}</Text>
        {item.action && (
          <Pressable
            role="button"
            hitSlop={10}
            onPress={() => {
              item.action?.onPress();
              setLeaving(true);
            }}
          >
            {({ pressed }) => <Text style={[text(tt.type, String(t.fontWeight.semibold)), { color: tt.color.fg, opacity: pressed ? t.opacity['64'] : 1 }]}>{item.action?.label}</Text>}
          </Pressable>
        )}
      </Animated.View>
    </View>
  );
}

/**
 * 화면 키보드 높이. 키보드가 올라와 있으면 Toast를 그 위로 띄운다(가려서 안 보이는 일이 없게).
 * iOS는 키보드가 움직이기 시작할 때(will), Android는 다 움직인 뒤(did) 알려 준다.
 */
function useKeyboardHeight() {
  const [height, setHeight] = useState(() => (Keyboard.isVisible() ? (Keyboard.metrics()?.height ?? 0) : 0));
  useEffect(() => {
    const ios = Platform.OS === 'ios';
    const show = Keyboard.addListener(ios ? 'keyboardWillShow' : 'keyboardDidShow', (e) => setHeight(e.endCoordinates.height));
    const hide = Keyboard.addListener(ios ? 'keyboardWillHide' : 'keyboardDidHide', () => setHeight(0));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  return height;
}
