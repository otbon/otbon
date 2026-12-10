import { Label } from 'react-aria-components/Label';
import { ProgressBar as AriaProgressBar } from 'react-aria-components/ProgressBar';
import { cx } from '../utils/cx';
import styles from './ProgressBar.module.css';

export interface ProgressBarProps {
  /** 무엇의 진행인지("업로드"). 화면에 보이지 않게 하려면 isLabelHidden */
  label: string;
  isLabelHidden?: boolean;
  /** minValue~maxValue. 없으면 끝을 모르는 진행(isIndeterminate) */
  value?: number;
  minValue?: number;
  maxValue?: number;
  /** 오른쪽 값 글자. 기본은 "40%" */
  valueLabel?: string;
  /** 값 글자 숨기기 */
  isValueHidden?: boolean;
  isIndeterminate?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/** 얼마나 진행됐는지 보이는 막대. 끝을 모르면 Spinner. docs/specs/progress-bar.md */
export function ProgressBar({ label, isLabelHidden, value, minValue = 0, maxValue = 100, valueLabel, isValueHidden, isIndeterminate, size = 'md', className }: ProgressBarProps) {
  const indeterminate = isIndeterminate || value === undefined;
  return (
    <AriaProgressBar
      aria-label={isLabelHidden ? label : undefined}
      value={value}
      minValue={minValue}
      maxValue={maxValue}
      valueLabel={valueLabel}
      isIndeterminate={indeterminate}
      className={cx(styles.root, className)}
      data-size={size}
    >
      {({ percentage, valueText }) => (
        <>
          {(!isLabelHidden || (!isValueHidden && !indeterminate)) && (
            <div className={styles.head}>
              {!isLabelHidden && <Label className={styles.label}>{label}</Label>}
              {!isValueHidden && !indeterminate && <span className={styles.value}>{valueText}</span>}
            </div>
          )}
          <div className={styles.track}>
            <div className={styles.fill} style={indeterminate ? undefined : { transform: `scaleX(${(percentage ?? 0) / 100})` }} data-indeterminate={indeterminate || undefined} />
          </div>
        </>
      )}
    </AriaProgressBar>
  );
}
