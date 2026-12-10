import { useMemo, type ReactNode } from 'react';
import { StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { Spinner } from '../Spinner/Spinner';
import { useOtbon, type OtbonTokens } from '../theme';
import { withIcon } from '../utils/icon';
import { Press } from '../utils/Press';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'neutral';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ButtonProps {
  children: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  isDisabled?: boolean;
  /** 처리 중: 누를 수 없고 라벨 자리에 스피너 */
  isPending?: boolean;
  isFullWidth?: boolean;
  onPress?: () => void;
  /** 라벨만으로 뜻이 부족할 때 */
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

export function buttonColors(t: OtbonTokens, variant: ButtonVariant) {
  const b = t.button;
  switch (variant) {
    case 'primary':
      return { bg: b.primary.bg, fg: b.primary.fg, pressed: b.primary.bgPressed, border: undefined };
    case 'secondary':
      return { bg: b.secondary.bg, fg: b.secondary.fg, pressed: undefined, border: undefined };
    case 'outline':
      return { bg: b.outline.bg, fg: b.outline.fg, pressed: undefined, border: b.outline.border };
    case 'ghost':
      return { bg: 'transparent', fg: b.ghost.fg, pressed: undefined, border: undefined };
    case 'danger':
      return { bg: b.danger.bg, fg: b.danger.fg, pressed: undefined, border: undefined };
    case 'neutral':
      return { bg: b.neutral.bg, fg: b.neutral.fg, pressed: undefined, border: undefined };
  }
}

/** 행동을 실행하는 버튼. docs/specs/button.md (웹 @otbon/react Button과 같은 props) */
export function Button({ children, variant = 'primary', size = 'md', iconStart, iconEnd, isDisabled, isPending, isFullWidth, onPress, accessibilityLabel, style }: ButtonProps) {
  const { t, text } = useOtbon();
  const s = t.button.size[size];
  const c = buttonColors(t, variant);
  const styles = useMemo(
    () =>
      StyleSheet.create({
        root: {
          height: s.height,
          minWidth: s.height,
          paddingHorizontal: s.paddingX,
          borderRadius: s.radius,
          borderWidth: t.borderWidth['1'],
          borderColor: c.border ?? 'transparent',
          backgroundColor: c.bg,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: s.gap,
          overflow: 'hidden',
          alignSelf: isFullWidth ? 'stretch' : 'flex-start',
        },
        disabled: { backgroundColor: variant === 'ghost' ? 'transparent' : t.button.disabled.bg, borderColor: variant === 'outline' ? t.color.border.subtle : 'transparent' },
        label: { ...text(s.type, String(t.button.fontWeight)), color: c.fg },
        labelDisabled: { color: t.button.disabled.fg },
        layer: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 },
        hidden: { opacity: 0 },
        // 버튼은 바깥 2px 링(웹과 같음). 링은 테두리 바깥이라 overflow와 관계없다
        focus: { outlineWidth: t.focusRing.width, outlineOffset: t.focusRing.offset, outlineColor: t.color.border.focus, outlineStyle: 'solid' },
        center: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center' },
      }),
    [t, s, c, variant, isFullWidth, text],
  );
  const inactive = isDisabled || isPending;
  return (
    <Press
      pressScale={inactive ? undefined : t.motion.pressedScale}
      role="button"
      aria-label={accessibilityLabel}
      aria-disabled={isDisabled || undefined}
      aria-busy={isPending || undefined}
      disabled={inactive}
      onPress={onPress}
      style={({ pressed, hovered, focusVisible }) => [
        styles.root,
        isDisabled && styles.disabled,
        !isDisabled && c.pressed && pressed ? { backgroundColor: c.pressed } : !isDisabled && c.pressed && hovered ? { backgroundColor: t.button.primary.bgHover } : null,
        focusVisible && styles.focus,
        style,
      ]}
    >
      {({ pressed, hovered }) => (
        <>
          {/* 상태 층: primary는 브랜드 단계 색, 나머지는 반투명 층(웹과 같은 규칙) */}
          {!isDisabled && !c.pressed && (pressed || hovered) && <View pointerEvents="none" style={[styles.layer, { backgroundColor: pressed ? t.color.state.pressed : t.color.state.hover }]} />}
          <View style={[{ flexDirection: 'row', alignItems: 'center', gap: s.gap }, isPending && styles.hidden]}>
            {withIcon(iconStart, s.icon, isDisabled ? t.button.disabled.fg : c.fg)}
            <Text style={[styles.label, isDisabled && styles.labelDisabled]} numberOfLines={1}>
              {children}
            </Text>
            {withIcon(iconEnd, s.icon, isDisabled ? t.button.disabled.fg : c.fg)}
          </View>
          {isPending && (
            <View style={styles.center} pointerEvents="none">
              <Spinner size={size === 'sm' ? 'sm' : 'md'} color={c.fg} accessibilityLabel="" />
            </View>
          )}
        </>
      )}
    </Press>
  );
}
