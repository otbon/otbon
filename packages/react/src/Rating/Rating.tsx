import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { StarIcon } from '../icons/internal';
import { cx } from '../utils/cx';
import styles from './Rating.module.css';

export interface RatingProps {
  /** 스크린리더 이름("별점"). 읽기 전용이면 "평균 별점" 등 */
  label?: string;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** 별 개수. 기본 5 */
  maxValue?: number;
  /** 보여 주기만 한다. 0.5 단위까지 반만 칠한다 */
  isReadOnly?: boolean;
  isDisabled?: boolean;
  /** 고를 때 md(24) 또는 lg(32), 보여 줄 때 sm(16) 또는 md */
  size?: 'sm' | 'md' | 'lg';
  /** 읽기 전용에서 옆에 숫자("4.5") */
  isValueShown?: boolean;
  /** 읽기 전용에서 숫자 옆 개수("(128)") */
  count?: number;
  className?: string;
}

const clamp = (v: number, max: number) => Math.min(max, Math.max(0, v));

/** 별점 고르기와 보여 주기. docs/specs/rating.md */
export function Rating({
  label = '별점',
  value,
  defaultValue,
  onChange,
  maxValue = 5,
  isReadOnly,
  isDisabled,
  size,
  isValueShown,
  count,
  className,
}: RatingProps) {
  const [inner, setInner] = useState(defaultValue ?? 0);
  const current = clamp(value ?? inner, maxValue);
  const sz = size ?? (isReadOnly ? 'sm' : 'md');
  const row = useRef<HTMLSpanElement>(null);
  const set = (v: number) => {
    const next = clamp(Math.round(v), maxValue);
    if (next === current) return;
    if (value === undefined) setInner(next);
    onChange?.(next);
  };
  // 누른 자리의 별까지(별의 왼쪽 반을 눌러도 그 별)
  const fromPointer = (e: PointerEvent) => {
    const r = row.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    set(Math.ceil(clamp(x, 1) * maxValue) || 1);
  };

  const stars = (
    <span ref={row} className={styles.stars}>
      {Array.from({ length: maxValue }, (_, i) => {
        const fill = clamp(current - i, 1); // 0~1
        const part = isReadOnly ? Math.round(fill * 2) / 2 : Math.round(fill);
        return (
          <span key={i} className={styles.star}>
            <StarIcon />
            {part > 0 && (
              <span className={styles.fill} style={part < 1 ? { width: `${part * 100}%` } : undefined}>
                <StarIcon />
              </span>
            )}
          </span>
        );
      })}
    </span>
  );

  if (isReadOnly) {
    const text = Number.isInteger(current) ? String(current) : current.toFixed(1);
    return (
      <span className={cx(styles.root, className)} data-size={sz} data-readonly role="img" aria-label={`${label} ${maxValue}점 만점에 ${text}점${count !== undefined ? `, ${count.toLocaleString('ko-KR')}개` : ''}`}>
        {stars}
        {isValueShown && <span className={styles.value} aria-hidden="true">{text}</span>}
        {count !== undefined && <span className={styles.count} aria-hidden="true">({count.toLocaleString('ko-KR')})</span>}
      </span>
    );
  }

  const onKeyDown = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowRight: current + 1, ArrowUp: current + 1, ArrowLeft: current - 1, ArrowDown: current - 1, Home: 0, End: maxValue };
    if (e.key in map) {
      e.preventDefault();
      set(map[e.key]);
    }
  };
  return (
    <span
      className={cx(styles.root, className)}
      data-size={sz}
      data-disabled={isDisabled || undefined}
      role="slider"
      tabIndex={isDisabled ? undefined : 0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={maxValue}
      aria-valuenow={current}
      aria-valuetext={`${maxValue}점 만점 중 ${current}점`}
      aria-disabled={isDisabled || undefined}
      onKeyDown={isDisabled ? undefined : onKeyDown}
      onPointerDown={
        isDisabled
          ? undefined
          : (e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              fromPointer(e);
            }
      }
      onPointerMove={isDisabled ? undefined : (e) => e.buttons && fromPointer(e)}
    >
      {stars}
    </span>
  );
}
