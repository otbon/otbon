import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Button } from 'react-aria-components/Button';
import { CaretLeftIcon, CaretRightIcon } from '../icons/internal';
import { cx } from '../utils/cx';
import styles from './Carousel.module.css';

export interface CarouselProps {
  /** 무엇을 넘겨 보는지("추천 기획전"). 스크린리더 이름 */
  label: string;
  /** 슬라이드 하나하나 */
  children: ReactNode;
  /** 지금 장(0부터) */
  value?: number;
  defaultValue?: number;
  onChange?: (index: number) => void;
  /** dots: 아래 점. counter: 오른쪽 아래 "1/5"(사진 배너). none: 없음 */
  indicator?: 'dots' | 'counter' | 'none';
  /** 다음 장이 조금 보이게(여러 장 넘기기) */
  isPeek?: boolean;
  /** 마우스로 쓸 때 양옆 화살표. 기본 true(터치 기기에서는 보이지 않는다) */
  hasArrows?: boolean;
  className?: string;
}

/**
 * 가로로 넘겨 보는 슬라이드(배너, 사진, 카드 묶음). 손가락으로 밀면 한 장씩 멈춘다(scroll-snap).
 * 자동 넘김은 두지 않는다. docs/specs/carousel.md
 */
export function Carousel({ label, children, value, defaultValue, onChange, indicator = 'dots', isPeek, hasArrows = true, className }: CarouselProps) {
  const slides = Children.toArray(children);
  const count = slides.length;
  const track = useRef<HTMLDivElement>(null);
  const [inner, setInner] = useState(defaultValue ?? 0);
  const index = Math.min(Math.max(value ?? inner, 0), Math.max(count - 1, 0));
  const indexRef = useRef(index);
  indexRef.current = index;

  const scrollTo = useCallback((i: number, smooth = true) => {
    const el = track.current;
    const slide = el?.children[i] as HTMLElement | undefined;
    if (!el || !slide) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo?.({ left: slide.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft || '0'), behavior: smooth && !reduce ? 'smooth' : 'auto' });
  }, []);

  const set = (i: number) => {
    const next = Math.min(Math.max(i, 0), count - 1);
    if (next === indexRef.current) return;
    if (value === undefined) setInner(next);
    onChange?.(next);
  };

  // 바깥에서 value를 바꾸면 그 장으로 옮긴다
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const slide = el.children[index] as HTMLElement | undefined;
    if (slide && Math.abs(el.scrollLeft - (slide.offsetLeft - el.offsetLeft)) > 2) scrollTo(index);
  }, [index, scrollTo]);

  // 손으로 밀어 멈춘 자리에서 지금 장을 정한다
  const onScroll = () => {
    const el = track.current;
    if (!el || !el.children.length) return;
    const first = el.children[0] as HTMLElement;
    const second = el.children[1] as HTMLElement | undefined;
    const size = second ? second.offsetLeft - first.offsetLeft : first.offsetWidth;
    const i = Math.round(el.scrollLeft / (size || 1));
    if (i !== indexRef.current) set(i);
  };

  const go = (i: number) => {
    const next = Math.min(Math.max(i, 0), count - 1);
    set(next);
    scrollTo(next);
  };

  return (
    <section className={cx(styles.root, className)} aria-roledescription="carousel" aria-label={label} data-peek={isPeek || undefined}>
      <div className={styles.viewport}>
        <div ref={track} className={styles.track} onScroll={onScroll} tabIndex={0} aria-live="polite">
          {slides.map((slide, i) => (
            <div key={i} className={styles.slide} role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${count}`} aria-hidden={(!isPeek && i !== index) || undefined} inert={!isPeek && i !== index ? true : undefined}>
              {slide}
            </div>
          ))}
        </div>
        {hasArrows && count > 1 && (
          <>
            <Button className={styles.arrow} data-side="prev" aria-label="이전" isDisabled={index === 0} onPress={() => go(index - 1)}>
              <CaretLeftIcon />
            </Button>
            <Button className={styles.arrow} data-side="next" aria-label="다음" isDisabled={index === count - 1} onPress={() => go(index + 1)}>
              <CaretRightIcon />
            </Button>
          </>
        )}
        {indicator === 'counter' && count > 1 && (
          <span className={styles.counter} aria-hidden="true">
            {index + 1}/{count}
          </span>
        )}
      </div>
      {indicator === 'dots' && count > 1 && (
        <div className={styles.dots}>
          {slides.map((_, i) => (
            <Button key={i} className={styles.dot} aria-label={`${i + 1}번째 슬라이드`} aria-current={i === index ? 'true' : undefined} data-active={i === index || undefined} onPress={() => go(i)} />
          ))}
        </div>
      )}
    </section>
  );
}
