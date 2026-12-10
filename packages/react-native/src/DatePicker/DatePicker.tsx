import { useId, useState, type ReactNode } from 'react';
import { Text, View } from 'react-native';
import { BottomSheet } from '../BottomSheet/BottomSheet';
import { FieldFooter, FieldLabel } from '../Field/Field';
import { IconButton } from '../IconButton/IconButton';
import { CalendarIcon, CaretLeftIcon, CaretRightIcon } from '../icons/internal';
import { useOtbon } from '../theme';
import { Press } from '../utils/Press';
import { addMonth, formatKorean, monthCells, parseKey, todayKey, WEEKDAYS } from './calendar';

export interface DatePickerProps {
  label: string;
  isLabelHidden?: boolean;
  /** 'YYYY-MM-DD'. 비우면 null */
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
  minValue?: string;
  maxValue?: string;
  isDateUnavailable?: (date: string) => boolean;
  description?: ReactNode;
  errorMessage?: string;
  isInvalid?: boolean;
  isRequired?: boolean;
  isDisabled?: boolean;
  placeholder?: string;
  /** 값 글자. 기본 "2026년 12월 10일" */
  formatValue?: (date: string) => string;
  size?: 'md' | 'lg';
}

/** 날짜 하나를 고르는 입력. 누르면 아래 시트의 달력이 열린다. docs/specs/date-picker.md */
export function DatePicker({
  label,
  isLabelHidden,
  value,
  defaultValue,
  onChange,
  minValue,
  maxValue,
  isDateUnavailable,
  description,
  errorMessage,
  isInvalid,
  isRequired,
  isDisabled,
  placeholder = '날짜 선택',
  formatValue = formatKorean,
  size = 'lg',
}: DatePickerProps) {
  const { t, text } = useOtbon();
  const i = t.input;
  const labelId = useId();
  const [inner, setInner] = useState<string | null>(defaultValue ?? null);
  const current = value === undefined ? inner : value;
  const [open, setOpen] = useState(false);
  const invalid = isInvalid || !!errorMessage;
  const set = (v: string | null) => {
    if (value === undefined) setInner(v);
    onChange?.(v);
  };
  const s = i.size[size];
  return (
    <View>
      <FieldLabel isRequired={isRequired} isHidden={isLabelHidden} nativeID={labelId}>
        {label}
      </FieldLabel>
      <Press
        role="button"
        aria-label={`${label}, ${current ? formatValue(current) : '선택 안 함'}`}
        aria-disabled={isDisabled || undefined}
        aria-invalid={invalid || undefined}
        disabled={isDisabled}
        onPress={() => setOpen(true)}
        style={{
          height: s.height,
          flexDirection: 'row',
          alignItems: 'center',
          gap: t.space.sm,
          paddingHorizontal: size === 'lg' ? i.size.lg.paddingX : i.paddingX,
          borderWidth: invalid ? 2 : 1,
          borderColor: isDisabled ? i.disabled.border : invalid ? i.default.borderError : i.default.border,
          borderRadius: s.radius,
          backgroundColor: isDisabled ? i.disabled.bg : i.default.bg,
        }}
      >
        <Text style={[text(i.valueType), { flex: 1, color: isDisabled ? i.disabled.fg : current ? i.default.fg : i.default.placeholder }]}>{current ? formatValue(current) : placeholder}</Text>
        <CalendarIcon size={i.icon} color={t.color.fg.tertiary} />
      </Press>
      <FieldFooter description={description} errorMessage={errorMessage} isInvalid={invalid} />
      <BottomSheet isOpen={open} onOpenChange={setOpen} title={label} showClose scrollable={false}>
        <Calendar
          value={current}
          minValue={minValue}
          maxValue={maxValue}
          isDateUnavailable={isDateUnavailable}
          onSelect={(d) => {
            set(d);
            setOpen(false);
          }}
        />
      </BottomSheet>
    </View>
  );
}

/** 한 달 달력. 날짜를 누르면 onSelect */
export function Calendar({ value, minValue, maxValue, isDateUnavailable, onSelect }: { value?: string | null; minValue?: string; maxValue?: string; isDateUnavailable?: (d: string) => boolean; onSelect: (d: string) => void }) {
  const { t, text } = useOtbon();
  const c = t.calendar;
  const today = todayKey();
  const start = parseKey(value ?? today);
  const [view, setView] = useState({ y: start.y, m: start.m });
  const cells = monthCells(view.y, view.m);
  const minMonth = minValue ? minValue.slice(0, 7) : undefined;
  const maxMonth = maxValue ? maxValue.slice(0, 7) : undefined;
  const ym = `${view.y}-${String(view.m).padStart(2, '0')}`;
  const blocked = (d: string) => (minValue && d < minValue) || (maxValue && d > maxValue) || !!isDateUnavailable?.(d);
  const weeks: (string | null)[][] = [];
  for (let k = 0; k < cells.length; k += 7) weeks.push(cells.slice(k, k + 7));

  return (
    <View style={{ alignSelf: 'center', paddingHorizontal: c.padding, paddingBottom: c.padding }}>
      <View style={{ height: c.headerHeight, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <IconButton icon={<CaretLeftIcon />} accessibilityLabel="이전 달" isDisabled={!!minMonth && ym <= minMonth} onPress={() => setView(addMonth(view.y, view.m, -1))} />
        <Text aria-live="polite" style={[text(c.titleType), { color: c.color.title }]}>
          {view.y}년 {view.m}월
        </Text>
        <IconButton icon={<CaretRightIcon />} accessibilityLabel="다음 달" isDisabled={!!maxMonth && ym >= maxMonth} onPress={() => setView(addMonth(view.y, view.m, 1))} />
      </View>
      <View style={{ flexDirection: 'row' }} aria-hidden>
        {WEEKDAYS.map((w) => (
          <Text key={w} style={[text(c.weekdayType), { width: c.cell, height: c.weekdayHeight, lineHeight: c.weekdayHeight, textAlign: 'center', color: c.color.weekday }]}>
            {w}
          </Text>
        ))}
      </View>
      {weeks.map((week, wi) => (
        <View key={wi} style={{ flexDirection: 'row' }}>
          {Array.from({ length: 7 }, (_, k) => {
            const d = week[k];
            if (!d) return <View key={k} style={{ width: c.cell, height: c.cell }} />;
            const day = Number(d.slice(8));
            const sel = d === value;
            const off = blocked(d);
            const isToday = d === today;
            return (
              <Press
                key={k}
                role="button"
                aria-label={`${view.m}월 ${day}일${isToday ? ', 오늘' : ''}${off ? ', 고를 수 없음' : ''}`}
                aria-selected={sel}
                aria-disabled={off || undefined}
                disabled={!!off}
                onPress={() => onSelect(d)}
                style={{ width: c.cell, height: c.cell, alignItems: 'center', justifyContent: 'center' }}
              >
                {({ pressed }) => (
                  <View style={{ width: c.day, height: c.day, borderRadius: c.day / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: sel ? c.color.selectedBg : pressed ? t.color.state.pressed : 'transparent' }}>
                    <Text
                      style={[
                        text(c.dayType, String(sel ? t.fontWeight.semibold : isToday ? t.fontWeight.bold : t.fontWeight.medium)),
                        { lineHeight: undefined, color: sel ? c.color.selectedFg : off ? c.color.dayOutside : isToday ? c.color.today : c.color.day, textDecorationLine: off ? 'line-through' : 'none', fontVariant: ['tabular-nums'] },
                      ]}
                    >
                      {day}
                    </Text>
                  </View>
                )}
              </Press>
            );
          })}
        </View>
      ))}
    </View>
  );
}
