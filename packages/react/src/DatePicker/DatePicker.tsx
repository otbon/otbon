import { getLocalTimeZone, parseDate, today, type CalendarDate, type DateValue } from '@internationalized/date';
import type { ReactNode } from 'react';
import { Button } from 'react-aria-components/Button';
import { Calendar, CalendarCell, CalendarGrid, CalendarGridBody, CalendarGridHeader, CalendarHeaderCell } from 'react-aria-components/Calendar';
import { DateInput, DatePicker as AriaDatePicker, DateSegment } from 'react-aria-components/DatePicker';
import { Dialog, Heading } from 'react-aria-components/Dialog';
import { Group } from 'react-aria-components/Group';
import { Popover } from 'react-aria-components/Popover';
import { FieldFooter, FieldLabel, fieldStyles } from '../Field/Field';
import { CalendarIcon, CaretLeftIcon, CaretRightIcon } from '../icons/internal';
import tf from '../TextField/TextField.module.css';
import { cx } from '../utils/cx';
import { readPx } from '../utils/tokens';
import styles from './DatePicker.module.css';

export interface DatePickerProps {
  label: string;
  isLabelHidden?: boolean;
  /** 'YYYY-MM-DD'. 비우면 null */
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
  /** 'YYYY-MM-DD' */
  minValue?: string;
  maxValue?: string;
  /** 고를 수 없는 날(휴무일) */
  isDateUnavailable?: (date: string) => boolean;
  description?: ReactNode;
  errorMessage?: string;
  isInvalid?: boolean;
  isRequired?: boolean;
  isDisabled?: boolean;
  size?: 'md' | 'lg';
  name?: string;
  className?: string;
}

const toDate = (v?: string | null) => (v ? parseDate(v) : v === null ? null : undefined);

/**
 * 날짜 하나를 고르는 입력. 숫자를 바로 치거나 달력에서 고른다. 값은 'YYYY-MM-DD' 글자로 주고받는다.
 * 날짜 표기·주의 시작 요일은 앱의 언어(I18nProvider)를 따른다. docs/specs/date-picker.md
 */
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
  size = 'md',
  name,
  className,
}: DatePickerProps) {
  const invalid = isInvalid || !!errorMessage;
  return (
    <AriaDatePicker<CalendarDate>
      value={toDate(value)}
      defaultValue={toDate(defaultValue)}
      onChange={onChange ? (d: DateValue | null) => onChange(d ? d.toString() : null) : undefined}
      minValue={toDate(minValue) ?? undefined}
      maxValue={toDate(maxValue) ?? undefined}
      isDateUnavailable={isDateUnavailable ? (d) => isDateUnavailable(d.toString()) : undefined}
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
        <DateInput className={styles.input}>{(segment) => <DateSegment segment={segment} className={styles.segment} />}</DateInput>
        <Button className={styles.trigger} aria-label="달력 열기">
          <CalendarIcon />
        </Button>
      </Group>
      <FieldFooter description={description} errorMessage={errorMessage} />
      <Popover className={styles.popover} placement="bottom start" offset={readPx('--ob-popover-offset', 8)}>
        <Dialog className={styles.dialog} aria-label={`${label} 달력`}>
          <OtbonCalendar />
        </Dialog>
      </Popover>
    </AriaDatePicker>
  );
}

function OtbonCalendar() {
  return (
    <Calendar className={styles.calendar}>
      <header className={styles.header}>
        <Button slot="previous" className={styles.nav} aria-label="이전 달">
          <CaretLeftIcon />
        </Button>
        <Heading className={styles.title} />
        <Button slot="next" className={styles.nav} aria-label="다음 달">
          <CaretRightIcon />
        </Button>
      </header>
      <CalendarGrid className={styles.grid} weekdayStyle="narrow">
        <CalendarGridHeader>{(day) => <CalendarHeaderCell className={styles.weekday}>{day}</CalendarHeaderCell>}</CalendarGridHeader>
        <CalendarGridBody>
          {(date) => <CalendarCell date={date} className={styles.cell} data-today={date.compare(today(getLocalTimeZone())) === 0 || undefined} />}
        </CalendarGridBody>
      </CalendarGrid>
    </Calendar>
  );
}
