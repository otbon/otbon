import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { AccessibilityInfo, Animated, Text, TextInput, View } from 'react-native';
import { FieldFooter, FieldLabel } from '../Field/Field';
import { useOtbon } from '../theme';

export interface OtpFieldProps {
  label: string;
  isLabelHidden?: boolean;
  /** 자릿수. 기본 6 */
  length?: number;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  description?: ReactNode;
  errorMessage?: string;
  isInvalid?: boolean;
  isDisabled?: boolean;
  autoFocus?: boolean;
}

/** 받은 인증번호를 한 칸에 한 자씩. 입력칸은 하나(문자 자동 채우기·붙여넣기). docs/specs/otp-field.md */
export function OtpField({ label, isLabelHidden, length = 6, value, defaultValue, onChange, onComplete, description, errorMessage, isInvalid, isDisabled, autoFocus }: OtpFieldProps) {
  const { t, text } = useOtbon();
  const o = t.otp;
  const labelId = useId();
  const [inner, setInner] = useState(defaultValue ?? '');
  const current = (value ?? inner).slice(0, length);
  const [focused, setFocused] = useState(false);
  const invalid = isInvalid || !!errorMessage;
  const blink = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!focused) return;
    let loop: Animated.CompositeAnimation | undefined;
    AccessibilityInfo.isReduceMotionEnabled?.().then((reduce) => {
      if (reduce) return;
      loop = Animated.loop(Animated.sequence([Animated.timing(blink, { toValue: 0, duration: 0, delay: 500, useNativeDriver: true }), Animated.timing(blink, { toValue: 1, duration: 0, delay: 500, useNativeDriver: true })]));
      loop.start();
    });
    return () => loop?.stop();
  }, [focused, blink]);

  const set = (raw: string) => {
    const next = raw.replace(/\D/g, '').slice(0, length);
    if (next === current) return;
    if (value === undefined) setInner(next);
    onChange?.(next);
    if (next.length === length) onComplete?.(next);
  };
  const active = Math.min(current.length, length - 1);

  return (
    <View>
      <FieldLabel isHidden={isLabelHidden} nativeID={labelId}>
        {label}
      </FieldLabel>
      <View style={{ flexDirection: 'row', gap: o.gap, alignSelf: 'flex-start' }}>
        {Array.from({ length }, (_, i) => {
          const on = focused && i === active;
          const border = isDisabled ? t.input.disabled.border : invalid ? o.color.borderError : on ? o.color.borderFocus : o.color.border;
          const bw = invalid || on ? 2 : 1;
          return (
            <View
              key={i}
              aria-hidden
              style={{
                width: o.cellWidth,
                height: o.cellHeight,
                borderRadius: o.radius,
                borderWidth: bw,
                borderColor: border,
                backgroundColor: isDisabled ? t.input.disabled.bg : o.color.bg,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {current[i] ? (
                <Text style={[text(o.valueType), { color: isDisabled ? t.input.disabled.fg : o.color.fg, fontVariant: ['tabular-nums'] }]}>{current[i]}</Text>
              ) : on && current.length < length ? (
                <Animated.View style={{ width: 2, height: o.valueType.fontSize, backgroundColor: o.color.caret, opacity: blink }} />
              ) : null}
            </View>
          );
        })}
        <TextInput
          aria-label={isLabelHidden ? label : undefined}
          aria-labelledby={isLabelHidden ? undefined : labelId}
          aria-invalid={invalid || undefined}
          aria-disabled={isDisabled || undefined}
          editable={!isDisabled}
          value={current}
          onChangeText={set}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          autoComplete="sms-otp"
          autoFocus={autoFocus}
          caretHidden
          contextMenuHidden={false}
          selection={{ start: current.length, end: current.length }}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          // 칸 전체를 덮는 보이지 않는 입력칸(누르면 키보드가 뜬다).
          // opacity 0이면 Android에서 포커스를 받지 않고, 글자색 transparent는 Android(새 구조)에서 무시돼 숫자가 비친다.
          // 그래서 거의 0인 opacity로 숨긴다
          underlineColorAndroid="transparent"
          cursorColor="transparent"
          selectionColor="transparent"
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.011, color: 'transparent', backgroundColor: 'transparent', fontSize: 16, padding: 0 }}
        />
      </View>
      <FieldFooter description={description} errorMessage={errorMessage} isInvalid={invalid} />
    </View>
  );
}
