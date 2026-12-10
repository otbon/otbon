import { useEffect, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Animated, Easing, Modal, Pressable, ScrollView, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { IconButton } from '../IconButton/IconButton';
import { XIcon } from '../icons/internal';
import { useOtbon } from '../theme';

export interface DrawerProps {
  isOpen: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  title?: string;
  accessibilityLabel?: string;
  /** start: 왼쪽. end: 오른쪽 */
  placement?: 'start' | 'end';
  size?: 'md' | 'lg';
  footer?: ReactNode;
  showClose?: boolean;
  isDismissable?: boolean;
  children?: ReactNode;
}

/** 화면 옆에서 밀려 나오는 판(전체 메뉴, 필터). docs/specs/drawer.md */
export function Drawer({ isOpen, onOpenChange, title, accessibilityLabel, placement = 'start', size = 'md', footer, showClose = true, isDismissable = true, children }: DrawerProps) {
  const { t, text } = useOtbon();
  const d = t.drawer;
  const insets = useSafeAreaInsets();
  const { width: winW } = useWindowDimensions();
  const width = Math.min(size === 'lg' ? d.widthWide : d.width, winW * 0.85);
  const [visible, setVisible] = useState(isOpen);
  const anim = useRef(new Animated.Value(isOpen ? 1 : 0)).current;

  useEffect(() => {
    let cancelled = false;
    if (isOpen) setVisible(true);
    AccessibilityInfo.isReduceMotionEnabled?.().then((reduce) => {
      if (cancelled) return;
      Animated.timing(anim, { toValue: isOpen ? 1 : 0, duration: reduce ? 0 : d.duration, easing: Easing.bezier(...((isOpen ? t.motion.easing.enter : t.motion.easing.exit) as [number, number, number, number])), useNativeDriver: true }).start(({ finished }) => {
        if (finished && !isOpen) setVisible(false);
      });
    });
    return () => {
      cancelled = true;
    };
  }, [isOpen, anim, d.duration, t.motion.easing.enter, t.motion.easing.exit]);

  const close = () => onOpenChange?.(false);
  const sign = placement === 'start' ? -1 : 1;
  return (
    <Modal transparent visible={visible} animationType="none" onRequestClose={() => {
      if (isDismissable) close();
    }} statusBarTranslucent navigationBarTranslucent>
      <Animated.View style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: d.color.overlay, opacity: anim }}>
        <Pressable accessible={false} style={{ flex: 1 }} onPress={() => {
            if (isDismissable) close();
          }} />
      </Animated.View>
      <Animated.View
        role="dialog"
        aria-modal
        aria-label={title ?? accessibilityLabel}
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          [placement === 'start' ? 'left' : 'right']: 0,
          width,
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          backgroundColor: d.color.bg,
          boxShadow: d.elevation,
          transform: [{ translateX: anim.interpolate({ inputRange: [0, 1], outputRange: [sign * width, 0] }) }],
        }}
      >
        {(!!title || showClose) && (
          <View style={{ minHeight: d.headerHeight, flexDirection: 'row', alignItems: 'center', gap: t.space.sm, paddingLeft: d.paddingX, paddingRight: t.space.xs }}>
            {!!title && (
              <Text role="heading" style={[text(d.titleType), { color: d.color.title, flex: 1 }]}>
                {title}
              </Text>
            )}
            {showClose && (
              <View style={{ marginLeft: 'auto' }}>
                <IconButton icon={<XIcon />} accessibilityLabel="닫기" onPress={close} />
              </View>
            )}
          </View>
        )}
        <ScrollView style={{ flex: 1 }}>{children}</ScrollView>
        {!!footer && <View style={{ flexDirection: 'row', gap: t.space.sm, paddingHorizontal: d.paddingX, paddingTop: t.space.md, paddingBottom: t.space.lg }}>{footer}</View>}
      </Animated.View>
    </Modal>
  );
}
