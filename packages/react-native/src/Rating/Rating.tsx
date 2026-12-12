import { useRef, useState } from 'react';
import { Text, View, type AccessibilityActionEvent, type GestureResponderEvent } from 'react-native';
import { StarIcon } from '../icons/internal';
import { useOtbon } from '../theme';

export interface RatingProps {
  label?: string;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** 별 개수. 기본 5 */
  maxValue?: number;
  /** 보여 주기만. 0.5 단위까지 반만 칠한다 */
  isReadOnly?: boolean;
  isDisabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  isValueShown?: boolean;
  count?: number;
}

const clamp = (v: number, max: number) => Math.min(max, Math.max(0, v));

/** 별점 고르기와 보여 주기. docs/specs/rating.md */
export function Rating({ label = '별점', value, defaultValue, onChange, maxValue = 5, isReadOnly, isDisabled, size, isValueShown, count }: RatingProps) {
  const { t, text } = useOtbon();
  const r = t.rating;
  const sz = r.size[size ?? (isReadOnly ? 'sm' : 'md')];
  const [inner, setInner] = useState(defaultValue ?? 0);
  const current = clamp(value ?? inner, maxValue);
  const latest = useRef(current);
  latest.current = current;
  const rowWidth = maxValue * sz.icon + (maxValue - 1) * sz.gap;

  const set = (v: number) => {
    const next = clamp(Math.round(v), maxValue);
    if (next === latest.current) return;
    latest.current = next;
    if (value === undefined) setInner(next);
    onChange?.(next);
  };
  // 누른 자리의 별까지(별의 왼쪽 반을 눌러도 그 별)
  const fromTouch = (e: GestureResponderEvent) => set(Math.ceil(clamp(e.nativeEvent.locationX / rowWidth, 1) * maxValue) || 1);

  const stars = (
    <View pointerEvents="none" style={{ flexDirection: 'row', gap: sz.gap, width: rowWidth }}>
      {Array.from({ length: maxValue }, (_, i) => {
        const fill = clamp(current - i, 1);
        const part = isReadOnly ? Math.round(fill * 2) / 2 : Math.round(fill);
        return (
          <View key={i} style={{ width: sz.icon, height: sz.icon }}>
            <StarIcon size={sz.icon} color={r.color.empty} />
            {part > 0 && (
              <View style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: sz.icon * part, overflow: 'hidden' }}>
                <StarIcon size={sz.icon} color={isDisabled ? t.color.fg.disabled : r.color.fill} />
              </View>
            )}
          </View>
        );
      })}
    </View>
  );

  if (isReadOnly) {
    const textValue = Number.isInteger(current) ? String(current) : current.toFixed(1);
    const n = count?.toLocaleString('ko-KR');
    // 스타일 안에 `x.value`를 그대로 쓰면 reanimated의 Babel 플러그인이 공유 값으로 착각해 reanimated를 불러오는 코드를 끼워 넣는다
    const valueColor = r.color.value;
    return (
      <View accessible role="img" aria-label={`${label} ${maxValue}점 만점에 ${textValue}점${n !== undefined ? `, ${n}개` : ''}`} style={{ flexDirection: 'row', alignItems: 'center', gap: size === 'sm' || !size ? t.space['2xs'] : t.space.xs, alignSelf: 'flex-start' }}>
        {stars}
        {isValueShown && <Text style={[text(r.valueType, String(t.fontWeight.semibold)), { color: valueColor, fontVariant: ['tabular-nums'] }]}>{textValue}</Text>}
        {n !== undefined && <Text style={[text(r.countType), { color: r.color.count }]}>({n})</Text>}
      </View>
    );
  }

  return (
    <View
      role="slider"
      aria-label={label}
      aria-disabled={isDisabled || undefined}
      accessibilityValue={{ min: 0, max: maxValue, now: current, text: `${maxValue}점 만점 중 ${current}점` }}
      accessibilityActions={isDisabled ? undefined : [{ name: 'increment' }, { name: 'decrement' }]}
      onAccessibilityAction={(e: AccessibilityActionEvent) => set(current + (e.nativeEvent.actionName === 'increment' ? 1 : -1))}
      onStartShouldSetResponder={() => !isDisabled}
      onMoveShouldSetResponder={() => !isDisabled}
      onResponderTerminationRequest={() => false}
      onResponderGrant={fromTouch}
      onResponderMove={fromTouch}
      style={{ minHeight: t.size.touchMin, justifyContent: 'center', alignSelf: 'flex-start' }}
    >
      {stars}
    </View>
  );
}
