import { useRef, useState } from 'react';
import { Text, View, type AccessibilityActionEvent, type GestureResponderEvent } from 'react-native';
import { useOtbon } from '../theme';

type SliderValue = number | [number, number];

export interface SliderMark {
  value: number;
  label: string;
}

export interface SliderProps<T extends SliderValue = number> {
  label: string;
  isLabelHidden?: boolean;
  /** 숫자 하나, 또는 범위 [최소, 최대] */
  value?: T;
  defaultValue?: T;
  onChange?: (value: T) => void;
  /** 손을 뗐을 때(서버 요청은 여기서) */
  onChangeEnd?: (value: T) => void;
  minValue?: number;
  maxValue?: number;
  step?: number;
  /** 값 글자. 오른쪽 위와 스크린리더가 같은 글자를 쓴다 */
  formatValue?: (value: number) => string;
  isValueHidden?: boolean;
  marks?: SliderMark[];
  /** 범위일 때 손잡이 이름. 기본 ['최소', '최대'] */
  thumbLabels?: [string, string];
  isDisabled?: boolean;
}

/** 막대를 끌어 숫자나 범위를 고른다. docs/specs/slider.md */
export function Slider<T extends SliderValue = number>({
  label,
  isLabelHidden,
  value,
  defaultValue,
  onChange,
  onChangeEnd,
  minValue = 0,
  maxValue = 100,
  step = 1,
  formatValue = (v) => String(v),
  isValueHidden,
  marks,
  thumbLabels = ['최소', '최대'],
  isDisabled,
}: SliderProps<T>) {
  const { t, text } = useOtbon();
  const s = t.slider;
  const [inner, setInner] = useState<T>(defaultValue ?? (minValue as T));
  const current = value ?? inner;
  const values = (Array.isArray(current) ? current : [current]) as number[];
  const isRange = values.length > 1;
  const [width, setWidth] = useState(0);
  const active = useRef(0);
  const latest = useRef(values);
  latest.current = values;

  const span = maxValue - minValue || 1;
  const snap = (v: number) => Math.min(maxValue, Math.max(minValue, Math.round((v - minValue) / step) * step + minValue));
  const emit = (next: number[], end = false) => {
    const out = (isRange ? [next[0], next[1]] : next[0]) as T;
    if (!end) {
      if (next.every((v, i) => v === latest.current[i])) return;
      if (value === undefined) setInner(out);
      onChange?.(out);
    } else onChangeEnd?.(out);
  };
  const setThumb = (i: number, v: number) => {
    const next = [...latest.current];
    const lo = isRange && i === 1 ? next[0] : minValue;
    const hi = isRange && i === 0 ? next[1] : maxValue;
    next[i] = Math.min(hi, Math.max(lo, snap(v)));
    emit(next);
    latest.current = next;
  };
  // 막대 폭에서 손잡이 반지름만큼 뺀 곳이 움직이는 길이(웹과 같음)
  const usable = Math.max(1, width - s.thumb);
  const xOf = (v: number) => ((v - minValue) / span) * usable;
  const valueAt = (x: number) => minValue + ((x - s.thumb / 2) / usable) * span;

  const grant = (e: GestureResponderEvent) => {
    const v = valueAt(e.nativeEvent.locationX);
    active.current = isRange ? (Math.abs(v - values[0]) <= Math.abs(v - values[1]) ? 0 : 1) : 0;
    setThumb(active.current, v);
  };
  const move = (e: GestureResponderEvent) => setThumb(active.current, valueAt(e.nativeEvent.locationX));
  const release = () => emit(latest.current, true);

  const fillLeft = isRange ? xOf(values[0]) + s.thumb / 2 : 0;
  const fillRight = xOf(values[isRange ? 1 : 0]) + s.thumb / 2;
  const showHead = !isLabelHidden || !isValueHidden;

  return (
    <View style={{ width: '100%' }}>
      {showHead && (
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: t.space.sm }}>
          {!isLabelHidden ? <Text style={[text(s.labelType), { color: s.color.label, flexShrink: 1 }]}>{label}</Text> : <View />}
          {!isValueHidden && (
            <Text aria-hidden style={[text(s.labelType), { color: t.color.fg.default, fontVariant: ['tabular-nums'] }]}>
              {values.map(formatValue).join(' ~ ')}
            </Text>
          )}
        </View>
      )}
      <View
        onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        onStartShouldSetResponder={() => !isDisabled}
        onMoveShouldSetResponder={() => !isDisabled}
        onResponderTerminationRequest={() => false}
        onResponderGrant={grant}
        onResponderMove={move}
        onResponderRelease={release}
        onResponderTerminate={release}
        style={{ height: s.height, justifyContent: 'center' }}
      >
        <View pointerEvents="none" style={{ height: s.trackHeight, borderRadius: s.trackHeight, backgroundColor: s.color.track }} />
        <View
          pointerEvents="none"
          style={{ position: 'absolute', left: fillLeft, width: Math.max(0, fillRight - fillLeft), height: s.trackHeight, borderRadius: s.trackHeight, backgroundColor: isDisabled ? s.color.fillDisabled : s.color.fill }}
        />
        {width > 0 &&
          values.map((v, i) => (
            <View
              key={i}
              pointerEvents="none"
              role="slider"
              aria-label={isRange ? `${label} ${thumbLabels[i]}` : label}
              aria-disabled={isDisabled || undefined}
              accessibilityValue={{ min: minValue, max: maxValue, now: v, text: formatValue(v) }}
              accessibilityActions={isDisabled ? undefined : [{ name: 'increment' }, { name: 'decrement' }]}
              onAccessibilityAction={(e: AccessibilityActionEvent) => {
                setThumb(i, v + (e.nativeEvent.actionName === 'increment' ? step : -step));
                emit(latest.current, true);
              }}
              style={{
                position: 'absolute',
                left: xOf(v),
                width: s.thumb,
                height: s.thumb,
                borderRadius: s.thumb / 2,
                borderWidth: 1,
                borderColor: s.color.thumbBorder,
                backgroundColor: s.color.thumb,
                boxShadow: isDisabled ? undefined : s.thumbElevation,
              }}
            />
          ))}
      </View>
      {!!marks?.length && width > 0 && (
        <View aria-hidden style={{ height: s.markType.lineHeight }}>
          {marks.map((m) => {
            const edge = m.value <= minValue ? 'start' : m.value >= maxValue ? 'end' : undefined;
            const x = xOf(m.value) + s.thumb / 2;
            return (
              <Text
                key={m.value}
                numberOfLines={1}
                style={[
                  text(s.markType),
                  { position: 'absolute', color: isDisabled ? t.color.fg.disabled : s.color.mark },
                  edge === 'start' ? { left: 0 } : edge === 'end' ? { right: 0 } : { left: x - 60, width: 120, textAlign: 'center' },
                ]}
              >
                {m.label}
              </Text>
            );
          })}
        </View>
      )}
    </View>
  );
}
