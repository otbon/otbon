import { useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import { useReduceMotion } from './useReduceMotion';

export interface PressState {
  pressed: boolean;
  /** 마우스·트랙패드(React Native Web, iPad 포인터)에서만 */
  hovered: boolean;
  /** 키보드로 왔을 때만(웹의 :focus-visible). 누르기로 생긴 포커스는 제외 */
  focusVisible: boolean;
}

export interface PressProps extends Omit<PressableProps, 'children' | 'style'> {
  children?: ReactNode | ((state: PressState) => ReactNode);
  style?: StyleProp<ViewStyle> | ((state: PressState) => StyleProp<ViewStyle>);
  ref?: ComponentProps<typeof Pressable>['ref'];
  /** 누르는 동안 이 비율로 작아진다(motion.pressed-scale). 동작 줄이기가 켜져 있으면 무시 */
  pressScale?: number;
}

/**
 * Pressable에 hover·키보드 포커스 상태를 더한 것. 웹 React Aria의 data-hovered·data-focus-visible에 해당한다.
 * 상태 그리기 규칙은 docs/specs/README.md '상태를 그리는 법'.
 */
export function Press({ children, style, onHoverIn, onHoverOut, onFocus, onBlur, onPressIn, onPressOut, ref, pressScale, ...rest }: PressProps) {
  const reduce = useReduceMotion(pressScale !== undefined);
  const [hovered, setHovered] = useState(false);
  const [focusVisible, setFocusVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const pointer = useRef(0);
  const state: PressState = { pressed, hovered, focusVisible };
  return (
    <Pressable
      {...rest}
      ref={ref}
      onHoverIn={(e) => {
        setHovered(true);
        onHoverIn?.(e);
      }}
      onHoverOut={(e) => {
        setHovered(false);
        onHoverOut?.(e);
      }}
      onPressIn={(e) => {
        pointer.current = Date.now();
        setPressed(true);
        onPressIn?.(e);
      }}
      onPressOut={(e) => {
        setPressed(false);
        onPressOut?.(e);
      }}
      onFocus={(e) => {
        if (Date.now() - pointer.current > 300) setFocusVisible(true);
        onFocus?.(e);
      }}
      onBlur={(e) => {
        setFocusVisible(false);
        onBlur?.(e);
      }}
      style={[typeof style === 'function' ? style(state) : style, pressScale !== undefined && pressed && !reduce ? { transform: [{ scale: pressScale }] } : null]}
    >
      {typeof children === 'function' ? children(state) : children}
    </Pressable>
  );
}
