import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Animated, Modal, Pressable, Text, View } from 'react-native';
import { Button } from '../Button/Button';
import { useOtbon } from '../theme';

export interface DialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  /** alert: 확인 하나 · confirm: 취소+확인 · danger: 취소+위험 버튼 */
  variant?: 'alert' | 'confirm' | 'danger';
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Promise를 돌려주면 끝날 때까지 확인 버튼이 처리 중이고 창은 닫히지 않는다 */
  onConfirm?: () => void | Promise<unknown>;
  onCancel?: () => void;
  isDismissable?: boolean;
  children?: ReactNode;
}

/** 화면을 멈추고 결정을 받는 창. 웹 Dialog와 같은 props. docs/specs/dialog.md */
export function Dialog({ isOpen, onOpenChange, variant = 'confirm', title, description, confirmLabel = '확인', cancelLabel = '취소', onConfirm, onCancel, isDismissable, children }: DialogProps) {
  const { t, text } = useOtbon();
  const d = t.dialog;
  const [pending, setPending] = useState(false);
  const a = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (isOpen) Animated.timing(a, { toValue: 1, duration: t.motion.duration.normal, useNativeDriver: true }).start();
    else a.setValue(0);
  }, [isOpen, a, t.motion.duration.normal]);
  const dismissable = isDismissable ?? (variant !== 'danger' && !children);
  const cancel = () => {
    if (pending) return;
    onCancel?.();
    onOpenChange(false);
  };
  const confirm = async () => {
    const r = onConfirm?.();
    if (r instanceof Promise) {
      setPending(true);
      try {
        await r;
        onOpenChange(false);
      } finally {
        setPending(false);
      }
    } else onOpenChange(false);
  };
  return (
    // 앱의 뒤로 가기는 웹의 Esc처럼 언제나 '취소'다(처리 중만 막는다). 바깥을 눌러 닫는 것만 dismissable을 따른다
    <Modal visible={isOpen} transparent animationType="fade" statusBarTranslucent navigationBarTranslucent onRequestClose={cancel}>
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: d.margin }}>
        <Pressable importantForAccessibility="no" accessibilityElementsHidden style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: d.color.overlay }} onPress={dismissable ? cancel : undefined} />
        <Animated.View
          role="alertdialog"
          aria-modal
          aria-label={title}
          style={{ width: '100%', maxWidth: d.maxWidth, borderRadius: d.radius, backgroundColor: d.color.bg, boxShadow: d.elevation, opacity: a, transform: [{ scale: a.interpolate({ inputRange: [0, 1], outputRange: [0.96, 1] }) }] }}
        >
          <View style={{ paddingHorizontal: d.padding, paddingTop: d.padding, gap: d.gap }}>
            <Text role="heading" style={[text(d.titleType), { color: d.color.title }]}>
              {title}
            </Text>
            {description && <Text style={[text(d.bodyType), { color: d.color.body }]}>{description}</Text>}
            {children && <View style={{ marginTop: t.space.lg }}>{children}</View>}
          </View>
          <View style={{ flexDirection: 'row', gap: d.actionsGap, padding: d.padding, paddingTop: t.space.xl }}>
            {variant !== 'alert' && (
              <View style={{ flex: 1 }}>
                <Button variant="neutral" size="lg" isFullWidth isDisabled={pending} onPress={cancel}>
                  {cancelLabel}
                </Button>
              </View>
            )}
            <View style={{ flex: 1 }}>
              <Button variant={variant === 'danger' ? 'danger' : 'primary'} size="lg" isFullWidth isPending={pending} onPress={confirm}>
                {confirmLabel}
              </Button>
            </View>
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
}
