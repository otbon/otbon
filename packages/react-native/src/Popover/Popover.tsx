import { cloneElement, isValidElement, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { Modal, Pressable, Text, useWindowDimensions, View, type HostInstance, type LayoutRectangle } from 'react-native';
import { IconButton } from '../IconButton/IconButton';
import { XIcon } from '../icons/internal';
import { useOtbon } from '../theme';

export interface PopoverProps {
  /** 누를 수 있는 옷본 버튼 하나(onPress를 넘겨받는다) */
  trigger: ReactElement<{ onPress?: () => void }>;
  title?: string;
  description?: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
  hasCloseButton?: boolean;
  /** 제목이 없을 때 스크린리더 이름 */
  label?: string;
  placement?: 'bottom' | 'top';
  isOpen?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
}

/** 버튼 옆에 뜨는 작은 설명 창. 바깥을 누르거나 뒤로 가기로 닫힌다. docs/specs/popover.md */
export function Popover({ trigger, title, description, children, actions, hasCloseButton, label, placement = 'bottom', isOpen, defaultOpen, onOpenChange }: PopoverProps) {
  const { t, text } = useOtbon();
  const po = t.popover;
  const { width: winW, height: winH } = useWindowDimensions();
  const [inner, setInner] = useState(!!defaultOpen);
  const open = isOpen ?? inner;
  const anchorRef = useRef<HostInstance>(null);
  const [anchor, setAnchor] = useState<LayoutRectangle | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  const setOpen = (v: boolean) => {
    if (v) anchorRef.current?.measureInWindow((x, y, width, height) => setAnchor({ x, y, width, height }));
    if (isOpen === undefined) setInner(v);
    onOpenChange?.(v);
  };
  const child = isValidElement(trigger) ? cloneElement(trigger, { onPress: () => setOpen(!open) }) : trigger;

  // 화면 안에 들도록: 버튼 가운데에 맞추고 양쪽 16을 남긴다. 아래에 자리가 없으면 위로
  const margin = t.space.lg;
  let left = 0;
  let top = 0;
  if (anchor) {
    left = Math.min(Math.max(margin, anchor.x + anchor.width / 2 - size.width / 2), winW - margin - size.width);
    const below = anchor.y + anchor.height + po.offset;
    const above = anchor.y - po.offset - size.height;
    const wantTop = placement === 'top' ? above >= margin : below + size.height > winH - margin && above >= margin;
    top = wantTop ? above : below;
  }

  return (
    <View ref={anchorRef} collapsable={false} style={{ alignSelf: 'flex-start' }}>
      {child}
      <Modal transparent visible={open} animationType="fade" onRequestClose={() => setOpen(false)} statusBarTranslucent navigationBarTranslucent>
        <Pressable accessible={false} style={{ flex: 1 }} onPress={() => setOpen(false)}>
          <View
            role="dialog"
            aria-modal
            aria-label={title ?? label}
            onLayout={(e) => setSize({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height })}
            onStartShouldSetResponder={() => true}
            style={{
              position: 'absolute',
              left,
              top,
              opacity: anchor && size.width ? 1 : 0,
              minWidth: po.minWidth,
              maxWidth: Math.min(po.maxWidth, winW - margin * 2),
              padding: po.padding,
              gap: po.gap,
              borderRadius: po.radius,
              borderWidth: 1,
              borderColor: po.color.border,
              backgroundColor: po.color.bg,
              boxShadow: po.elevation,
            }}
          >
            {(!!title || hasCloseButton) && (
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: t.space.sm }}>
                {!!title && (
                  <Text role="heading" style={[text(po.titleType), { color: po.color.title, flex: 1 }]}>
                    {title}
                  </Text>
                )}
                {hasCloseButton && (
                  <View style={{ marginTop: -t.space.xs, marginRight: -t.space.xs, marginLeft: 'auto' }}>
                    <IconButton icon={<XIcon />} accessibilityLabel="닫기" size="sm" onPress={() => setOpen(false)} />
                  </View>
                )}
              </View>
            )}
            {typeof description === 'string' ? <Text style={[text(po.descriptionType), { color: po.color.description }]}>{description}</Text> : description}
            {children}
            {!!actions && <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: t.space.sm, marginTop: t.space.sm }}>{actions}</View>}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}
