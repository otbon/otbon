import { cloneElement, isValidElement, useEffect, useRef, useState, type ReactElement } from 'react';
import { Text, View, type LayoutChangeEvent } from 'react-native';
import { useOtbon } from '../theme';

export interface TooltipProps {
  content: string;
  placement?: 'top' | 'bottom';
  isDisabled?: boolean;
  /** 길게 누를 수 있는 옷본 버튼(IconButton 등) 하나 */
  children: ReactElement<{ onLongPress?: () => void; delayLongPress?: number }>;
}

/** 앱의 Tooltip: 길게 누르면 보이고 1.5초 뒤 사라진다. 이름은 버튼의 accessibilityLabel이 이미 읽으므로 스크린리더에는 숨긴다. docs/specs/tooltip.md */
export function Tooltip({ content, placement = 'top', isDisabled, children }: TooltipProps) {
  const { t, text } = useOtbon();
  const [shown, setShown] = useState(false);
  const [w, setW] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const tt = t.tooltip;
  const show = () => {
    if (isDisabled) return;
    setShown(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setShown(false), 1500);
  };
  const child = isValidElement(children) ? cloneElement(children, { onLongPress: show, delayLongPress: 400 }) : children;
  return (
    <View onLayout={(e: LayoutChangeEvent) => setW(e.nativeEvent.layout.width)} style={{ alignSelf: 'flex-start' }}>
      {child}
      {shown && (
        <View
          pointerEvents="none"
          importantForAccessibility="no-hide-descendants"
          accessibilityElementsHidden
          style={{ position: 'absolute', [placement === 'top' ? 'bottom' : 'top']: '100%', left: w / 2, marginVertical: tt.offset, transform: [{ translateX: '-50%' }], zIndex: t.z.overlay }}
        >
          <View style={{ maxWidth: tt.maxWidth, paddingHorizontal: tt.paddingX, paddingVertical: tt.paddingY, borderRadius: tt.radius, backgroundColor: tt.color.bg }}>
            <Text numberOfLines={2} style={[text(tt.type), { color: tt.color.fg }]}>
              {content}
            </Text>
          </View>
        </View>
      )}
    </View>
  );
}
