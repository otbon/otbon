import type { ReactNode } from 'react';
import { Linking, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useOtbon } from '../theme';
import { withIcon } from '../utils/icon';
import { Press } from '../utils/Press';

export interface TextButtonProps {
  children: string;
  variant?: 'accent' | 'neutral';
  size?: 'sm' | 'md';
  /** 주면 링크가 된다(Linking.openURL). 앱 안 이동은 onPress로 */
  href?: string;
  /** 바깥으로 나가는 링크: ↗ 표시, 스크린리더에 "새 창" */
  isExternal?: boolean;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  isDisabled?: boolean;
  onPress?: () => void;
}

/** 글자만 있는 버튼·링크. 누르면 글자가 옅어진다(면이 없는 컴포넌트 규칙). docs/specs/text-button.md */
export function TextButton({ children, variant = 'accent', size = 'md', href, isExternal, iconStart, iconEnd, isDisabled, onPress }: TextButtonProps) {
  const { t, text } = useOtbon();
  const type = t.textButton.size[size].type;
  const color = isDisabled ? t.textButton.disabled.fg : variant === 'neutral' ? t.textButton.neutral.fg : t.textButton.accent.fg;
  const icon = type.fontSize + 2;
  const slop = Math.max(0, (t.size.touchMin - type.lineHeight) / 2);
  return (
    <Press
      role={href ? 'link' : 'button'}
      aria-label={isExternal ? `${children}, 새 창` : undefined}
      aria-disabled={isDisabled || undefined}
      disabled={isDisabled}
      hitSlop={{ top: slop, bottom: slop, left: 4, right: 4 }}
      onPress={() => {
        onPress?.();
        if (href) Linking.openURL(href);
      }}
      style={({ focusVisible }) => [{ alignSelf: 'flex-start', borderRadius: t.radius['4'] }, focusVisible ? { outlineWidth: t.focusRing.width, outlineOffset: t.focusRing.offset, outlineColor: t.color.border.focus, outlineStyle: 'solid' } : null]}
    >
      {({ pressed, hovered }) => (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: t.space['2xs'], opacity: pressed ? t.opacity['64'] : 1 }}>
          {withIcon(iconStart, icon, color)}
          <Text style={[text(type), { color, textDecorationLine: hovered && !isDisabled ? 'underline' : 'none' }]}>{children}</Text>
          {withIcon(iconEnd, icon, color)}
          {isExternal && (
            <Svg viewBox="0 0 256 256" width={icon} height={icon} fill={color} accessible={false}>
              <Path d="M200 64v104a8 8 0 0 1-16 0V83.31L69.66 197.66a8 8 0 0 1-11.32-11.32L172.69 72H88a8 8 0 0 1 0-16h104a8 8 0 0 1 8 8Z" />
            </Svg>
          )}
        </View>
      )}
    </Press>
  );
}
