import { useEffect, useRef, type ReactNode } from 'react';
import { Animated, Text, View } from 'react-native';
import { Spinner } from '../Spinner/Spinner';
import { useOtbon } from '../theme';
import { Press } from '../utils/Press';
import { useControllable } from '../utils/useControllable';

export interface SwitchProps {
  children: string;
  description?: ReactNode;
  isSelected?: boolean;
  defaultSelected?: boolean;
  onChange?: (isSelected: boolean) => void;
  isDisabled?: boolean;
  /** 서버에 반영 중: 바꿀 수 없고 손잡이에 스피너 */
  isPending?: boolean;
  /** 앱 설정 목록은 lg */
  size?: 'md' | 'lg';
}

/** 바로 반영되는 켜고 끄기. 줄은 ListItem과 같은 크기, 스위치는 [라벨/설명] 묶음 가운데. docs/specs/switch.md */
export function Switch({ children, description, isSelected, defaultSelected, onChange, isDisabled, isPending, size = 'lg' }: SwitchProps) {
  const { t, text } = useOtbon();
  const [on, setOn] = useControllable(isSelected, !!defaultSelected, onChange);
  const sz = t.switch.size[size];
  const pad = (sz.trackHeight - sz.thumb) / 2;
  const x = useRef(new Animated.Value(on ? 1 : 0)).current;
  useEffect(() => {
    Animated.timing(x, { toValue: on ? 1 : 0, duration: t.motion.duration.fast, useNativeDriver: true }).start();
  }, [on, x, t.motion.duration.fast]);
  const c = t.switch.color;
  const disabled = isDisabled || isPending;
  return (
    <Press
      role="switch"
      aria-checked={on}
      aria-disabled={isDisabled || undefined}
      aria-busy={isPending || undefined}
      disabled={disabled}
      onPress={() => setOn(!on)}
      style={{ flexDirection: 'row', alignItems: 'center', gap: t.space.md, minHeight: t.listItem.minHeight, paddingVertical: t.listItem.paddingY }}
    >
      {({ focusVisible }) => (
        <>
          <View style={{ flex: 1, gap: t.space['2xs'] }}>
            <Text style={[text(t.listItem.titleType), { color: isDisabled ? t.color.fg.disabled : t.color.fg.default }]}>{children}</Text>
            {typeof description === 'string' ? <Text style={[text(t.listItem.descriptionType), { color: t.color.fg.tertiary }]}>{description}</Text> : description}
          </View>
          <View
            style={{
              width: sz.trackWidth,
              height: sz.trackHeight,
              borderRadius: sz.trackHeight / 2,
              backgroundColor: isDisabled ? c.trackDisabled : on ? c.trackOn : c.trackOff,
              justifyContent: 'center',
              outlineWidth: focusVisible ? t.focusRing.width : 0,
              outlineOffset: t.focusRing.offset,
              outlineColor: t.color.border.focus,
              outlineStyle: 'solid',
            }}
          >
            <Animated.View
              style={{
                width: sz.thumb,
                height: sz.thumb,
                borderRadius: sz.thumb / 2,
                marginLeft: pad,
                backgroundColor: isDisabled ? c.thumbDisabled : on ? c.thumbOn : c.thumbOff,
                alignItems: 'center',
                justifyContent: 'center',
                transform: [{ translateX: x.interpolate({ inputRange: [0, 1], outputRange: [0, sz.trackWidth - sz.thumb - pad * 2] }) }],
              }}
            >
              {isPending && <Spinner size="sm" color={on ? c.trackOn : c.trackOff} accessibilityLabel="" />}
            </Animated.View>
          </View>
        </>
      )}
    </Press>
  );
}
