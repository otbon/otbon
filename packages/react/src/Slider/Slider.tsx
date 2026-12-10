import { useLayoutEffect, useRef } from 'react';
import { Label } from 'react-aria-components/Label';
import { Slider as AriaSlider, SliderThumb, SliderTrack } from 'react-aria-components/Slider';
import { cx } from '../utils/cx';
import styles from './Slider.module.css';

type SliderValue = number | [number, number];

export interface SliderMark {
  value: number;
  label: string;
}

export interface SliderProps<T extends SliderValue = number> {
  /** 무엇을 고르는지("가격"). 화면에서 숨기려면 isLabelHidden */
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
  /** 값 글자. 오른쪽 위와 스크린리더가 같은 글자를 쓴다. 기본은 숫자 그대로 */
  formatValue?: (value: number) => string;
  isValueHidden?: boolean;
  /** 막대 아래 눈금 글자(최소·가운데·최대 등) */
  marks?: SliderMark[];
  /** 범위일 때 손잡이 이름. 기본 ['최소', '최대'] */
  thumbLabels?: [string, string];
  isDisabled?: boolean;
  className?: string;
}

const pct = (v: number, min: number, max: number) => ((v - min) / (max - min || 1)) * 100;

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
  className,
}: SliderProps<T>) {
  const inputs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)];
  const head = !isLabelHidden || !isValueHidden;
  return (
    <AriaSlider<T>
      value={value}
      defaultValue={defaultValue ?? ((minValue as unknown) as T)}
      onChange={onChange}
      onChangeEnd={onChangeEnd}
      minValue={minValue}
      maxValue={maxValue}
      step={step}
      isDisabled={isDisabled}
      aria-label={isLabelHidden ? label : undefined}
      className={cx(styles.root, className)}
    >
      {({ state }) => {
        const values = state.values;
        const text = values.map(formatValue).join(' ~ ');
        return (
          <>
            {head && (
              <div className={styles.head}>
                {!isLabelHidden && <Label className={styles.label}>{label}</Label>}
                {!isValueHidden && (
                  <output className={styles.value} aria-hidden="true">
                    {text}
                  </output>
                )}
              </div>
            )}
            <SliderTrack className={styles.track}>
              <div className={styles.rail} />
              <div
                className={styles.fill}
                style={
                  values.length > 1
                    ? { left: `${pct(values[0], minValue, maxValue)}%`, right: `${100 - pct(values[1], minValue, maxValue)}%` }
                    : { right: `${100 - pct(values[0], minValue, maxValue)}%` }
                }
                data-single={values.length > 1 ? undefined : true}
              />
              {values.map((v, i) => (
                <Thumb key={i} index={i} inputRef={inputs[i]} valueText={formatValue(v)} label={values.length > 1 ? thumbLabels[i] : undefined} />
              ))}
            </SliderTrack>
            {marks && marks.length > 0 && (
              <div className={styles.marks} aria-hidden="true">
                {marks.map((m) => (
                  <span key={m.value} className={styles.mark} style={{ left: `${pct(m.value, minValue, maxValue)}%` }} data-edge={m.value <= minValue ? 'start' : m.value >= maxValue ? 'end' : undefined}>
                    {m.label}
                  </span>
                ))}
              </div>
            )}
          </>
        );
      }}
    </AriaSlider>
  );
}

function Thumb({ index, inputRef, valueText, label }: { index: number; inputRef: React.RefObject<HTMLInputElement | null>; valueText: string; label?: string }) {
  // React Aria는 aria-valuetext를 Intl 숫자 형식으로만 만든다. "150만원" 같은 글자를 스크린리더도 읽게 덮어쓴다
  useLayoutEffect(() => {
    inputRef.current?.setAttribute('aria-valuetext', valueText);
  });
  return <SliderThumb index={index} inputRef={inputRef} aria-label={label} className={styles.thumb} />;
}
