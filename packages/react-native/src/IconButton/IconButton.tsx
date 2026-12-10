import { useState, type ReactNode } from 'react';
import { View } from 'react-native';
import { buttonColors, type ButtonSize, type ButtonVariant } from '../Button/Button';
import { Spinner } from '../Spinner/Spinner';
import { useOtbon } from '../theme';
import { withIcon } from '../utils/icon';
import { Press } from '../utils/Press';

export interface IconButtonProps {
  icon: ReactNode;
  /** 켠 상태의 아이콘(보통 채운 아이콘) */
  selectedIcon?: ReactNode;
  /** 행동 이름(필수). "닫기", "찜하기" */
  accessibilityLabel: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** 주면 켜고 끄는 토글 버튼 */
  isSelected?: boolean;
  defaultSelected?: boolean;
  onChange?: (isSelected: boolean) => void;
  isDisabled?: boolean;
  isPending?: boolean;
  onPress?: () => void;
  /** Tooltip이 넣는다 */
  onLongPress?: () => void;
  delayLongPress?: number;
}

/** 아이콘만 있는 버튼. 보이는 상자가 작아도 누르는 영역은 44 이상. docs/specs/icon-button.md */
export function IconButton({ icon, selectedIcon, accessibilityLabel, variant = 'ghost', size = 'md', isSelected, defaultSelected, onChange, isDisabled, isPending, onPress, onLongPress, delayLongPress }: IconButtonProps) {
  const { t } = useOtbon();
  const isToggle = isSelected !== undefined || defaultSelected !== undefined || onChange !== undefined;
  const [inner, setInner] = useState(!!defaultSelected);
  const on = isSelected ?? inner;
  const box = t.iconButton.size[size].box;
  const iconSize = t.iconButton.size[size].icon;
  const c = buttonColors(t, variant);
  const fg = isDisabled ? t.button.disabled.fg : c.fg;
  const slop = Math.max(0, (t.size.touchMin - box) / 2);
  return (
    <Press
      pressScale={isDisabled || isPending ? undefined : t.motion.pressedScale}
      role="button"
      aria-label={accessibilityLabel}
      aria-pressed={isToggle ? on : undefined}
      aria-disabled={isDisabled || undefined}
      aria-busy={isPending || undefined}
      disabled={isDisabled || isPending}
      hitSlop={slop}
      onLongPress={onLongPress}
      delayLongPress={delayLongPress}
      onPress={() => {
        if (isToggle) {
          setInner(!on);
          onChange?.(!on);
        }
        onPress?.();
      }}
      style={({ pressed, focusVisible }) => [
        {
          width: box,
          height: box,
          borderRadius: t.iconButton.radius,
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          backgroundColor: isDisabled && variant !== 'ghost' ? t.button.disabled.bg : c.bg,
          borderWidth: t.borderWidth['1'],
          borderColor: c.border ?? 'transparent',
        },
        !isDisabled && c.pressed && pressed ? { backgroundColor: c.pressed } : null,
        focusVisible ? { outlineWidth: t.focusRing.width, outlineOffset: t.focusRing.offset, outlineColor: t.color.border.focus, outlineStyle: 'solid' } : null,
      ]}
    >
      {({ pressed, hovered }) => (
        <>
          {!isDisabled && !c.pressed && (pressed || hovered) && (
            <View pointerEvents="none" style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: pressed ? t.color.state.pressed : t.color.state.hover }} />
          )}
          {isPending ? <Spinner size={size === 'sm' ? 'sm' : 'md'} color={fg} accessibilityLabel="" /> : withIcon(on && selectedIcon ? selectedIcon : icon, iconSize, fg)}
        </>
      )}
    </Press>
  );
}
