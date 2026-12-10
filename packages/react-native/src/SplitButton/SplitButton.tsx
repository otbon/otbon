import { View } from 'react-native';
import { Button } from '../Button/Button';
import { CaretDownIcon } from '../icons/internal';
import { Menu, type MenuItemData, type MenuSectionData } from '../Menu/Menu';
import { useOtbon } from '../theme';
import { Press } from '../utils/Press';

export interface SplitButtonProps {
  label: string;
  onPress?: () => void;
  items: Array<MenuItemData | MenuSectionData>;
  onAction?: (id: string) => void;
  /** ▾ 버튼과 메뉴의 이름. 기본 '다른 행동' */
  menuLabel?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  isDisabled?: boolean;
}

/** 기본 행동 하나와, 비슷한 다른 행동을 ▾ 메뉴로 묶은 버튼. 앱에서 메뉴는 아래 시트로 열린다. docs/specs/split-button.md */
export function SplitButton({ label, onPress, items, onAction, menuLabel = '다른 행동', variant = 'primary', size = 'md', isDisabled }: SplitButtonProps) {
  const { t } = useOtbon();
  const b = t.button;
  const s = b.size[size];
  const c = b[variant];
  const inner = t.radius['4'];
  const fg = isDisabled ? b.disabled.fg : c.fg;
  return (
    <View role="group" aria-label={label} style={{ flexDirection: 'row', gap: t.splitButton.divider, alignSelf: 'flex-start' }}>
      <Button variant={variant} size={size} onPress={onPress} isDisabled={isDisabled} style={{ borderTopRightRadius: inner, borderBottomRightRadius: inner }}>
        {label}
      </Button>
      <Menu
        label={menuLabel}
        items={items}
        onAction={onAction}
        trigger={
          <Press
            role="button"
            aria-label={menuLabel}
            aria-disabled={isDisabled || undefined}
            disabled={isDisabled}
            style={({ pressed, hovered, focusVisible }) => [
              {
                width: size === 'sm' ? t.size.control.sm : t.splitButton.arrowWidth,
                height: s.height,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: s.radius,
                borderTopLeftRadius: inner,
                borderBottomLeftRadius: inner,
                borderWidth: t.borderWidth['1'],
                borderColor: variant === 'outline' && !isDisabled ? b.outline.border : 'transparent',
                backgroundColor: isDisabled ? b.disabled.bg : c.bg,
              },
              !isDisabled && (pressed || hovered) ? { opacity: pressed ? 0.88 : 0.94 } : null,
              focusVisible ? { outlineWidth: t.focusRing.width, outlineOffset: t.focusRing.offset, outlineColor: t.color.border.focus, outlineStyle: 'solid' } : null,
            ]}
          >
            <CaretDownIcon size={s.icon} color={fg} />
          </Press>
        }
      />
    </View>
  );
}
