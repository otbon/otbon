import { useEffect, useRef, useState, type ReactNode } from 'react';
import { IconButton } from '../IconButton/IconButton';
import { CaretLeftIcon, XIcon } from '../icons/internal';
import styles from './TopBar.module.css';

export interface TopBarProps {
  /** 화면 이름. 화면의 h1이 된다 */
  title?: string;
  /** default: 제목 가운데 · large: 막대 아래 큰 제목(탭의 첫 화면) · transparent: 스크롤 전 배경 없음 */
  variant?: 'default' | 'large' | 'transparent';
  /** back: 뒤로 가기 · close: 닫기(모달로 연 화면) · 요소: 로고 등 */
  start?: 'back' | 'close' | ReactNode;
  /** 뒤로·닫기를 눌렀을 때. 기본은 브라우저 뒤로 */
  onBack?: () => void;
  /** 뒤로 가기 버튼 이름. 이전 화면 이름이 있으면 "홈으로 돌아가기" */
  backLabel?: string;
  /** IconButton(lg) 최대 2개 또는 TextButton 하나 */
  end?: ReactNode;
}

/** 화면 맨 위의 막대. docs/specs/top-bar.md */
export function TopBar({ title, variant = 'default', start, onBack, backLabel = '뒤로 가기', end }: TopBarProps) {
  const sentinel = useRef<HTMLDivElement>(null);
  const large = useRef<HTMLHeadingElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [largeHidden, setLargeHidden] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting));
    if (sentinel.current) io.observe(sentinel.current);
    let io2: IntersectionObserver | undefined;
    if (large.current) {
      io2 = new IntersectionObserver(([e]) => setLargeHidden(!e.isIntersecting), { rootMargin: `-${64}px 0px 0px 0px` });
      io2.observe(large.current);
    }
    return () => {
      io.disconnect();
      io2?.disconnect();
    };
  }, [variant]);

  const back = () => (onBack ? onBack() : typeof history !== 'undefined' && history.back());
  const startNode =
    start === 'back' ? (
      <IconButton icon={<CaretLeftIcon />} accessibilityLabel={backLabel} size="lg" onPress={back} />
    ) : start === 'close' ? (
      <IconButton icon={<XIcon />} accessibilityLabel="닫기" size="lg" onPress={back} />
    ) : (
      start
    );
  const isLarge = variant === 'large';

  return (
    <>
      <div ref={sentinel} className={styles.sentinel} aria-hidden="true" />
      <header className={styles.root} data-variant={variant} data-scrolled={scrolled || undefined} data-large-hidden={largeHidden || undefined}>
        <div className={styles.bar}>
          <div className={styles.start}>{startNode}</div>
          {title &&
            (isLarge ? (
              <div className={styles.title} aria-hidden="true">
                {title}
              </div>
            ) : (
              <h1 className={styles.title}>{title}</h1>
            ))}
          {!title && <span />}
          <div className={styles.end}>{end}</div>
        </div>
      </header>
      {isLarge && title && (
        <h1 ref={large} className={styles.largeTitle}>
          {title}
        </h1>
      )}
    </>
  );
}
