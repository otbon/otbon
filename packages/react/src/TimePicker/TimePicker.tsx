import { Time } from '@internationalized/date';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Button } from 'react-aria-components/Button';
import { DateInput, DateSegment, TimeField, type TimeValue } from 'react-aria-components/TimeField';
import { Dialog, DialogTrigger } from 'react-aria-components/Dialog';
import { Group } from 'react-aria-components/Group';
import { ListBox, ListBoxItem } from 'react-aria-components/ListBox';
import { Popover } from 'react-aria-components/Popover';
import ds from '../DatePicker/DatePicker.module.css';
import { FieldFooter, FieldLabel, fieldStyles } from '../Field/Field';
import { ClockIcon } from '../icons/internal';
import tf from '../TextField/TextField.module.css';
import { cx } from '../utils/cx';
import { readPx } from '../utils/tokens';
import { fromParts, hasAny, HOURS, isOutside, minutes, parseTime, PERIODS, toKey, toParts, type TimeParts } from './time';
import styles from './TimePicker.module.css';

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
  size?: 'md' | 'lg';
  name?: string;
  className?: string;
}

const toTime = (v?: string | null) => {
  const t = parseTime(v);
  return t ? new Time(t.h, t.m) : null;
};

/**
 * 시간 하나를 고르는 입력. 숫자를 바로 치거나 오전/오후·시·분 목록에서 고른다. 값은 'HH:mm' 글자로 주고받는다.
 * 날짜와 함께 고를 때는 DatePicker 옆에 둔다. docs/specs/time-picker.md
 */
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
  size = 'md',
  name,
  className,
}: TimePickerProps) {
  const [own, setOwn] = useState<string | null>(defaultValue ?? null);
  const current = value !== undefined ? value : own;
  const [open, setOpen] = useState(false);
  const invalid = isInvalid || !!errorMessage;
  const set = (v: string | null) => {
    if (value === undefined) setOwn(v);
    onChange?.(v);
  };

  return (
    <TimeField
      value={toTime(current)}
      onChange={(t: TimeValue | null) => set(t ? toKey(t.hour, t.minute) : null)}
      minValue={toTime(minValue) ?? undefined}
      maxValue={toTime(maxValue) ?? undefined}
      isInvalid={invalid}
      isRequired={isRequired}
      isDisabled={isDisabled}
      name={name}
      className={cx(fieldStyles.field, className)}
    >
      <FieldLabel isRequired={isRequired} isHidden={isLabelHidden}>
        {label}
      </FieldLabel>
      <Group className={tf.box} data-size={size}>
        <DateInput className={ds.input}>{(segment) => <DateSegment segment={segment} className={ds.segment} />}</DateInput>
        <DialogTrigger isOpen={open} onOpenChange={setOpen}>
          <Button className={ds.trigger} aria-label="시간 목록 열기" isDisabled={isDisabled}>
            <ClockIcon />
          </Button>
          <Popover className={ds.popover} placement="bottom start" offset={readPx('--ob-popover-offset', 8)}>
            <Dialog className={ds.dialog} aria-label={`${label} 시간`}>
              <TimeColumns
                value={current}
                minValue={minValue}
                maxValue={maxValue}
                minuteStep={minuteStep}
                onChange={(v, done) => {
                  set(v);
                  if (done) setOpen(false);
                }}
              />
            </Dialog>
          </Popover>
        </DialogTrigger>
      </Group>
      <FieldFooter description={description} errorMessage={errorMessage} />
    </TimeField>
  );
}

interface ColumnsProps {
  value: string | null;
  minValue?: string;
  maxValue?: string;
  minuteStep: number;
  /** done: 분까지 골랐다(목록을 닫는다) */
  onChange: (value: string, done: boolean) => void;
}

/** 오전/오후 · 시 · 분 세 열(원티드 TimeView). 시트·팝오버 안에 둔다 */
function TimeColumns({ value, minValue, maxValue, minuteStep, onChange }: ColumnsProps) {
  const t = parseTime(value);
  const parts: TimeParts = t ? toParts(t.h, t.m) : { period: 0, hour: 9, minute: 0 };
  const pick = (next: Partial<TimeParts>, done: boolean) => onChange(fromParts({ ...parts, ...next }), done);
  const off = (p: Partial<TimeParts>) => isOutside(fromParts({ ...parts, ...p }), minValue, maxValue);

  return (
    <div className={styles.columns}>
      <Column
        label="오전/오후"
        items={PERIODS.map((p, i) => ({ id: i, text: p, disabled: !hasAny(i as 0 | 1, null, minuteStep, minValue, maxValue) }))}
        selected={t ? parts.period : null}
        onSelect={(id) => pick({ period: id as 0 | 1 }, false)}
      />
      <Column
        label="시"
        items={HOURS.map((h) => ({ id: h, text: String(h), disabled: !hasAny(parts.period, h, minuteStep, minValue, maxValue) }))}
        selected={t ? parts.hour : null}
        onSelect={(id) => pick({ hour: id }, false)}
      />
      <Column
        label="분"
        items={minutes(minuteStep).map((m) => ({ id: m, text: String(m).padStart(2, '0'), disabled: off({ minute: m }) }))}
        selected={t ? parts.minute : null}
        onSelect={(id) => pick({ minute: id }, true)}
      />
    </div>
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
  const ref = useRef<HTMLDivElement>(null);
  // 열 때 고른 칸이 가운데 오게 한다
  // 팝오버가 자리를 잡은 뒤(다음 프레임)에 맞춘다
  useEffect(() => {
    const list = ref.current;
    const id = requestAnimationFrame(() => {
      const item = list?.querySelector<HTMLElement>('[data-selected]');
      if (list && item) list.scrollTop = item.offsetTop - (list.clientHeight - item.offsetHeight) / 2;
    });
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <ListBox
      ref={ref}
      aria-label={label}
      className={styles.column}
      selectionMode="single"
      disallowEmptySelection
      selectedKeys={selected === null ? [] : [selected]}
      disabledKeys={items.filter((i) => i.disabled).map((i) => i.id)}
      onSelectionChange={(keys) => {
        const k = [...(keys as Set<number>)][0];
        if (k !== undefined) onSelect(k);
      }}
    >
      {items.map((i) => (
        <ListBoxItem key={i.id} id={i.id} textValue={i.text} className={styles.item}>
          {i.text}
        </ListBoxItem>
      ))}
    </ListBox>
  );
}
