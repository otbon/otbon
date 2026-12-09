import { Children, useEffect, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Animated, Easing, Modal, PanResponder, Pressable, ScrollView, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { IconButton } from '../IconButton/IconButton';
import { XIcon } from '../icons/internal';
import { useOtbon } from '../theme';

export interface BottomSheetProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  /** 머리 제목. 없으면 accessibilityLabel 필수 */
  title?: string;
  accessibilityLabel?: string;
  /** auto: 내용만큼(최대 90%) · full: 처음부터 90% */
  height?: 'auto' | 'full';
  /** 하단 고정 영역(필터 '적용' 등) */
  footer?: ReactNode;
  /** 뒤 누르기·아래로 끌기·뒤로 가기로 닫기. 입력 중인 내용이 있으면 false */
  isDismissable?: boolean;
  showClose?: boolean;
  /** 내용이 스스로 스크롤하면(목록) false로 두고 안에서 ScrollView·FlatList를 쓴다 */
  scrollable?: boolean;
  children?: ReactNode;
}

const CLOSE_RATIO = 1 / 3;
const CLOSE_VELOCITY = 0.5;

/**
 * 화면 아래에서 올라오는 면. 화면 양옆·아래에서 bottom-sheet.inset만큼 띄운다(토스 방식, 0이면 붙음).
 * Modal + Animated + PanResponder로 직접 그린다(ADR-0011). docs/specs/bottom-sheet.md
 */
export function BottomSheet({ isOpen, onOpenChange, title, accessibilityLabel, height = 'auto', footer, isDismissable = true, showClose = false, scrollable = true, children }: BottomSheetProps) {
  const { t, text } = useOtbon();
  const b = t.bottomSheet;
  const insets = useSafeAreaInsets();
  const { height: winH, width: winW } = useWindowDimensions();
  const [visible, setVisible] = useState(isOpen);
  const y = useRef(new Animated.Value(winH)).current;
  const fade = useRef(new Animated.Value(0)).current;
  const sheetH = useRef(0);

  useEffect(() => {
    let reduce = false;
    AccessibilityInfo.isReduceMotionEnabled?.().then((r) => (reduce = r));
    if (isOpen) {
      setVisible(true);
      y.setValue(winH);
      Animated.parallel([
        Animated.timing(y, { toValue: 0, duration: reduce ? 0 : t.motion.duration.slow, easing: Easing.bezier(...(t.motion.easing.enter as [number, number, number, number])), useNativeDriver: true }),
        Animated.timing(fade, { toValue: 1, duration: t.motion.duration.slow, useNativeDriver: true }),
      ]).start();
    } else if (visible) {
      Animated.parallel([
        Animated.timing(y, { toValue: sheetH.current || winH, duration: t.motion.duration.normal, easing: Easing.bezier(...(t.motion.easing.exit as [number, number, number, number])), useNativeDriver: true }),
        Animated.timing(fade, { toValue: 0, duration: t.motion.duration.normal, useNativeDriver: true }),
      ]).start(() => setVisible(false));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const close = () => onOpenChange(false);
  const pan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) => isDismissable && g.dy > 6 && Math.abs(g.dy) > Math.abs(g.dx),
      onPanResponderMove: (_, g) => y.setValue(Math.max(0, g.dy)),
      onPanResponderRelease: (_, g) => {
        if (g.dy > sheetH.current * CLOSE_RATIO || (g.dy > 24 && g.vy > CLOSE_VELOCITY)) close();
        else Animated.spring(y, { toValue: 0, useNativeDriver: true, bounciness: 0 }).start();
      },
    }),
  ).current;

  // 띄운 시트(inset>0)는 화면 끝에서 inset만큼, 붙은 시트(inset 0)는 아래에 붙인다. 홈 표시줄은 시트 안쪽 여백으로 비킨다
  const inset = b.inset;
  const safe = Math.max(0, insets.bottom - inset);
  const bottomRadius = inset > 0 ? b.radius : 0;
  const maxH = winH * b.maxHeight - insets.top;
  const Body = scrollable ? ScrollView : View;
  return (
    <Modal visible={visible} transparent animationType="none" statusBarTranslucent navigationBarTranslucent onRequestClose={() => (isDismissable ? close() : undefined)}>
      <View style={{ flex: 1, justifyContent: 'flex-end', alignItems: 'center' }}>
        <Animated.View style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: b.color.overlay, opacity: fade }}>
          <Pressable style={{ flex: 1 }} onPress={isDismissable ? close : undefined} aria-label="닫기" role={isDismissable ? 'button' : undefined} importantForAccessibility="no" accessibilityElementsHidden />
        </Animated.View>
        <Animated.View
          role="dialog"
          aria-modal
          aria-label={title ?? accessibilityLabel}
          onLayout={(e) => (sheetH.current = e.nativeEvent.layout.height)}
          style={{
            width: Math.min(winW - inset * 2, b.maxWidth),
            paddingBottom: safe,
            maxHeight: maxH,
            height: height === 'full' ? maxH : undefined,
            marginBottom: inset,
            borderTopLeftRadius: b.radius,
            borderTopRightRadius: b.radius,
            borderBottomLeftRadius: bottomRadius,
            borderBottomRightRadius: bottomRadius,
            backgroundColor: b.color.bg,
            boxShadow: b.elevation,
            transform: [{ translateY: y }],
          }}
        >
          <View {...pan.panHandlers}>
            {isDismissable && (
              <Pressable role="button" aria-label="닫기" onPress={close} style={{ position: 'absolute', top: 0, left: 0, right: 0, height: b.headerPaddingTop, alignItems: 'center', paddingTop: b.handleTop, zIndex: 1 }}>
                <View style={{ width: b.handleWidth, height: b.handleHeight, borderRadius: b.handleHeight, backgroundColor: b.color.handle }} />
              </Pressable>
            )}
            {title ? (
              <View style={{ paddingTop: b.headerPaddingTop, paddingBottom: b.headerPaddingBottom, paddingHorizontal: b.paddingX, flexDirection: 'row', alignItems: 'center' }}>
                <Text role="heading" style={[text(b.titleType), { color: t.color.fg.default, flex: 1 }]}>
                  {title}
                </Text>
                {showClose && <IconButton icon={<XIcon />} accessibilityLabel="닫기" size="sm" onPress={close} />}
              </View>
            ) : (
              <View style={{ height: b.headerPaddingTop }} />
            )}
          </View>
          <Body style={{ flexShrink: 1 }} contentContainerStyle={scrollable ? { paddingHorizontal: b.paddingX, paddingBottom: footer ? 0 : b.paddingBottom } : undefined}>
            {scrollable ? children : <View style={{ paddingHorizontal: b.paddingX, paddingBottom: footer ? 0 : b.paddingBottom, flexShrink: 1 }}>{children}</View>}
          </Body>
          {footer && (
            <View style={{ flexDirection: 'row', gap: t.space.sm, paddingTop: b.footerPaddingTop, paddingHorizontal: b.paddingX, paddingBottom: b.paddingBottom }}>
              {Children.map(footer, (f) => (f ? <View style={{ flex: 1 }}>{f}</View> : null))}
            </View>
          )}
        </Animated.View>
      </View>
    </Modal>
  );
}
