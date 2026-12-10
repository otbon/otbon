import type { ReactNode } from 'react';
import { Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useOtbon } from '../theme';
import { withIcon } from '../utils/icon';
import { Press } from '../utils/Press';

export interface FabProps {
  icon: ReactNode;
  label?: string;
  accessibilityLabel?: string;
  onPress?: () => void;
  variant?: 'accent' | 'neutral';
  /** 화면 오른쪽 아래(기본)·가운데 아래. none이면 놓인 자리에 */
  placement?: 'bottom-end' | 'bottom-center' | 'none';
  /** 아래 탭 바 등 위로 띄울 높이 */
  bottomInset?: number;
  isDisabled?: boolean;
}

/** 화면의 주된 행동 하나를 떠 있는 버튼으로. docs/specs/fab.md */
export function Fab({ icon, label, accessibilityLabel, onPress, variant = 'accent', placement = 'bottom-end', bottomInset = 0, isDisabled }: FabProps) {
  const { t, text } = useOtbon();
  const f = t.fab;
  const insets = useSafeAreaInsets();
  const accent = variant === 'accent';
  const fg = accent ? f.color.fg : f.color.neutralFg;
  const extended = !!label;
  const pos =
    placement === 'none'
      ? null
      : {
          position: 'absolute' as const,
          bottom: f.offset + insets.bottom + bottomInset,
          ...(placement === 'bottom-end' ? { right: f.offset + insets.right } : { left: 0, right: 0, alignItems: 'center' as const }),
        };
  const button = (
    <Press
      role="button"
      aria-label={label ? undefined : accessibilityLabel}
      aria-disabled={isDisabled || undefined}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed, focusVisible }) => [
        {
          height: extended ? f.extendedHeight : f.size,
          minWidth: extended ? undefined : f.size,
          paddingHorizontal: extended ? f.extendedPaddingX : 0,
          borderRadius: 999,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: f.extendedGap,
          backgroundColor: accent ? (pressed ? f.color.bgPressed : f.color.bg) : f.color.neutralBg,
          boxShadow: f.elevation,
          opacity: isDisabled ? t.opacity.disabled : 1,
          transform: [{ scale: pressed && !isDisabled ? 0.96 : 1 }],
        },
        focusVisible ? { outlineWidth: t.focusRing.width, outlineOffset: t.focusRing.offset, outlineColor: t.color.border.focus, outlineStyle: 'solid' } : null,
      ]}
    >
      {({ pressed }) => (
        <>
          {withIcon(icon, extended ? f.extendedIcon : f.icon, fg)}
          {extended && <Text style={[text(f.labelType), { color: fg }]}>{label}</Text>}
          {!accent && pressed && <View pointerEvents="none" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, borderRadius: 999, backgroundColor: t.color.state.pressed }} />}
        </>
      )}
    </Press>
  );
  return pos ? (
    <View pointerEvents="box-none" style={[pos, { zIndex: t.z.sticky }]}>
      {button}
    </View>
  ) : (
    button
  );
}
