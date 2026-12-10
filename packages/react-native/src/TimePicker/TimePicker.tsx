import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ScrollView, Text, View, type ScrollViewInstance } from "react-native";
import { BottomSheet } from "../BottomSheet/BottomSheet";
import { Button } from "../Button/Button";
import { FieldFooter, FieldLabel } from "../Field/Field";
import { ClockIcon } from "../icons/internal";
import { useOtbon } from "../theme";
import { Press } from "../utils/Press";
import {
  formatKoreanTime,
  fromParts,
  hasAny,
  HOURS,
  isOutside,
  minutes,
  parseTime,
  PERIODS,
  toParts,
  type TimeParts,
} from "./time";

export interface TimePickerProps {
  label: string;
  isLabelHidden?: boolean;
  /** 'HH:mm'(24시간). 비우면 null */
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
  /** 'HH:mm'. 이보다 이르거나 늦은 시간은 고를 수 없다 */
  minValue?: string;
  maxValue?: string;
  /** 분 간격. 예약은 10·30이 흔하다 */
  minuteStep?: number;
  description?: ReactNode;
  errorMessage?: string;
  isInvalid?: boolean;
  isRequired?: boolean;
  isDisabled?: boolean;
  placeholder?: string;
  size?: "md" | "lg";
}

/** 시간 하나를 고르는 입력. 누르면 아래 시트에서 오전/오후·시·분을 고르고 '확인'으로 정한다. docs/specs/time-picker.md */
export function TimePicker({
  label,
  isLabelHidden,
  value,
  defaultValue,
  onChange,
  minValue,
  maxValue,
  minuteStep = 1,
  description,
  errorMessage,
  isInvalid,
  isRequired,
  isDisabled,
  placeholder = "시간 선택",
  size = "lg",
}: TimePickerProps) {
  const { t, text } = useOtbon();
  const i = t.input;
  const labelId = useId();
  const [inner, setInner] = useState<string | null>(defaultValue ?? null);
  const current = value === undefined ? inner : value;
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<string | null>(current);
  const invalid = isInvalid || !!errorMessage;
  const s = i.size[size];
  const show = () => {
    setDraft(current ?? firstAllowed(minuteStep, minValue, maxValue));
    setOpen(true);
  };
  const confirm = () => {
    if (draft !== null) {
      if (value === undefined) setInner(draft);
      onChange?.(draft);
    }
    setOpen(false);
  };
  return (
    <View>
      <FieldLabel
        isRequired={isRequired}
        isHidden={isLabelHidden}
        nativeID={labelId}
      >
        {label}
      </FieldLabel>
      <Press
        role="button"
        aria-label={`${label}, ${current ? formatKoreanTime(current) : "선택 안 함"}`}
        aria-disabled={isDisabled || undefined}
        aria-invalid={invalid || undefined}
        disabled={isDisabled}
        onPress={show}
        style={{
          height: s.height,
          flexDirection: "row",
          alignItems: "center",
          gap: t.space.sm,
          paddingHorizontal: size === "lg" ? i.size.lg.paddingX : i.paddingX,
          borderWidth: invalid ? 2 : 1,
          borderColor: isDisabled
            ? i.disabled.border
            : invalid
              ? i.default.borderError
              : i.default.border,
          borderRadius: s.radius,
          backgroundColor: isDisabled ? i.disabled.bg : i.default.bg,
        }}
      >
        <Text
          style={[
            text(i.valueType),
            {
              flex: 1,
              color: isDisabled
                ? i.disabled.fg
                : current
                  ? i.default.fg
                  : i.default.placeholder,
              fontVariant: ["tabular-nums"],
            },
          ]}
        >
          {current ? formatKoreanTime(current) : placeholder}
        </Text>
        <ClockIcon size={i.icon} color={t.color.fg.tertiary} />
      </Press>
      <FieldFooter
        description={description}
        errorMessage={errorMessage}
        isInvalid={invalid}
      />
      <BottomSheet
        isOpen={open}
        onOpenChange={setOpen}
        title={label}
        showClose
        scrollable={false}
        footer={
          <Button size="xl" isFullWidth onPress={confirm}>
            확인
          </Button>
        }
      >
        <TimeColumns
          value={draft}
          minValue={minValue}
          maxValue={maxValue}
          minuteStep={minuteStep}
          onChange={setDraft}
        />
      </BottomSheet>
    </View>
  );
}

/** 범위 안 첫 시간. 값이 없을 때 시트를 열면 여기서 시작한다 */
function firstAllowed(step: number, min?: string, max?: string): string {
  for (let h = 9; h < 33; h++) {
    for (const m of minutes(step)) {
      const key = `${String(h % 24).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
      if (!isOutside(key, min, max)) return key;
    }
  }
  return "09:00";
}

/** 오전/오후 · 시 · 분 세 열(원티드 TimeView). 다섯 줄이 보인다(Seed 220 = 44 × 5) */
export function TimeColumns({
  value,
  minValue,
  maxValue,
  minuteStep = 1,
  onChange,
}: {
  value: string | null;
  minValue?: string;
  maxValue?: string;
  minuteStep?: number;
  onChange: (v: string) => void;
}) {
  const { t } = useOtbon();
  const parsed = parseTime(value);
  const parts: TimeParts = parsed
    ? toParts(parsed.h, parsed.m)
    : { period: 0, hour: 9, minute: 0 };
  const pick = (next: Partial<TimeParts>) =>
    onChange(fromParts({ ...parts, ...next }));
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "center",
        gap: t.timePicker.gap,
      }}
    >
      <Column
        label="오전/오후"
        items={PERIODS.map((p, i) => ({
          id: i,
          text: p,
          disabled: !hasAny(i as 0 | 1, null, minuteStep, minValue, maxValue),
        }))}
        selected={parsed ? parts.period : null}
        onSelect={(id) => pick({ period: id as 0 | 1 })}
      />
      <Column
        label="시"
        items={HOURS.map((h) => ({
          id: h,
          text: String(h),
          disabled: !hasAny(parts.period, h, minuteStep, minValue, maxValue),
        }))}
        selected={parsed ? parts.hour : null}
        onSelect={(id) => pick({ hour: id })}
      />
      <Column
        label="분"
        items={minutes(minuteStep).map((m) => ({
          id: m,
          text: String(m).padStart(2, "0"),
          disabled: isOutside(
            fromParts({ ...parts, minute: m }),
            minValue,
            maxValue,
          ),
        }))}
        selected={parsed ? parts.minute : null}
        onSelect={(id) => pick({ minute: id })}
      />
    </View>
  );
}

function Column({
  label,
  items,
  selected,
  onSelect,
}: {
  label: string;
  items: { id: number; text: string; disabled: boolean }[];
  selected: number | null;
  onSelect: (id: number) => void;
}) {
  const { t, text } = useOtbon();
  const tp = t.timePicker;
  const ref = useRef<ScrollViewInstance>(null);
  const index = items.findIndex((i) => i.id === selected);
  // 열 때 고른 칸이 가운데 오게 한다
  useEffect(() => {
    if (index >= 0)
      ref.current?.scrollTo({
        y: Math.max(0, (index - 2) * tp.itemHeight),
        animated: false,
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <View role="radiogroup" aria-label={label}>
      <ScrollView
        ref={ref}
        style={{
          width: tp.columnWidth,
          maxHeight: tp.itemHeight * 5,
          flexGrow: 0,
        }}
        showsVerticalScrollIndicator={false}
      >
        {items.map((item) => {
          const on = item.id === selected;
          return (
            <Press
              key={item.id}
              role="radio"
              aria-label={item.text}
              aria-checked={on}
              aria-disabled={item.disabled || undefined}
              disabled={item.disabled}
              onPress={() => onSelect(item.id)}
              style={({ pressed }) => ({
                height: tp.itemHeight,
                alignItems: "center",
                justifyContent: "center",
                borderRadius: tp.itemRadius,
                backgroundColor: on
                  ? tp.color.selectedBg
                  : pressed
                    ? t.color.state.pressed
                    : "transparent",
              })}
            >
              <Text
                style={[
                  text(
                    tp.itemType,
                    on ? String(t.fontWeight.semibold) : undefined,
                  ),
                  {
                    color: item.disabled
                      ? tp.color.itemDisabled
                      : on
                        ? tp.color.selectedFg
                        : tp.color.item,
                    fontVariant: ["tabular-nums"],
                  },
                ]}
              >
                {item.text}
              </Text>
            </Press>
          );
        })}
      </ScrollView>
    </View>
  );
}
