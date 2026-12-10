import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Radio, RadioGroup } from 'react-aria-components/RadioGroup';
import { cx } from '../utils/cx';
import styles from './SegmentedControl.module.css';

export interface SegmentedControlItem {
  id: string;
  label: string;
  icon?: ReactNode;
  isDisabled?: boolean;
}

export interface SegmentedControlProps {
  /** 스크린리더가 읽는 묶음 이름("보기 방식") */
  label: string;
  items: SegmentedControlItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  size?: 'sm' | 'md' | 'lg';
  /** 칸을 내용 너비로(기본은 줄을 꽉 채우고 같은 너비로 나눈다) */
  isFitContent?: boolean;
  isDisabled?: boolean;
  className?: string;
}

/**
 * 2~5개 중 하나를 바로 고르는 버튼 묶음(보기 방식 '목록 / 지도', 기간 '1주 / 1달 / 1년').
 * 고르면 흰 손잡이가 미끄러진다. 내용 묶음을 바꾸는 것은 Tabs. docs/specs/segmented-control.md
 */
export function SegmentedControl({ label, items, value, defaultValue, onChange, size = 'md', isFitContent, isDisabled, className }: SegmentedControlProps) {
  const [inner, setInner] = useState(defaultValue ?? items.find((i) => !i.isDisabled)?.id ?? '');
  const current = value ?? inner;
  const rootRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef(new Map<string, HTMLLabelElement>());
  const [thumb, setThumb] = useState<{ left: number; width: number } | null>(null);
  // 손잡이는 묶음에 하나만 두고, 고른 칸의 위치·너비로 미끄러뜨린다(칸 너비가 달라도 된다)
  useLayoutEffect(() => {
    const measure = () => {
      const el = itemRefs.current.get(current);
      setThumb(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
    };
    measure();
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    if (ro && rootRef.current) ro.observe(rootRef.current);
    return () => ro?.disconnect();
  }, [current, items.length, size, isFitContent]);
  return (
    <RadioGroup
      ref={rootRef}
      aria-label={label}
      value={current}
      onChange={(v) => {
        if (value === undefined) setInner(v);
        onChange?.(v);
      }}
      isDisabled={isDisabled}
      orientation="horizontal"
      className={cx(styles.root, className)}
      data-size={size}
      data-fit={isFitContent || undefined}
    >
      {thumb && <span className={styles.thumb} style={{ left: thumb.left, width: thumb.width }} aria-hidden />}
      {items.map((it) => (
        <Radio
          key={it.id}
          value={it.id}
          isDisabled={it.isDisabled}
          className={styles.item}
          ref={(el) => {
            if (el) itemRefs.current.set(it.id, el);
            else itemRefs.current.delete(it.id);
          }}
        >
          <span className={styles.content}>
            {it.icon && (
              <span className={styles.icon} aria-hidden>
                {it.icon}
              </span>
            )}
            <span className={styles.label}>{it.label}</span>
          </span>
        </Radio>
      ))}
    </RadioGroup>
  );
}
